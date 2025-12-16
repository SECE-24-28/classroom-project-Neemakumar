const express = require("express");
const {
  createUser,
  adminSignup,
  fetchAssignments,
  submitTest,
  userLogin,
  adminLogin,
} = require("../api-function/user-function");
const { auth, isUser, isAdmin } = require("../middleware/auth");
// const {
//   createUser,
//   createManyUsers,
//   getAllUsers,
//   updateEmail,
//   getDetails,
//   userRegister,
//   getAllUserDetails,
//   deleteUsers,
// } = require("../apis-function/user-functions");
const router = express.Router();
router.post("/userSignup", createUser);
router.post("/adminSignup", adminSignup);
router.get("/allAssignments", auth, isUser, fetchAssignments);
router.put("/submitTest", auth, isUser, submitTest);
router.post("/userLogin", userLogin);
router.post("/adminLogin", adminLogin);
// router.get("/fetchProfile")
module.exports = router;
