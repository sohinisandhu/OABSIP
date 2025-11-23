// Mobile menu toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navbar = document.getElementById('navbar');

mobileMenuToggle.addEventListener('click', () => {
  const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
  mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
  navbar.classList.toggle('active');
  document.body.style.overflow = navbar.classList.contains('active') ? 'hidden' : '';
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (navbar.classList.contains('active') && 
      !navbar.contains(e.target) && 
      !mobileMenuToggle.contains(e.target)) {
    navbar.classList.remove('active');
    mobileMenuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});

// Close menu on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navbar.classList.contains('active')) {
    navbar.classList.remove('active');
    mobileMenuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});

// Smooth scroll for navigation links
document.querySelectorAll('.navbar a').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        const headerHeight = document.querySelector('.site-header').offsetHeight;
        window.scrollTo({
          top: targetSection.offsetTop - headerHeight - 20,
          behavior: 'smooth'
        });
      }
      // Close mobile menu
      navbar.classList.remove('active');
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
});

// Active nav link highlighting on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar a[href^="#"]');

function updateActiveNavLink() {
  let current = '';
  const scrollPosition = window.pageYOffset + 150;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNavLink);
updateActiveNavLink(); // Initial call

// Form validation and submission
const contactForm = document.getElementById('contactForm');
const contactName = document.getElementById('contactName');
const contactEmail = document.getElementById('contactEmail');
const contactMessage = document.getElementById('contactMessage');
const contactNameError = document.getElementById('contactNameError');
const contactEmailError = document.getElementById('contactEmailError');
const contactMessageError = document.getElementById('contactMessageError');
const contactSuccess = document.getElementById('contactSuccess');

function validateContactName() {
  const name = contactName.value.trim();
  if (name === '') {
    contactNameError.textContent = 'Name is required';
    return false;
  } else if (name.length < 2) {
    contactNameError.textContent = 'Name must be at least 2 characters';
    return false;
  }
  contactNameError.textContent = '';
  return true;
}

function validateContactEmail() {
  const email = contactEmail.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === '') {
    contactEmailError.textContent = 'Email is required';
    return false;
  } else if (!emailRegex.test(email)) {
    contactEmailError.textContent = 'Please enter a valid email address';
    return false;
  }
  contactEmailError.textContent = '';
  return true;
}

function validateContactMessage() {
  const message = contactMessage.value.trim();
  if (message === '') {
    contactMessageError.textContent = 'Message is required';
    return false;
  } else if (message.length < 10) {
    contactMessageError.textContent = 'Message must be at least 10 characters';
    return false;
  }
  contactMessageError.textContent = '';
  return true;
}

contactName.addEventListener('blur', validateContactName);
contactName.addEventListener('input', () => {
  if (contactNameError.textContent) validateContactName();
});

contactEmail.addEventListener('blur', validateContactEmail);
contactEmail.addEventListener('input', () => {
  if (contactEmailError.textContent) validateContactEmail();
});

contactMessage.addEventListener('blur', validateContactMessage);
contactMessage.addEventListener('input', () => {
  if (contactMessageError.textContent) validateContactMessage();
});

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const isNameValid = validateContactName();
  const isEmailValid = validateContactEmail();
  const isMessageValid = validateContactMessage();

  if (isNameValid && isEmailValid && isMessageValid) {
    // Simulate form submission
    contactSuccess.textContent = `Thank you, ${contactName.value}! Your message has been received. I'll get back to you soon.`;
    contactSuccess.classList.add('show');
    contactForm.reset();
    
    // Scroll to success message
    contactSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Hide success message after 5 seconds
    setTimeout(() => {
      contactSuccess.classList.remove('show');
    }, 5000);
  }
});

// Add fade-in animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe sections for animation
document.querySelectorAll('section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(20px)';
  section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(section);
});

