import React from 'react';
import { ClipboardList } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { TaskItem } from './TaskItem';

export function TaskList() {
  const { tasks, filteredTasks } = useTasks();

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <ClipboardList size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
        <h3>No tasks yet</h3>
        <p>Add a task above to get started.</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {filteredTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}
