import React, { useState } from "react";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import TaskEditForm from "./components/TaskEditForm";
import api from "./api";
import "./App.css";

function App() {
  const [editingTask, setEditingTask] = useState(null);
  const [tasks, setTasks] = useState([]);

  const refreshTasks = async () => {
    try {
      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  const addNewTask = async (newTask) => {
    try {
      console.log("Adding new task:", newTask);
      const response = await api.post("/tasks", newTask);
      console.log("Response from server:", response.data);
      // Add the new task to the end of the list
      setTasks(prevTasks => {
        console.log("Previous tasks:", prevTasks);
        const updatedTasks = [...prevTasks, response.data];
        console.log("Updated tasks:", updatedTasks);
        return updatedTasks;
      });
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
  };

  const handleSaveEdit = () => {
    setEditingTask(null);
    refreshTasks(); // Keep this for now to ensure we get the updated data
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  // Load tasks on component mount
  React.useEffect(() => {
    refreshTasks();
  }, []);

  return (
    <div className="App">
      <h1>Task Manager</h1>
      <div className="container">
        <div className="form-section">
          <TaskForm addNewTask={addNewTask} />
        </div>
        <div className="tasks-section">
          {editingTask ? (
            <TaskEditForm 
              task={editingTask} 
              onSave={handleSaveEdit} 
              onCancel={handleCancelEdit} 
            />
          ) : (
            <TaskList onEdit={handleEdit} onDelete={handleDelete} tasks={tasks} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
