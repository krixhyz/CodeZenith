import { setFilter, setSearch } from './taskManager.js';

export function initFilters() {
  const btnAll = document.getElementById('filter-all');
  const btnActive = document.getElementById('filter-active');
  const btnCompleted = document.getElementById('filter-completed');
  const search = document.getElementById('search-input');

  if (btnAll && btnActive && btnCompleted) {
    btnAll.addEventListener('click', () => setFilter('all'));
    btnActive.addEventListener('click', () => setFilter('active'));
    btnCompleted.addEventListener('click', () => setFilter('completed'));
  }

  if (search) {
    let t;
    search.addEventListener('input', () => {
      clearTimeout(t);
      t = setTimeout(() => setSearch(search.value.trim()), 120);
    });
  }
}