// js/script.js
document.addEventListener('DOMContentLoaded', () => {
  // Grab elements
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  const yearSpan = document.getElementById('year');

  // ✅ Set year in footer
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // ✅ Ensure nav exists
  if (!navToggle || !mainNav) {
    console.warn('⚠️ Navigation toggle or menu not found. Ensure elements with ID "navToggle" and "mainNav" exist in your HTML.');
    return;
  }

  // ✅ Set ARIA attribute
  navToggle.setAttribute('aria-expanded', 'false');

  // ✅ Toggle nav menu (mobile)
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = mainNav.classList.toggle('show');
    navToggle.setAttribute('aria-expanded', isOpen.toString());
  });

  // ✅ Close menu on outside click
  document.addEventListener('click', (e) => {
    if (mainNav.classList.contains('show') && !mainNav.contains(e.target) && !navToggle.contains(e.target)) {
      mainNav.classList.remove('show');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // ✅ Close on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mainNav.classList.contains('show')) {
      mainNav.classList.remove('show');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.focus();
    }
  });

  // ✅ Auto-close menu when nav link is clicked (on mobile)
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 900 && mainNav.classList.contains('show')) {
        mainNav.classList.remove('show');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // ✅ Close menu if window resized and desktop mode is entered
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && mainNav.classList.contains('show')) {
      mainNav.classList.remove('show');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
});

  // Simple contact form validation
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      
      if (!name || !email || !message) {
        feedback.textContent = 'Please fill in all fields.';
        feedback.style.color = 'red';
      } else if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        feedback.textContent = 'Please enter a valid email address.';
        feedback.style.color = 'red';
      } else {
        feedback.textContent = 'Thank you! Your message has been sent.';
        feedback.style.color = 'lime';
        form.reset();
      }
    });
  }

