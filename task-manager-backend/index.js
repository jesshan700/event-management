// index.js
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./db"); // MySQL connection
const taskRoutes = require("./routes/tasks");

const app = express();

// Middleware
app.use(cors({ origin: "*" }));
app.use(express.json()); // Parse JSON bodies
app.use("/tasks", taskRoutes);

// Test API route
app.get("/", (req, res) => {
  res.send("Task Manager API is running...");
});

// Test DB connection route
app.get("/test-db", (req, res) => {
  db.query("SELECT 1 + 1 AS result", (err, results) => {
    if (err) {
      console.error("Database connection failed:", err);
      return res.status(500).json({ error: "Database connection failed" });
    }
    res.json({ message: "Database connected!", results });
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
