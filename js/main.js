// Защита от двойного выполнения
if (!window.__BRK_INIT__) {
  window.__BRK_INIT__ = true;
    // Показываем страницу после полной загрузки DOM
  document.documentElement.classList.add('brk-loaded');
  // Сброс позиции скролла при загрузке страницы
if (window.location.hash === '') {
  window.scrollTo(0, 0);
}

  // Мобильное меню — только если burger существует
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', () => nav.classList.toggle('open'));
  }

  // Год в футере — только если элемент существует
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Форма заявки
  const form = document.getElementById('orderForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form));
      const body = `Имя: ${d.name}%0AТелефон: ${d.phone}%0AСообщение: ${d.message || '—'}`;
      window.location.href = `mailto:info@bigrk.ru?subject=Заявка с сайта БРК&body=${body}`;
      alert('Заявка сформирована! Откроется почтовая программа. Или просто позвоните: 8 968 612-05-94');
    });
  }
}