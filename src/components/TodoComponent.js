import React, { useState } from 'react';
import './TodoComponent.css';

function TodoComponent() {
  const [todos, setTodos] = useState([
    { id: 1, title: 'Learn React', completed: true },
    { id: 2, title: 'Build a Todo App', completed: false },
  ]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (inputValue.trim()) {
      const newTodo = {
        id: Date.now(),
        title: inputValue,
        completed: false,
      };
      setTodos([...todos, newTodo]);
      setInputValue('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const completedCount = todos.filter((todo) => todo.completed).length;

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  return (
    <div className="todo-container">
      <div className="todo-header">
        <h2>My Tasks</h2>
        <div className="todo-stats">
          <span className="stat">
            Total: <strong>{todos.length}</strong>
          </span>
          <span className="stat">
            Completed: <strong>{completedCount}</strong>
          </span>
          <span className="stat">
            Pending: <strong>{todos.length - completedCount}</strong>
          </span>
        </div>
      </div>

      <div className="todo-input-section">
        <input
          type="text"
          className="todo-input"
          placeholder="Add a new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button className="add-btn" onClick={addTodo}>
          + Add Task
        </button>
      </div>

      <div className="todo-list">
        {todos.length === 0 ? (
          <div className="empty-state">
            <p>🎉 No tasks! You're all caught up.</p>
          </div>
        ) : (
          <ul>
            {todos.map((todo) => (
              <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <div className="todo-content">
                  <input
                    type="checkbox"
                    className="todo-checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  <span className="todo-title">{todo.title}</span>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => deleteTodo(todo.id)}
                  title="Delete task"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="progress-section">
        <label>Progress</label>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${todos.length > 0 ? (completedCount / todos.length) * 100 : 0}%`,
            }}
          ></div>
        </div>
        <p className="progress-text">
          {todos.length > 0
            ? `${Math.round((completedCount / todos.length) * 100)}% complete`
            : '0% complete'}
        </p>
      </div>
    </div>
  );
}

export default TodoComponent;