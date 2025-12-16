const mongoose = require("mongoose");
const User = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  secondName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  mobileNumber: {
    type: String,
    required: true,
  },
  collegeName: {
    type: String,
    required: true,
  },
  active: {
    type: Boolean,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  setOfAssignmentsAssigned: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AssignmentCreated",
    },
  ],
});
module.exports = mongoose.model("User", User);
