import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [image, setImage] = useState("");

  // Load tasks from localStorage on first render
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add task (with optional image)
  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([
      ...tasks,
      {
        text: task,
        completed: false,
        image: image
      }
    ]);

    setTask("");
    setImage("");
  };

  // Delete task
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  // Toggle completed
  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  return (
    <div className="app-wrapper">
      <div className="app-container">
        {/* Header */}
        <div className="app-header">
          <h1>My Tasks</h1>
          <p className="subtitle">Stay organized and productive</p>
        </div>

        {/* Input Section */}
        <div className="input-section">
          <div className="input-group">
            <input
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Add a new task..."
              className="task-input"
            />
          </div>

          <div className="file-input-wrapper">
            <label htmlFor="image-input" className="file-label">
              📷 Add Image
            </label>
            <input
              id="image-input"
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                const reader = new FileReader();

                reader.onloadend = () => {
                  setImage(reader.result);
                };

                if (file) {
                  reader.readAsDataURL(file);
                }
              }}
              className="file-input"
            />
          </div>

          <button onClick={addTask} className="add-button">
            + Add Task
          </button>
        </div>

        {/* Task List */}
        <div className="task-section">
          {tasks.length === 0 ? (
            <div className="empty-state">
              <p>🎯 No tasks yet. Add one to get started!</p>
            </div>
          ) : (
            <ul className="task-list">
              {tasks.map((t, index) => (
                <li key={index} className={`task-item ${t.completed ? "completed" : ""}`}>
                  <div className="task-content">
                    {t.image && (
                      <img
                        src={t.image}
                        alt="task"
                        className="task-image"
                      />
                    )}

                    <div className="task-text-wrapper">
                      <p
                        onClick={() => toggleTask(index)}
                        className="task-text"
                      >
                        {t.text}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteTask(index)}
                    className="delete-button"
                  >
                    🗑️
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Stats */}
        {tasks.length > 0 && (
          <div className="stats">
            <span>{tasks.filter((t) => t.completed).length}/{tasks.length} completed</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;