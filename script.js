(() => {
  const header = document.querySelector('[data-header]');
  const menu = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 8);
  updateHeader(); window.addEventListener('scroll', updateHeader, { passive: true });
  menu?.addEventListener('click', () => { const open = links.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
  links?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { links.classList.remove('open'); menu?.setAttribute('aria-expanded', 'false'); }));
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) { const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 }); items.forEach(item => observer.observe(item)); } else items.forEach(item => item.classList.add('visible'));
})();
