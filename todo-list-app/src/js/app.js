// Main JavaScript entry point for the To-Do List App

// Import necessary modules
import { loadTasks, saveTasks } from './storage.js';
import { initTaskManager } from './taskManager.js';
import { initTheme } from './theme.js';
import { initFilters } from './filters.js';

document.addEventListener('DOMContentLoaded', () => {
  initTaskManager();
  initTheme();
  initFilters();
});

// DOM Elements
const taskInput = document.getElementById('task-input');
const addTaskButton = document.getElementById('add-task-button');
const taskList = document.getElementById('task-list');
const taskCounter = document.getElementById('task-counter');
const clearCompletedButton = document.getElementById('clear-completed-button');

// Event Listeners
addTaskButton.addEventListener('click', () => {
    if (taskInput.value.trim()) {
        addTask(taskInput.value.trim());
        taskInput.value = '';
    }
});

taskInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter' && taskInput.value.trim()) {
        addTask(taskInput.value.trim());
        taskInput.value = '';
    }
});

taskList.addEventListener('click', (event) => {
    if (event.target.classList.contains('delete-button')) {
        deleteTask(event.target.dataset.id);
    } else if (event.target.classList.contains('task-checkbox')) {
        toggleTaskComplete(event.target.dataset.id);
    }
});

clearCompletedButton.addEventListener('click', () => {
    // Functionality to clear completed tasks
});

// Update task counter
const updateTaskCounter = () => {
    const totalTasks = document.querySelectorAll('.task-item').length;
    const completedTasks = document.querySelectorAll('.task-item.completed').length;
    taskCounter.textContent = `${completedTasks} of ${totalTasks} tasks completed`;
};

// Call updateTaskCounter whenever tasks are added or removed
// This function should be called in addTask, deleteTask, and toggleTaskComplete functions in taskManager.js