import "dotenv/config";
import express from "express";
import { connectDatabase } from "./config/database.js";
import taskRoutes from "./routes/tasks.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.disable("x-powered-by");
app.use(express.json({ limit: "100kb" }));

app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Collaborative To-Do List REST API",
    endpoints: {
      tasks: "/api/tasks",
      health: "/health"
    }
  });
});

app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    database: "connection status is monitored by Mongoose",
    uptimeSeconds: Math.floor(process.uptime())
  });
});

app.use("/api/tasks", taskRoutes);

// Keep not-found and error middleware after all routes.
app.use(notFound);
app.use(errorHandler);

async function startServer() {
  try {
    await connectDatabase();
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Unable to start server:", error.message);
    process.exit(1);
  }
}

startServer();
