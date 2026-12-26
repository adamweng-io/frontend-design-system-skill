// M3 Design System Workbench Interactive Controls

const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeLabel = document.getElementById('themeLabel');
const tokenSearch = document.getElementById('tokenSearch');
const filterBtns = document.querySelectorAll('.chip-btn');
const systemCards = document.querySelectorAll('.system-card');
const swatches = document.querySelectorAll('.swatch');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    themeLabel.textContent = next === 'dark' ? 'Light Mode' : 'Dark Mode';
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => {
      b.classList.remove('is-active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('is-active');
    btn.setAttribute('aria-selected', 'true');
    const mode = btn.dataset.filter;
    systemCards.forEach((card) => {
      card.style.display = mode === 'all' || card.dataset.status === mode ? '' : 'none';
    });
  });
});

if (tokenSearch) {
  tokenSearch.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    swatches.forEach((sw) => {
      const text = sw.textContent.toLowerCase();
      sw.style.display = !q || text.includes(q) ? '' : 'none';
    });
  });
}
