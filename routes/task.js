const express = require("express");
const {
  getAllTasks,
  createTask,
  getTask,
  updateTask,
  delateTasks,
} = require("../controllers/taskController");

const router = express.Router();

router.route("/").get(getAllTasks).post(createTask);
router.route("/:id").get(getTask).patch(updateTask).delete(delateTasks);
module.exports = router;
