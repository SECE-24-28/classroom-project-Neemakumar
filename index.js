const express = require("express");
const cors = require("cors");
const database = require("./db-connect/db");
const BasicRoutes = require("./routes/basic-routes");
const AdminRoutes = require("./routes/admin-routes");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
database.connect();

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use("/api/v1/User", BasicRoutes);
app.use("/api/v1/Admin", AdminRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "LMS Backend Server is running",
  });
});

const PORT = process.env.Port || 21000;
console.log("Starting server on port:", PORT);

app.listen(PORT, () => {
  console.log(`LMS Backend Server running on port ${PORT}`);
});