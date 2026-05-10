/**
 * GlowHolder Main Script
 * Handles interactivity: header scroll, mobile menu, gallery, FAQ, fade animations
 */

// ────────────────────────────────────
// Initialize WhatsApp Links
// ────────────────────────────────────
function initWhatsAppLinks() {
  const waLinks = [
    { id: 'nav-wa-link', customMessage: null },
    { id: 'hero-wa-link', customMessage: null },
    { id: 'product-wa-link', customMessage: null },
    { id: 'order-wa-link', customMessage: null },
    { id: 'footer-wa-link', customMessage: null },
    { id: 'float-wa-link', customMessage: null },
    { id: 'mob-wa-link', customMessage: null }
  ];

  waLinks.forEach(link => {
    const element = document.getElementById(link.id);
    if (element) {
      element.href = CONFIG.whatsapp.getLink(link.customMessage);
      element.target = '_blank';
      element.rel = 'noopener noreferrer';
    }
  });
}

// ────────────────────────────────────
// Header Scroll Effect
// ────────────────────────────────────
const hdr = document.getElementById('hdr');
window.addEventListener('scroll', () => {
  hdr.classList.toggle('up', scrollY > 20);
}, { passive: true });

// ────────────────────────────────────
// Mobile Menu Toggle
// ────────────────────────────────────
document.getElementById('ham').onclick = () => {
  document.getElementById('mob').classList.add('show');
};

document.getElementById('mob-x').onclick = closeMob;

function closeMob() {
  document.getElementById('mob').classList.remove('show');
}

// ────────────────────────────────────
// Marquee Animation
// ────────────────────────────────────
const words = [
  'Handcrafted',
  'Warm Light',
  'Kayu Solid',
  'LED 2700K',
  'Touch Control',
  'Eco-Friendly',
  'Made with Love',
  'Garansi 1 Tahun'
];

const mtrackElement = document.getElementById('mtrack');
const allWords = [...words, ...words, ...words, ...words];
mtrackElement.innerHTML = allWords
  .map(w => `<span class="mitem"><span class="mdot"></span>${w}</span>`)
  .join('');

// ────────────────────────────────────
// Gallery Image Swap
// ────────────────────────────────────
function swap(btn, src) {
  const img = document.getElementById('main-img');
  img.classList.add('fade-swap');
  
  setTimeout(() => {
    img.src = src;
    img.classList.remove('fade-swap');
  }, 280);
  
  document.querySelectorAll('.thumbs button').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
}

// ────────────────────────────────────
// FAQ Accordion
// ────────────────────────────────────
function faq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  
  // Close all FAQ items
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  
  // Open clicked item if it was closed
  if (!isOpen) {
    item.classList.add('open');
  }
}

// ────────────────────────────────────
// Fade on Scroll Animation
// ────────────────────────────────────
const fadeElements = document.querySelectorAll('.fade');

const intersectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('on');
        intersectionObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

fadeElements.forEach(el => intersectionObserver.observe(el));

// ────────────────────────────────────
// Initialize on DOM Ready
// ────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initWhatsAppLinks();
});