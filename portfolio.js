const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});
const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
nav.addEventListener('click', closeMenu);
let scheduled = false;
function updateCurrent() {
  const active = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3
    ? sections.at(-1) : sections.filter(section => section.getBoundingClientRect().top <= 105).at(-1) || sections[0];
  links.forEach(link => {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  scheduled = false;
}
function scheduleUpdate() {
  if (!scheduled) requestAnimationFrame(updateCurrent);
  scheduled = true;
}
window.addEventListener('scroll', scheduleUpdate, {passive: true});
window.addEventListener('resize', () => { if (innerWidth > 980) closeMenu(); scheduleUpdate(); });
updateCurrent();
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); }
  }));
  document.querySelectorAll('.project, .credential').forEach(el => observer.observe(el));
}
let operation = 0;
document.querySelector('.copy').addEventListener('click', async () => {
  const current = ++operation;
  const status = document.querySelector('#copy-status');
  const email = document.querySelector('.email').href.slice(7);
  try {
    await navigator.clipboard.writeText(email);
    status.textContent = 'Email copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(document.querySelector('.address'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Email selected. Use your device’s Copy command.';
  }
  setTimeout(() => { if (current === operation) status.textContent = ''; }, 6000);
});
