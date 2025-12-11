const User = require("../models/user");

// ================= CREATE ONE USER ==================
const createUser = async (req, res) => {
  try {
    const { details } = req.body;

    const createdUser = await User.create({
      firstName: details.firstName,
      lastName: details.lastName,
      email: details.email,
    });

    return res.status(200).json({
      success: true,
      message: "User created successfully",
      data: createdUser,
    });
  } catch (e) {
    console.log("Create User Error:", e.message);
    return res.status(500).json({
      success: false,
      error: e.message,
    });
  }
};

// ================= CREATE MANY USERS ==================
const createManyUsers = async (req, res) => {
  try {
    const { details } = req.body;

    const created = await User.insertMany(details);

    return res.status(200).json({
      success: true,
      message: "Many users created successfully",
      data: created,
    });
  } catch (e) {
    console.log("Create Many Users Error:", e.message);
    return res.status(500).json({
      success: false,
      error: e.message,
    });
  }
};

// ================= GET ALL USERS ==================
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();

    return res.status(200).json({
      success: true,
      data: users,
    });
  } catch (e) {
    console.log("Get Users Error:", e.message);
    return res.status(500).json({
      success: false,
      error: e.message,
    });
  }
};

// ================= UPDATE EMAIL ==================
const updateEmail = async (req, res) => {
  try {
    const { name, email } = req.body;

    await User.updateOne(
      { firstName: name },
      { $set: { email: email } }
    );

    return res.status(200).json({
      success: true,
      message: "Email updated",
    });
  } catch (e) {
    console.log("Update Email Error:", e.message);
    return res.status(500).json({
      success: false,
      error: e.message,
    });
  }
};

// ================= EXPORT ALL FUNCTIONS ==================
module.exports = {
  createUser,
  createManyUsers,
  getAllUsers,
  updateEmail,
};
