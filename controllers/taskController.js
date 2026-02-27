const Task = require("../models/task");

// CREATE task
exports.createTask = async (req, res) => {
  try {
    // associate with user if available
    const data = { ...req.body };
    if (req.userId) data.createdBy = req.userId;
    const task = await Task.create(data);

    // 🔥 Send update to all connected clients
    req.io.emit("taskCreated", task);

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE task
exports.updateTask = async (req, res) => {
  try {
    // ensure user owns the task if createdBy is set
    const existing = await Task.findById(req.params.id);
    if (!existing) return res.status(404).json({ error: "Task not found" });
    if (existing.createdBy && req.userId && existing.createdBy.toString() !== req.userId) {
      return res.status(403).json({ error: "Not authorized to update this task" });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    // 🔥 Real-time update
    req.io.emit("taskUpdated", task);

    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getTasks = async (req, res) => {
  try {
    // if userId exists, filter by that user (optional)
    const query = {};
    if (req.userId) query.createdBy = req.userId;
    const tasks = await Task.find(query);
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};