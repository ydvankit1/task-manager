import React from 'react';
import { Trash2 } from 'lucide-react';
import { useTasks } from '../context/TaskContext';

export const TaskItem = React.memo(({ task }) => {
  const { toggleTask, deleteTask } = useTasks();

  return (
    <li className="task-item">
      <div className="task-content">
        <input
          type="checkbox"
          className="custom-checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />

        <span className={`task-text ${task.completed ? 'completed' : ''}`}>
          {task.text}
        </span>
      </div>

      <button
        className="delete-btn"
        onClick={() => deleteTask(task.id)}
        aria-label="Delete task"
      >
        <Trash2 size={18} />
      </button>
    </li>
  );
});
