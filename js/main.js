/**
 * Portfolio JavaScript - Optimized & Modular
 * Features: Smooth scrolling, particles, skill animations, form handling, mobile menu
 */

// Configuration
const CONFIG = {
  particles: {
    count: 30, // Reduced from 50 for better performance
    minSize: 2,
    maxSize: 7,
    maxDelay: 6
  },
  scroll: {
    headerThreshold: 100,
    scrollTopThreshold: 300
  },
  animation: {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  }
};

// DOM Elements Cache
const DOM = {
  get header() { return document.querySelector('.header'); },
  get navLinks() { return document.querySelector('.nav-links'); },
  get mobileMenu() { return document.querySelector('.mobile-menu'); },
  get particlesContainer() { return document.querySelector('.particles'); },
  get skillsSection() { return document.querySelector('.skills'); },
  get contactForm() { return document.querySelector('.contact-form'); },
  get scrollTopBtn() { return document.querySelector('.scroll-top'); }
};

/**
 * Smooth scroll to a section
 * @param {string} sectionId - The ID of the section to scroll to
 */
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
    // Close mobile menu if open
    closeMobileMenu();
  }
}

/**
 * Create floating particles in the hero section
 */
function createParticles() {
  const container = DOM.particlesContainer;
  if (!container) return;

  // Use DocumentFragment for better performance
  const fragment = document.createDocumentFragment();
  const { count, minSize, maxSize, maxDelay } = CONFIG.particles;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.setAttribute('aria-hidden', 'true');

    const size = Math.random() * (maxSize - minSize) + minSize;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const delay = Math.random() * maxDelay;

    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x}%;
      top: ${y}%;
      animation-delay: ${delay}s;
    `;

    fragment.appendChild(particle);
  }

  container.appendChild(fragment);
}

/**
 * Initialize skill bars animation with IntersectionObserver
 */
function initSkillsAnimation() {
  const skillsSection = DOM.skillsSection;
  if (!skillsSection) return;

  const skillBars = skillsSection.querySelectorAll('.skill-progress');

  // Store original widths and reset to 0
  skillBars.forEach(bar => {
    const width = bar.style.width || bar.getAttribute('data-width');
    bar.setAttribute('data-width', width);
    bar.style.setProperty('--skill-level', width);
    bar.style.width = '0';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Animate all skill bars
        skillBars.forEach((bar, index) => {
          setTimeout(() => {
            bar.classList.add('animated');
          }, index * 100); // Stagger animation
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(skillsSection);
}

/**
 * Initialize reveal animations for elements
 */
function initRevealAnimations() {
  const revealElements = document.querySelectorAll(
    '.section-title, .timeline-item, .project-card, .skill-category, .about-content, .contact-content'
  );

  if (revealElements.length === 0) return;

  // Add reveal class to all elements
  revealElements.forEach(element => {
    element.classList.add('reveal');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: CONFIG.animation.threshold,
    rootMargin: CONFIG.animation.rootMargin
  });

  revealElements.forEach(element => observer.observe(element));
}

/**
 * Handle contact form submission
 * @param {Event} event - Form submit event
 */
async function handleFormSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const submitBtn = form.querySelector('.submit-btn');
  const originalText = submitBtn.textContent;

  // Get form data
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  // Basic validation
  if (!validateForm(data)) {
    showFormMessage(form, 'Please fill in all fields correctly.', 'error');
    return;
  }

  // Show loading state
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';

  try {
    // Simulate API call (replace with actual endpoint)
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Show success message
    showFormMessage(form, 'Thank you for your message! I\'ll get back to you soon.', 'success');
    form.reset();
  } catch (error) {
    showFormMessage(form, 'Something went wrong. Please try again later.', 'error');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  }
}

/**
 * Validate form data
 * @param {Object} data - Form data object
 * @returns {boolean} - Whether form is valid
 */
function validateForm(data) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return (
    data.name?.trim().length > 0 &&
    emailRegex.test(data.email) &&
    data.subject?.trim().length > 0 &&
    data.message?.trim().length > 0
  );
}

/**
 * Show form message
 * @param {HTMLElement} form - Form element
 * @param {string} message - Message to display
 * @param {string} type - Message type ('success' or 'error')
 */
function showFormMessage(form, message, type) {
  // Remove existing message
  const existingMessage = form.querySelector('.form-message');
  if (existingMessage) {
    existingMessage.remove();
  }

  // Create new message
  const messageEl = document.createElement('div');
  messageEl.className = `form-message ${type}`;
  messageEl.textContent = message;
  messageEl.setAttribute('role', 'alert');

  form.insertBefore(messageEl, form.firstChild);

  // Auto-remove after 5 seconds
  setTimeout(() => {
    messageEl.remove();
  }, 5000);
}

/**
 * Toggle mobile menu
 */
function toggleMobileMenu() {
  const navLinks = DOM.navLinks;
  if (!navLinks) return;

  navLinks.classList.toggle('mobile-active');

  // Update ARIA attributes
  const mobileMenu = DOM.mobileMenu;
  const isExpanded = navLinks.classList.contains('mobile-active');
  mobileMenu.setAttribute('aria-expanded', isExpanded);
}

/**
 * Close mobile menu
 */
function closeMobileMenu() {
  const navLinks = DOM.navLinks;
  const mobileMenu = DOM.mobileMenu;

  if (navLinks) {
    navLinks.classList.remove('mobile-active');
  }
  if (mobileMenu) {
    mobileMenu.setAttribute('aria-expanded', 'false');
  }
}

/**
 * Handle scroll events (header background & scroll-to-top button)
 */
function handleScroll() {
  const header = DOM.header;
  const scrollTopBtn = DOM.scrollTopBtn;
  const scrollY = window.scrollY;

  // Update header background
  if (header) {
    if (scrollY > CONFIG.scroll.headerThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  // Show/hide scroll-to-top button
  if (scrollTopBtn) {
    if (scrollY > CONFIG.scroll.scrollTopThreshold) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }
}

/**
 * Create scroll-to-top button
 */
function createScrollTopButton() {
  const button = document.createElement('button');
  button.className = 'scroll-top';
  button.innerHTML = '<i class="fas fa-arrow-up" aria-hidden="true"></i>';
  button.setAttribute('aria-label', 'Scroll to top');
  button.setAttribute('type', 'button');

  button.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  document.body.appendChild(button);
}

/**
 * Initialize navigation event listeners
 */
function initNavigation() {
  // Navigation links - use event delegation
  const navLinks = DOM.navLinks;
  if (navLinks) {
    navLinks.addEventListener('click', (event) => {
      const link = event.target.closest('a[data-section]');
      if (link) {
        event.preventDefault();
        const sectionId = link.getAttribute('data-section');
        scrollToSection(sectionId);
      }
    });
  }

  // Mobile menu toggle
  const mobileMenu = DOM.mobileMenu;
  if (mobileMenu) {
    mobileMenu.addEventListener('click', toggleMobileMenu);
    mobileMenu.setAttribute('aria-label', 'Toggle navigation menu');
    mobileMenu.setAttribute('aria-expanded', 'false');
  }

  // Close mobile menu on escape key
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMobileMenu();
    }
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (event) => {
    const navLinks = DOM.navLinks;
    const mobileMenu = DOM.mobileMenu;

    if (navLinks?.classList.contains('mobile-active') &&
        !navLinks.contains(event.target) &&
        !mobileMenu?.contains(event.target)) {
      closeMobileMenu();
    }
  });
}

/**
 * Initialize form event listeners
 */
function initForm() {
  const contactForm = DOM.contactForm;
  if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);
  }
}

/**
 * Debounce function for scroll events
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} - Debounced function
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Initialize all features when DOM is ready
 */
function init() {
  // Create particles
  createParticles();

  // Create scroll-to-top button
  createScrollTopButton();

  // Initialize navigation
  initNavigation();

  // Initialize form
  initForm();

  // Initialize animations
  initSkillsAnimation();
  initRevealAnimations();

  // Handle scroll events (debounced for performance)
  const debouncedScroll = debounce(handleScroll, 10);
  window.addEventListener('scroll', debouncedScroll, { passive: true });

  // Initial scroll check
  handleScroll();
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { scrollToSection, validateForm };
}
