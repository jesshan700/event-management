import React from "react";

const TaskList = ({ tasks, onEdit, onDelete }) => {
  console.log("TaskList received tasks:", tasks);
  
  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div>
      <h2>
        Tasks 
        <span className="task-count">{tasks.length}</span>
      </h2>
      
      {tasks.length === 0 ? (
        <div className="no-tasks">
          <p>No tasks yet. Add your first task to get started!</p>
        </div>
      ) : (
        <div className="task-list">
          {tasks.map(task => (
            <div key={task.id} className="task-item">
              <div className="task-header">
                <div>
                  <div className="task-title">{task.title}</div>
                  {task.description && (
                    <div className="task-description">{task.description}</div>
                  )}
                </div>
              </div>
              
              <div className="task-meta">
                <span className={`status-${task.status}`}>
                  {task.status}
                </span>
                <span className={`priority-${task.priority}`}>
                  {task.priority} priority
                </span>
                <span>
                  Due: {formatDate(task.due_date)}
                </span>
              </div>
              
              <div className="task-actions">
                <button onClick={() => onEdit(task)}>
                  Edit
                </button>
                <button onClick={() => onDelete(task.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;
