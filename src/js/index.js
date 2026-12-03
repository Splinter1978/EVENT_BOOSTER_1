import { searchEvents, COUNTRIES } from './api.js';
import { renderEvents } from './render.js';
import { renderPagination } from './pagination.js';
import { openModal } from './modal.js';

const form = document.getElementById('search-form');
const input = document.getElementById('search-input');
const countryToggle = document.getElementById('country-toggle');
const countryLabel = document.getElementById('country-label');
const countryList = document.getElementById('country-list');
const eventsEl = document.getElementById('events');

let state = { keyword: '', countryCode: '', page: 0 };

// 1. Рендер країн
function initCountries() {
  COUNTRIES.forEach(c => {
    const li = document.createElement('li');
    li.textContent = c.name;
    li.addEventListener('click', () => {
      state.countryCode = c.code;
      countryLabel.textContent = c.name;
      countryList.hidden = true;
      fetchEvents(0);
    });
    countryList.appendChild(li);
  });
}

countryToggle.addEventListener('click', () => {
  countryList.hidden = !countryList.hidden;
});

// 2. Запит і рендер
async function fetchEvents(page = 0) {
  state.page = page;
  try {
    eventsEl.innerHTML = '<li class="events__empty">Loading...</li>';
    const res = await searchEvents({ ...state, page });
    
    renderEvents(res.events);
    renderPagination(res.page, res.totalPages, fetchEvents);
  } catch (err) {
    eventsEl.innerHTML = `<li class="events__empty">Error: ${err.message}</li>`;
  }
}

// 3. Пошук
form.addEventListener('submit', (e) => {
  e.preventDefault();
  state.keyword = input.value;
  fetchEvents(0);
});

// 4. Клік по картці (відкриття модалки)
eventsEl.addEventListener('click', (e) => {
  const card = e.target.closest('.event-card');
  if (card && card.dataset.id) {
    openModal(card.dataset.id);
  }
});

// 5. Ініціалізація
initCountries();
fetchEvents(0);