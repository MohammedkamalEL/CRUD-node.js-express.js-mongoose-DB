const Task = require("../module/Task");

const asyncWraper = require("../midlewar/asyncWraper.js");

const getAllTasks = asyncWraper(async (req, res) => {
  const allTask = await Task.find({});
  res.status(200).json({ allTask });

  // res.status(500).json({ msg: error });
});

const createTask = asyncWraper(async (req, res) => {
  const task = await Task.create(req.body);
  // res.status(201).json({ task });
  // res.status(201).json({ task, length: task.length });
  res
    .status(201)
    .json({ success: "success", data: { task, length: task.length } });
});

const getTask = asyncWraper(async (req, res, next) => {
  const task = await Task.findOne({ _id: req.params.id });

  if (!task) {
    // خطاء في البانات من المستخدم أو غيرة
    const error = new Error(`No task with id ${req.params.id} found`);
    error.status = 404;
    return next(error);
  }

  res.status(200).json({ task });
});

const updateTask = asyncWraper(async (req, res, next) => {
  const { id: taskID } = req.params;

  const task = await Task.findByIdAndUpdate({ _id: taskID }, req.body, {
    new: true,
    runValidators: true,
  });

  if (!task) {
    const error = new Error(`No task with id ${req.params.id} found`);
    error.status = 404;
    return next(error);
  }

  res.json({ msg: "success", data: task });
});

const delateTasks = async (req, res) => {
  try {
    const { id: taskID } = req.params;
    const task = await Task.findByIdAndDelete({ _id: taskID });

    if (!task) {
      // خطاء في البانات من المستخدم أو غيرة
      return res
        .status(404)
        .json({ msg: `No task with id ${req.params.id} found` });
    }
    res.json({ msg: `success Delete task ${taskID}` });
  } catch (error) {
    res.status(500).json({ msg: error });
  }
};

module.exports = {
  getAllTasks,
  createTask,
  getTask,
  updateTask,
  delateTasks,
};
