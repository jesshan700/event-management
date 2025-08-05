const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all tasks
router.get("/", (req, res) => {
  db.query("SELECT * FROM tasks", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// POST create new task
router.post("/", (req, res) => {
  const { title, description, priority, due_date } = req.body;
  const sql = "INSERT INTO tasks (title, description, priority, due_date) VALUES (?, ?, ?, ?)";
  db.query(sql, [title, description, priority, due_date], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    // Return the full task data
    const newTask = {
      id: result.insertId,
      title,
      description,
      priority,
      due_date,
      status: "pending",
      created_at: new Date(),
      updated_at: new Date()
    };
    res.status(201).json(newTask);
  });
});

// UPDATE task
router.put("/:id", (req, res) => {
    const { title, description, status, priority, due_date } = req.body;
    const sql = `
      UPDATE tasks
      SET title = ?, description = ?, status = ?, priority = ?, due_date = ?
      WHERE id = ?
    `;
    db.query(sql, [title, description, status, priority, due_date, req.params.id], (err, result) => {
      if (err) return res.status(500).json({ error: err });
      if (result.affectedRows === 0) return res.status(404).json({ message: "Task not found" });
      res.json({ message: "Task updated" });
    });
  });

  // DELETE task
router.delete("/:id", (req, res) => {
    const sql = "DELETE FROM tasks WHERE id = ?";
    db.query(sql, [req.params.id], (err, result) => {
      if (err) return res.status(500).json({ error: err });
      if (result.affectedRows === 0) return res.status(404).json({ message: "Task not found" });
      res.json({ message: "Task deleted" });
    });
  });
  

module.exports = router;
