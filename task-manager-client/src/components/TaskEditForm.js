import React, { useState, useEffect } from "react";
import api from "../api";

const TaskEditForm = ({ task, onSave, onCancel }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "pending",
    priority: "medium",
    due_date: "",
  });

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || "",
        description: task.description || "",
        status: task.status || "pending",
        priority: task.priority || "medium",
        due_date: task.due_date ? task.due_date.split('T')[0] : "",
      });
    }
  }, [task]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await api.put(`/tasks/${task.id}`, form);
      onSave();
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  return (
    <div className="edit-form">
      <h3>Edit Task</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="edit-title">Title</label>
          <input
            id="edit-title"
            name="title"
            placeholder="Enter task title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="edit-description">Description</label>
          <textarea
            id="edit-description"
            name="description"
            placeholder="Enter task description"
            value={form.description}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="edit-status">Status</label>
          <select id="edit-status" name="status" value={form.status} onChange={handleChange}>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="edit-priority">Priority</label>
          <select id="edit-priority" name="priority" value={form.priority} onChange={handleChange}>
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="edit-due-date">Due Date</label>
          <input
            id="edit-due-date"
            type="date"
            name="due_date"
            value={form.due_date}
            onChange={handleChange}
          />
        </div>

        <div className="button-group">
          <button type="submit">Save Changes</button>
          <button type="button" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default TaskEditForm; 