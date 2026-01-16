import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';

export function TaskForm() {
  const [text, setText] = useState('');
  const { addTask } = useTasks();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTask(text.trim());
    setText('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder="Enter your task?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </form>
  );
}
