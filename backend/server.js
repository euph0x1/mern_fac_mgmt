

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const facultyRoutes = require("./routes/facultyRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection (Local)
mongoose.connect("mongodb://localhost:27017/faculty_system", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.log("❌ MongoDB Error:", err));

// Routes
app.use("/api/faculties", facultyRoutes);

// Start Server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
