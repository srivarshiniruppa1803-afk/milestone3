
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

// Import task routes
const taskRoutes = require("./routes/taskRoutes");

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to TASKORA API!",
    description: "Task Management System built with Node.js and Express",
    database: "MongoDB integration pending"
  });
});

// Connect task routes
app.use("/api/tasks", taskRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found"
  });
});

// Server port
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
  console.log(`TASKORA server running on port ${PORT}`);
  console.log("Running without MongoDB for now.");
});
