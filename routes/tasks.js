import { Router } from "express";
import mongoose from "mongoose";
import Task from "../models/Task.js";

const router = Router();
const writableFields = ["title", "description", "isCompleted", "dueDate"];

function validateTaskInput(body, { requireTitle = false } = {}) {
  const errors = [];

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return ["Request body must be a JSON object."];
  }

  const keys = Object.keys(body);
  const unknown = keys.filter((key) => !writableFields.includes(key));
  if (unknown.length) errors.push(`Unsupported field(s): ${unknown.join(", ")}.`);

  if (requireTitle && (typeof body.title !== "string" || !body.title.trim())) {
    errors.push("Title is required and must be a non-empty string.");
  }
  if (body.title !== undefined) {
    if (typeof body.title !== "string" || !body.title.trim()) {
      errors.push("Title must be a non-empty string.");
    } else if (body.title.trim().length > 100) {
      errors.push("Title cannot exceed 100 characters.");
    }
  }
  if (body.description !== undefined && typeof body.description !== "string") {
    errors.push("Description must be a string.");
  }
  if (body.isCompleted !== undefined && typeof body.isCompleted !== "boolean") {
    errors.push("isCompleted must be a boolean.");
  }
  if (body.dueDate !== undefined && body.dueDate !== null) {
    if (typeof body.dueDate !== "string" || Number.isNaN(Date.parse(body.dueDate))) {
      errors.push("dueDate must be a valid date string or null.");
    }
  }

  return errors;
}

function validateId(id, res) {
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({
      success: false,
      message: "Invalid task ID format."
    });
    return false;
  }
  return true;
}

// CREATE: POST /api/tasks
router.post("/", async (req, res) => {
  const errors = validateTaskInput(req.body, { requireTitle: true });
  if (errors.length) {
    return res.status(400).json({
      success: false,
      message: "Request validation failed.",
      errors
    });
  }

  const task = await Task.create(req.body);
  return res.status(201).json({
    success: true,
    message: "Task created successfully.",
    data: task
  });
});

// READ ALL: GET /api/tasks?completed=true|false
router.get("/", async (req, res) => {
  const filter = {};

  if (req.query.completed !== undefined) {
    if (!["true", "false"].includes(req.query.completed)) {
      return res.status(400).json({
        success: false,
        message: "The completed query parameter must be true or false."
      });
    }
    filter.isCompleted = req.query.completed === "true";
  }

  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  return res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks
  });
});

// READ ONE: GET /api/tasks/:id
router.get("/:id", async (req, res) => {
  if (!validateId(req.params.id, res)) return;

  const task = await Task.findById(req.params.id);
  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found."
    });
  }

  return res.status(200).json({ success: true, data: task });
});

// UPDATE: PUT /api/tasks/:id (full update of writable fields)
router.put("/:id", async (req, res) => {
  if (!validateId(req.params.id, res)) return;

  const errors = validateTaskInput(req.body, { requireTitle: true });
  if (errors.length) {
    return res.status(400).json({
      success: false,
      message: "Request validation failed.",
      errors
    });
  }

  const replacement = {
    title: req.body.title.trim(),
    description: req.body.description ?? "",
    isCompleted: req.body.isCompleted ?? false,
    dueDate: req.body.dueDate ?? null
  };

  const task = await Task.findByIdAndUpdate(req.params.id, replacement, {
    new: true,
    runValidators: true,
    overwrite: false
  });

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found."
    });
  }

  return res.status(200).json({
    success: true,
    message: "Task updated successfully.",
    data: task
  });
});

// DELETE: DELETE /api/tasks/:id
router.delete("/:id", async (req, res) => {
  if (!validateId(req.params.id, res)) return;

  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found."
    });
  }

  return res.status(200).json({
    success: true,
    message: "Task deleted successfully.",
    data: task
  });
});

export default router;
