/* Общие шапка и подвал */
(() => {
  const root = document.body.dataset.root || './';
  const page = document.body.dataset.page || '';

  const navItems = [
    { page: 'home', href: 'index.html', label: 'Главная' },
    { page: 'galaxies', href: 'galaxies/index.html', label: 'Галактики' },
    { page: 'planets', href: 'planets/index.html', label: 'Планеты' },
    { page: 'practice', href: 'practice/index.html', label: 'Практика' },
  ];

  const footerItems = [
    { href: 'galaxies/index.html', label: 'Галактики' },
    { href: 'planets/index.html', label: 'Планеты' },
    { href: 'practice/index.html', label: 'Практика' },
    { href: 'task1/index.html', label: 'Задание 1' },
    { href: 'task2/index.html', label: 'Задание 2' },
    { href: 'task3/index.html', label: 'Задание 3' },
    { href: 'task4/index.html', label: 'Задание 4' },
    { href: 'task5/index.html', label: 'Задание 5' },
  ];

  const navLinks = navItems
    .map((item) => {
      const active = item.page === page;
      const className = active ? 'navLink active' : 'navLink';
      return `<a class="${className}" href="${root}${item.href}">${item.label}</a>`;
    })
    .join('');

  const footerLinks = footerItems
    .map((item) => `<a href="${root}${item.href}">${item.label}</a>`)
    .join('');

  const header = document.createElement('header');
  header.className = 'header';
  header.innerHTML = `
    <a class="header-logo" href="${root}index.html">
      <span class="header-logo-peak"></span>
      <span class="header-logo-text">КОСМОС</span>
    </a>
    <button class="burger" type="button">
      <span></span>
      <span></span>
      <span></span>
    </button>
    <nav class="nav">${navLinks}</nav>
  `;

  const burger = header.querySelector('.burger');

  let last = 0;

  const setOpen = (open) => {
    header.dataset.open = String(open);
    /* Открытое меню всегда остаётся на экране: сбрасываем скрытие и точку отсчёта скролла */
    if (open) {
      header.dataset.hidden = 'false';
      last = scrollY;
    }
  };

  burger.onclick = () => {
    setOpen(header.dataset.open !== 'true');
  };

  addEventListener('scroll', () => {
    /* Пока меню открыто, шапку не прячем */
    if (header.dataset.open === 'true') {
      last = scrollY;
      return;
    }
    header.dataset.hidden = String(scrollY > last && scrollY > 80);
    last = scrollY;
  }, { passive: true });

  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.innerHTML = `
    <div class="footerInner">
      <div class="brand">
        <a class="footer-logo" href="${root}index.html">
          <span class="footer-logo-peak"></span>
          <span class="footer-logo-text">КОСМОС</span>
        </a>
      </div>
      <div class="links">${footerLinks}</div>
      <div class="copy">
        <p>© 2026 Космический гид.</p>
        <p>Учебный проект.</p>
      </div>
    </div>
  `;

  document.body.prepend(header);
  document.body.append(footer);
})();
