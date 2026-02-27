const express = require("express");
const {
  createTask,
  updateTask,
  getTasks
} = require("../controllers/taskController");
const auth = require("../middleware/auth");

const router = express.Router();

// all task endpoints require authentication
router.use(auth);

router.post("/", createTask);        // POST /tasks
router.put("/:id", updateTask);      // PUT /tasks/:id
router.get("/", getTasks);

module.exports = router;
