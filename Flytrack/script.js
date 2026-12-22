const pages = document.querySelectorAll('.page');

function showPage() {
  const id = location.hash.slice(1);
  const current = [...pages].find(page => page.id === id) || pages[0];
  pages.forEach(page => page.classList.toggle('active', page === current));
  animateButtons(current);
}

function animateButtons(page) {
  const row = el => Math.round(el.offsetTop / 50);
  [...page.querySelectorAll('a, button')]
    .sort((a, b) => row(a) - row(b) || a.offsetLeft - b.offsetLeft)
    .forEach((el, i) => el.style.animationDelay = `${i * 0.12}s`);
}

function fitPages() {

  const tall = matchMedia('(orientation: portrait)').matches;
  const k = Math.min(innerWidth / (tall ? 1080 : 1920), innerHeight / (tall ? 1920 : 1080));
  pages.forEach(page => page.style.transform = `translate(-50%, -50%) scale(${k})`);
}

window.addEventListener('hashchange', showPage);
window.addEventListener('resize', fitPages);
showPage();
fitPages();