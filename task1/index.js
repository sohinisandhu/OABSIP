const sideNav = document.getElementById('sideNavigationBar');
const menuButton = document.querySelector('.sideMenuButton');

function openNavbar() {
  sideNav.classList.add('open');
  menuButton.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeNavbar() {
  sideNav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = ''; // Restore scrolling
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (sideNav.classList.contains('open') && 
      !sideNav.contains(e.target) && 
      !menuButton.contains(e.target)) {
    closeNavbar();
  }
});

// Close menu on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sideNav.classList.contains('open')) {
    closeNavbar();
  }
});

// Smooth scroll for nav links
document.querySelectorAll('a.nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      window.scroll({
        top: targetSection.offsetTop - 60, // Adjust for fixed nav height
        behavior: 'smooth'
      });
    }
    closeNavbar();
  });
});

// Active nav link highlighting on scroll
const sections = document.querySelectorAll('section, .line');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.pageYOffset >= sectionTop - 100) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').substring(1) === current) {
      link.classList.add('active');
    }
  });
});

// Form validation and submission
const form = document.getElementById('signupForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const passwordError = document.getElementById('password-error');
const successMessage = document.getElementById('success-message');

function validateName() {
  const name = nameInput.value.trim();
  if (name === '') {
    nameError.textContent = 'Name is required';
    return false;
  } else if (name.length < 2) {
    nameError.textContent = 'Name must be at least 2 characters';
    return false;
  }
  nameError.textContent = '';
  return true;
}

function validateEmail() {
  const email = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === '') {
    emailError.textContent = 'Email is required';
    return false;
  } else if (!emailRegex.test(email)) {
    emailError.textContent = 'Please enter a valid email address';
    return false;
  }
  emailError.textContent = '';
  return true;
}

function validatePassword() {
  const password = passwordInput.value;
  if (password === '') {
    passwordError.textContent = 'Password is required';
    return false;
  } else if (password.length < 8) {
    passwordError.textContent = 'Password must be at least 8 characters';
    return false;
  }
  passwordError.textContent = '';
  return true;
}

nameInput.addEventListener('blur', validateName);
nameInput.addEventListener('input', () => {
  if (nameError.textContent) validateName();
});

emailInput.addEventListener('blur', validateEmail);
emailInput.addEventListener('input', () => {
  if (emailError.textContent) validateEmail();
});

passwordInput.addEventListener('blur', validatePassword);
passwordInput.addEventListener('input', () => {
  if (passwordError.textContent) validatePassword();
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();

  if (isNameValid && isEmailValid && isPasswordValid) {
    // Simulate form submission
    successMessage.textContent = `Thank you, ${nameInput.value}! Your account has been created successfully.`;
    successMessage.classList.add('show');
    form.reset();
    
    // Scroll to success message
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Hide success message after 5 seconds
    setTimeout(() => {
      successMessage.classList.remove('show');
    }, 5000);
  }
});
