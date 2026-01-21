const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: [20, "max Length is 20 caracter please"],
  },
  completd: {
    type: Boolean,
    default: false,
  },
});

module.exports = mongoose.model("Tasks", taskSchema);
