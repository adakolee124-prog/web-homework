import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('react-tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [inputText, setInputText] = useState('');

  useEffect(() => {
    localStorage.setItem('react-tasks', JSON.stringify(tasks));
  }, [tasks]);

  function handleAddTask(e) {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newTask = {
      id: Date.now(),
      text: inputText.trim(),
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setInputText('');
  }

  function handleToggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function handleDeleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <main className="todo-card">
      <h1>⚛️ React Task Manager</h1>
      <p className="subtitle">Built with React useState, useEffect, and localStorage.</p>

      <form onSubmit={handleAddTask} className="todo-form">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Add a new React task..."
        />
        <button type="submit" className="add-btn">Add Task</button>
      </form>

      <ul className="todo-list">
        {tasks.length === 0 ? (
          <p className="empty-msg">No tasks yet. Add one above!</p>
        ) : (
          tasks.map((task) => (
            <li
              key={task.id}
              className={`todo-item ${task.completed ? 'completed' : ''}`}
            >
              <span onClick={() => handleToggleTask(task.id)}>
                {task.text}
              </span>
              <button
                onClick={() => handleDeleteTask(task.id)}
                className="delete-btn"
                aria-label="Delete task"
              >
                &times;
              </button>
            </li>
          ))
        )}
      </ul>
    </main>
  );
}

export default App;
