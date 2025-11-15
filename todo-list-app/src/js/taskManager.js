// taskManager.js
import { loadTasks, saveTasks, loadFilter, saveFilter, loadSearch, saveSearch } from './storage.js';

let tasks = [];
let currentFilter = 'all'; // 'all' | 'active' | 'completed'
let searchQuery = '';

let els = {};

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function matchesFilter(task) {
  if (currentFilter === 'active') return !task.done;
  if (currentFilter === 'completed') return task.done;
  return true;
}

function matchesSearch(task) {
  if (!searchQuery) return true;
  return task.title.toLowerCase().includes(searchQuery.toLowerCase());
}

function renderCounters() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.done).length;
  els.total.textContent = String(total);
  els.completed.textContent = String(completed);
}

function taskItemTemplate(task) {
  const li = document.createElement('li');
  li.id = `task-${task.id}`;
  li.className = `task-item${task.done ? ' completed' : ''}`;
  li.innerHTML = `
    <label class="task-left">
      <input type="checkbox" class="task-toggle" data-id="${task.id}" ${task.done ? 'checked' : ''} aria-label="Toggle complete" />
      <span class="task-title" data-id="${task.id}" title="Double-click to edit">${escapeHtml(task.title)}</span>
      ${task.dueDate ? `<time class="due" datetime="${task.dueDate}">${formatDate(task.dueDate)}</time>` : ''}
    </label>
    <div class="task-right">
      <button class="task-remove" data-id="${task.id}" aria-label="Remove">✕</button>
    </div>
  `;
  return li;
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
}

function formatDate(iso) {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleDateString();
  } catch {
    return '';
  }
}

function renderList() {
  const frag = document.createDocumentFragment();
  const visible = tasks.filter(t => matchesFilter(t) && matchesSearch(t));
  visible.forEach(t => frag.appendChild(taskItemTemplate(t)));
  els.list.innerHTML = '';
  els.list.appendChild(frag);
  renderCounters();
  updateFilterButtons();
}

function updateFilterButtons() {
  const map = {
    all: els.filterAll,
    active: els.filterActive,
    completed: els.filterCompleted,
  };
  [els.filterAll, els.filterActive, els.filterCompleted].forEach(btn => {
    if (!btn) return;
    const isActive = btn === map[currentFilter];
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

function addTaskFromInputs() {
  const title = els.input.value.trim();
  const dueDate = els.dueDate.value ? new Date(els.dueDate.value).toISOString().slice(0, 10) : null;
  if (!title) return;
  const task = { id: uid(), title, done: false, dueDate };
  tasks.push(task);
  saveTasks(tasks);
  els.input.value = '';
  // Keep due date after add? Clear to encourage quick entry.
  els.dueDate.value = '';
  renderList();
}

function startInlineEdit(spanEl, id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'edit-input';
  input.value = task.title;
  input.setAttribute('aria-label', 'Edit task title');

  const finish = (commit) => {
    spanEl.replaceWith(spanElClone); // restore original span
    if (commit) {
      const newTitle = input.value.trim();
      if (newTitle) {
        task.title = newTitle;
        saveTasks(tasks);
      }
    }
    renderList();
  };

  const spanElClone = spanEl.cloneNode(true);
  spanEl.replaceWith(input);
  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') finish(true);
    else if (e.key === 'Escape') finish(false);
  });
  input.addEventListener('blur', () => finish(true));
}

function handleListClick(e) {
  const toggle = e.target.closest('.task-toggle');
  const removeBtn = e.target.closest('.task-remove');
  const titleSpan = e.target.closest('.task-title');

  if (toggle) {
    const id = toggle.dataset.id;
    const t = tasks.find(x => x.id === id);
    if (t) {
      t.done = toggle.checked;
      saveTasks(tasks);
      renderList();
    }
    return;
  }

  if (removeBtn) {
    const id = removeBtn.dataset.id;
    tasks = tasks.filter(t => t.id !== id);
    saveTasks(tasks);
    renderList();
    return;
  }

  if (titleSpan && e.type === 'dblclick') {
    startInlineEdit(titleSpan, titleSpan.dataset.id);
  }
}

function clearCompleted() {
  const before = tasks.length;
  tasks = tasks.filter(t => !t.done);
  if (tasks.length !== before) {
    saveTasks(tasks);
    renderList();
  }
}

export function setFilter(value) {
  if (!['all', 'active', 'completed'].includes(value)) return;
  currentFilter = value;
  saveFilter(value);
  renderList();
}

export function setSearch(value) {
  searchQuery = value || '';
  saveSearch(searchQuery);
  renderList();
}

export function initTaskManager() {
  // Cache DOM
  els = {
    input: document.getElementById('task-input'),
    dueDate: document.getElementById('due-date-input'),
    addBtn: document.getElementById('add-btn'),
    list: document.getElementById('task-list'),
    total: document.getElementById('task-count-total'),
    completed: document.getElementById('task-count-completed'),
    clearCompleted: document.getElementById('clear-completed'),
    filterAll: document.getElementById('filter-all'),
    filterActive: document.getElementById('filter-active'),
    filterCompleted: document.getElementById('filter-completed'),
    search: document.getElementById('search-input'),
  };

  // Verify required nodes
  if (!els.input || !els.addBtn || !els.list) {
    console.error('Missing required DOM nodes. Expected #task-input, #add-btn, #task-list');
    return;
  }

  // Load state
  tasks = loadTasks();
  currentFilter = loadFilter();
  searchQuery = loadSearch();

  // Wire events
  els.addBtn.addEventListener('click', addTaskFromInputs);
  els.input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTaskFromInputs();
  });

  els.list.addEventListener('click', handleListClick);
  els.list.addEventListener('dblclick', handleListClick);

  if (els.clearCompleted) {
    els.clearCompleted.addEventListener('click', clearCompleted);
  }

  if (els.filterAll && els.filterActive && els.filterCompleted) {
    els.filterAll.addEventListener('click', () => setFilter('all'));
    els.filterActive.addEventListener('click', () => setFilter('active'));
    els.filterCompleted.addEventListener('click', () => setFilter('completed'));
  }

  if (els.search) {
    let t;
    els.search.value = searchQuery;
    els.search.addEventListener('input', () => {
      clearTimeout(t);
      t = setTimeout(() => setSearch(els.search.value.trim()), 120);
    });
  }

  // Initial render
  renderList();
}