
const express = require("express");

const router = express.Router();

// Import controller functions
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats
} = require("../controllers/taskController");

// GET task statistics
router.get("/stats", getTaskStats);

// CREATE a new task
router.post("/", createTask);

// GET all tasks
router.get("/", getTasks);

// GET a single task by ID
router.get("/:id", getTaskById);

// UPDATE a task
router.patch("/:id", updateTask);

// DELETE a task
router.delete("/:id", deleteTask);

module.exports = router;
