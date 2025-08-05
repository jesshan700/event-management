// index.js
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./db"); // add at top


const app = express();

// Middleware
app.use(cors({origin: '*'}));
app.use(express.json()); // Parse JSON bodies

// Test route
app.get("/", (req, res) => {
  res.send("Task Manager API is running...");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
