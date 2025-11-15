// This file handles localStorage integration, saving tasks, loading tasks on page load, and updating localStorage when tasks are added, edited, or deleted.

const STORAGE_TASKS = 'todo.tasks.v1';
const STORAGE_THEME = 'todo.theme.v1';
const STORAGE_FILTER = 'todo.filter.v1';
const STORAGE_SEARCH = 'todo.search.v1';

function safeParse(json, fallback) {
  try {
    const v = JSON.parse(json);
    return Array.isArray(fallback) && !Array.isArray(v) ? fallback : (v ?? fallback);
  } catch {
    return fallback;
  }
}

export function loadTasks() {
  const raw = localStorage.getItem(STORAGE_TASKS);
  const tasks = safeParse(raw, []);
  return tasks.map(t => ({
    id: String(t.id ?? Date.now()),
    title: String(t.title ?? ''),
    done: Boolean(t.done),
    dueDate: t.dueDate ?? null,
  }));
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_TASKS, JSON.stringify(tasks));
}

export function loadTheme() {
  return localStorage.getItem(STORAGE_THEME) || 'light';
}

export function saveTheme(theme) {
  localStorage.setItem(STORAGE_THEME, theme);
}

export function loadFilter() {
  return localStorage.getItem(STORAGE_FILTER) || 'all';
}

export function saveFilter(value) {
  localStorage.setItem(STORAGE_FILTER, value);
}

export function loadSearch() {
  return localStorage.getItem(STORAGE_SEARCH) || '';
}

export function saveSearch(value) {
  localStorage.setItem(STORAGE_SEARCH, value);
}