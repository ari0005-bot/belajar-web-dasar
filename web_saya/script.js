// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Simple header animation on load
window.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('header');
  header.style.opacity = '0';
  header.style.transform = 'translateY(40px)';
  setTimeout(() => {
    header.style.transition = 'all 800ms cubic-bezier(0.68, -0.55, 0.27, 1.55)';
    header.style.opacity = '1';
    header.style.transform = 'translateY(0)';
  }, 100);
});