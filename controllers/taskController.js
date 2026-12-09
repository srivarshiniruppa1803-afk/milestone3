
const { randomUUID } = require("crypto");

// Temporary storage (MongoDB will be connected later)
let tasks = [];

// Allowed values
const validStatuses = ["Pending", "In Progress", "Completed"];
const validPriorities = ["Low", "Medium", "High"];

// CREATE TASK
const createTask = (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required"
      });
    }

    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task status"
      });
    }

    if (priority && !validPriorities.includes(priority)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task priority"
      });
    }

    if (dueDate && Number.isNaN(Date.parse(dueDate))) {
      return res.status(400).json({
        success: false,
        message: "Invalid due date"
      });
    }

    const newTask = {
      _id: randomUUID(),
      title: title.trim(),
      description: description || "",
      status: status || "Pending",
      priority: priority || "Medium",
      dueDate: dueDate || null,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    tasks.push(newTask);

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: newTask
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET ALL TASKS
const getTasks = (req, res) => {
  try {
    let result = [...tasks];

    const { status, priority, search, sort } = req.query;

    if (status) {
      result = result.filter(task => task.status === status);
    }

    if (priority) {
      result = result.filter(task => task.priority === priority);
    }

    if (search) {
      result = result.filter(task =>
        task.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (sort === "oldest") {
      result.sort((a, b) =>
        new Date(a.createdAt) - new Date(b.createdAt)
      );
    } else if (sort === "dueDate") {
      result.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      });
    } else {
      result.sort((a, b) =>
        new Date(b.createdAt) - new Date(a.createdAt)
      );
    }

    return res.status(200).json({
      success: true,
      count: result.length,
      data: result
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET SINGLE TASK
const getTaskById = (req, res) => {
  try {
    const task = tasks.find(task => task._id === req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// UPDATE TASK
const updateTask = (req, res) => {
  try {
    const task = tasks.find(task => task._id === req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    const { title, description, status, priority, dueDate } = req.body;

    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
          success: false,
          message: "Task title cannot be empty"
        });
      }
      task.title = title.trim();
    }

    if (description !== undefined) {
      task.description = description;
    }

    if (status !== undefined) {
      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid task status"
        });
      }
      task.status = status;
    }

    if (priority !== undefined) {
      if (!validPriorities.includes(priority)) {
        return res.status(400).json({
          success: false,
          message: "Invalid task priority"
        });
      }
      task.priority = priority;
    }

    if (dueDate !== undefined) {
      if (dueDate !== null && Number.isNaN(Date.parse(dueDate))) {
        return res.status(400).json({
          success: false,
          message: "Invalid due date"
        });
      }
      task.dueDate = dueDate;
    }

    task.updatedAt = new Date();

    return res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// DELETE TASK
const deleteTask = (req, res) => {
  try {
    const taskIndex = tasks.findIndex(
      task => task._id === req.params.id
    );

    if (taskIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    const deletedTask = tasks.splice(taskIndex, 1)[0];

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      data: deletedTask
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// TASK STATISTICS
const getTaskStats = (req, res) => {
  const stats = {
    total: tasks.length,
    pending: tasks.filter(task => task.status === "Pending").length,
    inProgress: tasks.filter(task => task.status === "In Progress").length,
    completed: tasks.filter(task => task.status === "Completed").length
  };

  return res.status(200).json({
    success: true,
    data: stats
  });
};

// Export all controller functions
module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats
};
