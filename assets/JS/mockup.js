(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }
  document.querySelectorAll('[data-year]').forEach(node => node.textContent = new Date().getFullYear());
  const header = document.querySelector('.site-header');
  const updateHeader = () => {
    if (header) header.style.background = window.scrollY > 30 ? 'rgba(8,9,11,.9)' : 'transparent';
    if (header) header.style.backdropFilter = window.scrollY > 30 ? 'blur(16px)' : 'none';
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
})();