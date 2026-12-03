const eventsEl = document.getElementById('events');

export function renderEvents(events) {
  eventsEl.innerHTML = '';
  if (!events.length) {
    eventsEl.innerHTML = `<li class="events__empty">No events found. Try another search.</li>`;
    return;
  }

  events.forEach(ev => {
    const li = document.createElement('li');
    li.className = 'event-card';
    li.dataset.id = ev.id;
    li.innerHTML = `
      <div class="event-card__img-wrap">
        <img class="event-card__img" src="${ev.image}" alt="${ev.name}" loading="lazy" />
      </div>
      <h3 class="event-card__title">${ev.name}</h3>
      <p class="event-card__date">${ev.date}</p>
      <p class="event-card__venue">📍 ${ev.venue}</p>
    `;
    eventsEl.appendChild(li);
  });
}