const body = document.body;
const nav = document.getElementById('slideNav');
const navToggle = document.querySelector('.nav-toggle');
const navClose = document.querySelector('.nav-close');
const navBackdrop = document.querySelector('.nav-backdrop');
const navLinks = [...document.querySelectorAll('.slide-nav__links a')];
const slides = [...document.querySelectorAll('[data-slide]')];
const currentSlide = document.getElementById('currentSlide');
const progressBar = document.getElementById('progressBar');

function setNav(open) {
  body.classList.toggle('nav-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  if (open) navClose.focus();
}

navToggle.addEventListener('click', () => setNav(true));
navClose.addEventListener('click', () => setNav(false));
navBackdrop.addEventListener('click', () => setNav(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setNav(false);
});
navLinks.forEach((link) => link.addEventListener('click', () => setNav(false)));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const number = entry.target.dataset.slide;
    currentSlide.textContent = number.padStart(2, '0');
    navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#slide-${number}`));
  });
}, { rootMargin: '-35% 0px -60% 0px', threshold: 0 });

slides.forEach((slide) => observer.observe(slide));

function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
}

window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

document.querySelectorAll('.person-card__photo img').forEach((image) => {
  image.addEventListener('error', () => {
    image.hidden = true;
  });
});
