// backend/server.js

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const facultyRoutes = require("./routes/facultyRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ MongoDB Local Connection
mongoose
  .connect("mongodb://localhost:27017/faculty_system")
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));


// ✅ Routes
app.use("/api/faculties", facultyRoutes);

// ✅ Server Start
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
