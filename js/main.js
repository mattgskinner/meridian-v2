// Meridian Design & Engineering — v2.0
// main.js

// --- Header scroll effect + logo swap ---
const header = document.querySelector('.site-header');
const logo = document.getElementById('site-logo');
const hero = document.getElementById('top');

window.addEventListener('scroll', () => {
  const heroBottom = hero ? hero.offsetHeight : 500;
  const scrolled = window.scrollY > heroBottom - 80;
  header.classList.toggle('scrolled', scrolled);
  if (logo) {
    logo.src = scrolled
      ? 'images/logo/logo-lightbg.png'
      : 'images/logo/logo-darkbg.png';
  }
});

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
