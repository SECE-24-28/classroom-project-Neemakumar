const mongoose = require("mongoose");
const AssignmentCreated = new mongoose.Schema({
  assignmentName: {
    type: String,
    required: true,
  },
  deadline: {
    type: Date,
    required: true,
  },
  assignmentCompleted: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AssignmentCompleted",
    },
  ],
});
module.exports = mongoose.model("AssignmentCreated", AssignmentCreated);
