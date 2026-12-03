import { getEventById, getEventsByAttraction } from './api.js';

const backdrop = document.getElementById('modal-backdrop');
const modal = document.getElementById('modal');
const content = document.getElementById('modal-content');
const closeBtn = document.getElementById('modal-close');

export async function openModal(id) {
  backdrop.hidden = false;
  modal.hidden = false;
  content.innerHTML = '<p style="padding:20px;">Loading...</p>';

  try {
    const ev = await getEventById(id);
    renderModalContent(ev);
  } catch (err) {
    content.innerHTML = `<p style="padding:20px;">Error: ${err.message}</p>`;
  }
}

function renderModalContent(ev) {
  // Формування цін
  let pricesHtml = '';
  if (ev.priceRanges.length > 0) {
    ev.priceRanges.forEach(price => {
      pricesHtml += `
        <div class="price-row">
          <span>|||| ${price.type || 'Standard'} ${price.min}-${price.max} ${price.currency}</span>
          <button class="btn-buy" onclick="window.open('${ev.url}', '_blank')">BUY TICKETS</button>
        </div>
      `;
    });
  } else {
    pricesHtml = `<div class="price-row"><button class="btn-buy" onclick="window.open('${ev.url}', '_blank')">BUY TICKETS</button></div>`;
  }

  content.innerHTML = `
    <img class="modal__img" src="${ev.image}" alt="${ev.name}" />
    <div class="modal__info">
      <div class="modal__section">
        <div class="modal__label">INFO</div>
        <div class="modal__text">${ev.info}</div>
      </div>
      <div class="modal__section">
        <div class="modal__label">WHEN</div>
        <div class="modal__text">${ev.date} ${ev.time ? `<br>${ev.time} (${ev.city}/${ev.country})` : ''}</div>
      </div>
      <div class="modal__section">
        <div class="modal__label">WHERE</div>
        <div class="modal__text">${ev.city}, ${ev.country}<br>${ev.venue}</div>
      </div>
      <div class="modal__section">
        <div class="modal__label">WHO</div>
        <div class="modal__text">${ev.attractionName || 'Various Artists'}</div>
      </div>
      <div class="modal__prices">
        <div class="modal__label">PRICES</div>
        ${pricesHtml}
      </div>
      
      <button class="btn-more" id="btn-more-from">MORE FROM THIS AUTHOR</button>
    </div>
  `;

  // Логіка для кнопки "More from this author"
  document.getElementById('btn-more-from').addEventListener('click', async (e) => {
    const btn = e.target;
    if (!ev.attractionId) return alert('No other events from this author.');
    btn.textContent = 'Loading...';
    const related = await getEventsByAttraction(ev.attractionId, ev.id);
    if (related.length === 0) {
      btn.textContent = 'No more events';
      return;
    }
    // Тут можна реалізувати відображення схожих подій, 
    // але за макетом це просто кнопка, тому для прикладу ми просто 
    // перезавантажимо модалку першою схожою подією:
    openModal(related[0].id);
  });
}

export function closeModal() {
  backdrop.hidden = true;
  modal.hidden = true;
}

closeBtn.addEventListener('click', closeModal);
backdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});