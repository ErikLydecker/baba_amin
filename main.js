import './style.css'

// Initial load animations
window.addEventListener('DOMContentLoaded', () => {
    
  // Make elements visible but initially styled for animation
  const headerLogo = document.querySelector('.hero-logo');
  const headerTitle = document.querySelector('.hero-title');
  
  if(headerLogo) {
      headerLogo.style.opacity = '0';
      headerLogo.style.transform = 'translateY(40px) scale(0.95)';
      headerLogo.style.transition = 'opacity 1s ease-out, transform 1s cubic-bezier(0.16, 1, 0.3, 1)';
  }
  
  if(headerTitle) {
      headerTitle.style.opacity = '0';
      headerTitle.style.transform = 'translateY(20px)';
      headerTitle.style.transition = 'opacity 1s ease-out 0.3s, transform 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s';
  }

  // Trigger initial animations
  requestAnimationFrame(() => {
      requestAnimationFrame(() => {
          if(headerLogo) {
              headerLogo.style.opacity = '1';
              headerLogo.style.transform = 'translateY(0) scale(1)';
          }
          if(headerTitle) {
              headerTitle.style.opacity = '1';
              headerTitle.style.transform = 'translateY(0)';
          }
      });
  });

  // Vanilla JS Intersection Observer for scroll animations
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Setup reveal elements
  const revealElements = document.querySelectorAll('.reveal-text, .reveal-img, .fade-in-element');
  revealElements.forEach((elem) => {
    // We add base transition styles to the CSS, so we just observe them here
    elem.style.visibility = 'visible'; // Ensure they are visible in the DOM flow
    observer.observe(elem);
  });
});