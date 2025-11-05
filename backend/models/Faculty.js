const mongoose = require("mongoose");

const FacultySchema = new mongoose.Schema({
  name: { type: String, required: true },
  department: { type: String, required: true },
  workload: { type: Number, default: 0 },
});

module.exports = mongoose.model("Faculty", FacultySchema);
