// Mobile navigation toggle with error handling
(function() {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navLinks.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isExpanded);
    });
  }
})();

// Scroll-triggered animations with error handling
(function() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  if (animatedElements.length > 0) {
    animatedElements.forEach(el => observer.observe(el));
  }
})();

// Hide scroll indicator on scroll with error handling
(function() {
  let scrolled = false;
  const scrollIndicator = document.querySelector('.scroll-indicator');

  if (scrollIndicator) {
    window.addEventListener('scroll', () => {
      if (!scrolled && window.scrollY > 100) {
        scrolled = true;
        scrollIndicator.style.opacity = '0';
      }
    });
  }
})();
