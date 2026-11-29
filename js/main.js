// Meridian Design & Engineering — v2.0
// main.js

// --- Header scroll effect + logo swap ---
const header = document.querySelector('.site-header');
const logo = document.getElementById('site-logo');
const hero = document.getElementById('top');

function updateHeader() {
  const heroBottom = hero ? hero.offsetHeight : 500;
  const scrolled = window.scrollY > heroBottom - 80;
  header.classList.toggle('scrolled', scrolled);
  if (logo) {
    const src = scrolled
      ? 'images/logo/logo-lightbg.png'
      : 'images/logo/logo-darkbg.png';
    if (logo.getAttribute('src') !== src) logo.src = src;
  }
}

// Run on scroll, and also on load/resize so the header is correct when the
// page opens part-way down (e.g. via #contact or a refresh that restores position)
window.addEventListener('scroll', updateHeader, { passive: true });
window.addEventListener('resize', updateHeader);
window.addEventListener('load', updateHeader);
window.addEventListener('pageshow', updateHeader);
updateHeader();

// --- Mobile nav toggle ---
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
navToggle?.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});

// --- Close mobile nav on link click ---
document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', () => mainNav.classList.remove('open'));
});
