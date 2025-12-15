const express = require("express");
const {
  getAllRequests,
  acceptOrDecline,
  createAssignments,
  deactivateUser,
  submitTest,
  getAssignmentResults,
  getAllAssignments,
  getAssignmentById,
} = require("../api-function/admin-function");
const router = express.Router();
router.get("/getRequests", getAllRequests);
router.post("/acceptorDelete", acceptOrDecline);
router.post("/createAssignments", createAssignments);
router.put("/deactivateUser", deactivateUser);
router.get("/getAssignmentResults", getAssignmentResults);
router.get("/getAllAssignments", getAllAssignments);
router.get("/getAssignment/:id", getAssignmentById);
// router.put("/submitTest", submitTest);
module.exports = router;
