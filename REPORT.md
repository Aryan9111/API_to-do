# Project Report: Collaborative To-Do List REST API

> Replace the cover-page details and add your own genuine screenshots before submission. This Markdown file is a report outline; a formatted DOCX report is also supplied separately.

## Cover Page
**Project Title:** Collaborative To-Do List REST API  
**Student Name:** [Your Name]  
**Student ID:** [Your ID]  
**Course:** [Course Name]  
**Instructor:** [Instructor Name]  
**Institution:** [Institution Name]  
**Submission Date:** [Date]

## 1. Introduction
The purpose of this project is to design and implement a RESTful backend for a collaborative To-Do List application. The API allows clients to create, retrieve, update, filter, and delete task resources through HTTP requests. The application uses Node.js and Express for request handling and MongoDB for persistent storage. Mongoose provides schema definition, validation, and timestamp management.

A REST API exposes resources through predictable URLs and uses HTTP methods to communicate the intended operation. In this project, each task is represented as a resource under `/api/tasks`. Express 5 supports modular routing and forwards rejected promises from asynchronous route handlers to error middleware, helping keep route logic concise (Express Technology Company, n.d.-a).

## 2. Implementation Details
### 2.1 Database schema and persistence
The Task model contains a MongoDB ObjectId identifier, required title, optional description, completion state, optional due date, and automatic creation/update timestamps. The title is trimmed and limited to 100 characters. `isCompleted` defaults to false. Mongoose timestamps automatically maintain `createdAt` and `updatedAt` when documents are created or updated (Automattic, n.d.).

### 2.2 REST endpoint design
The API implements POST `/api/tasks`, GET `/api/tasks`, GET `/api/tasks/:id`, PUT `/api/tasks/:id`, and DELETE `/api/tasks/:id`. The collection endpoint supports `?completed=true` and `?completed=false`. The API returns JSON responses and appropriate status codes: 201 for creation, 200 for successful reads/updates/deletion, 400 for invalid requests, 404 for missing resources, and 500 for unexpected server errors.

### 2.3 Middleware and validation
`express.json()` parses incoming JSON. Route-level validation checks title, description, completion state, due date, and unsupported fields. A not-found middleware handles unknown routes. The global error handler converts malformed JSON, Mongoose validation errors, invalid ObjectId values, and unexpected errors into consistent JSON responses without exposing stack traces to clients. Error middleware is registered after the routes, following Express guidance (Express Technology Company, n.d.-b).

### 2.4 Testing procedure
The `api.http` file and Postman collection contain sample requests. Testing should include valid creation, missing title, list retrieval, completion filtering, retrieval of an existing and nonexistent ID, valid update, invalid update, successful deletion, and repeated deletion. MongoDB Compass can be used to confirm that records remain stored after the server restarts.

## 3. Results
Record the actual outcomes after running the application. Expected outcomes are: POST returns 201 and the created task; GET requests return 200 and JSON data; invalid title or malformed JSON returns 400; unknown IDs return 404; and unexpected server/database errors return a generic 500 response. The database should show the task document and timestamps.

**Insert your own screenshots here:**
- Figure 1. Project structure in Visual Studio Code.
- Figure 2. Task schema and CRUD routes.
- Figure 3. POST request and 201 response in Postman.
- Figure 4. GET all and completed filter results.
- Figure 5. PUT and DELETE results.
- Figure 6. MongoDB Compass showing persisted documents.

## 4. Conclusion
The project demonstrates the main principles of REST API development, including resource-based URL design, appropriate HTTP methods, request validation, status-code signaling, modular routing, centralized error handling, and database persistence. The API provides a foundation for a collaborative task-management system. A real multi-user deployment would additionally require authentication, authorization, and access controls so users can only manage tasks shared with them.

## References
Automattic. (n.d.). *Mongoose timestamps*. Mongoose. https://mongoosejs.com/docs/timestamps.html

Express Technology Company. (n.d.-a). *Routing*. Express. https://expressjs.com/en/5x/guide/routing/

Express Technology Company. (n.d.-b). *Error handling*. Express. https://expressjs.com/en/5x/guide/error-handling/
