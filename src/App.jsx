import React from 'react';
import { TaskProvider } from './context/TaskContext';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { FilterBar } from './components/FilterBar';
import { ThemeToggle } from './components/ThemeToggle';
import './styles/app.css';

export default function App() {
  return (
    <TaskProvider>
      <div className="App">
        <header className="app-header">
          <h1 className="app-title">Task Manager</h1>
          <ThemeToggle />
        </header>
        <main>
          <TaskForm />
          <FilterBar />
          <TaskList />
        </main>
      </div>
    </TaskProvider>
  );
}

