const paginationEl = document.getElementById('pagination');

export function renderPagination(page, totalPages, onPageChange) {
  paginationEl.innerHTML = '';
  if (totalPages <= 1) return;

  const pages = [];
  if (totalPages <= 7) {
    for (let i = 0; i < totalPages; i++) pages.push(i);
  } else {
    if (page < 3) {
      pages.push(0, 1, 2, 3, 4, '...', totalPages - 1);
    } else if (page > totalPages - 4) {
      pages.push(0, '...', totalPages - 5, totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1);
    } else {
      pages.push(0, '...', page - 1, page, page + 1, '...', totalPages - 1);
    }
  }

  pages.forEach(p => {
    if (p === '...') {
      const span = document.createElement('span');
      span.className = 'pagination__dots';
      span.textContent = '...';
      paginationEl.appendChild(span);
      return;
    }
    const btn = document.createElement('button');
    btn.className = 'pagination__btn';
    btn.textContent = p + 1;
    if (p === page) btn.setAttribute('aria-current', 'page');
    btn.addEventListener('click', () => {
      if (p !== page) onPageChange(p);
    });
    paginationEl.appendChild(btn);
  });
}