// ===== Mobile Menu Toggle =====
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

// ===== Newsletter Form (demo) =====
document.querySelectorAll('.newsletter-form').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for subscribing to Greyhound News!');
    form.reset();
  });
});

// ===== Contact Form (demo) =====
document.querySelectorAll('.contact-form form').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Your message has been sent. We will contact you soon!');
    form.reset();
  });
});