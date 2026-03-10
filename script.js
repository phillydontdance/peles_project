/* Modern Agriculture Website - Interactive JavaScript */

// ============================================
// FEATURE 1: Image Slideshow/Carousel
// ============================================

let currentSlide = 0;

function changeSlide(n) {
    const images = document.querySelectorAll('.carousel-image');
    
    // Remove active class from all images
    images.forEach(img => img.classList.remove('active'));
    
    // Update slide index
    currentSlide += n;
    
    // Wrap around if at the ends
    if (currentSlide >= images.length) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = images.length - 1;
    }
    
    // Add active class to current image
    images[currentSlide].classList.add('active');
}

// Auto-advance carousel every 5 seconds
setInterval(() => {
    changeSlide(1);
}, 5000);

// ============================================
// FEATURE 2: Read More / Hide Toggle
// ============================================

function toggleReadMore(button) {
    // Find the hidden content div that follows the button
    const hiddenContent = button.nextElementSibling;
    
    // Check if content is currently hidden
    const isHidden = hiddenContent.style.display === 'none';
    
    // Toggle display
    hiddenContent.style.display = isHidden ? 'block' : 'none';
    
    // Change button text
    button.textContent = isHidden ? 'Read Less' : 'Read More';
    
    // Add visual feedback
    button.style.backgroundColor = isHidden ? '#2d5016' : '#5a8c47';
}

// ============================================
// FEATURE 3: Form Validation
// ============================================

function validateForm(event) {
    // Prevent default form submission
    event.preventDefault();
    
    // Get form inputs
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const successMessage = document.getElementById('successMessage');
    
    // Reset error messages
    nameError.textContent = '';
    emailError.textContent = '';
    successMessage.style.display = 'none';
    
    // Flag for validation
    let isValid = true;
    
    // Validate Name
    const name = nameInput.value.trim();
    if (name === '') {
        nameError.textContent = '⚠ Please enter your name';
        nameInput.focus();
        isValid = false;
    } else if (name.length < 3) {
        nameError.textContent = '⚠ Name must be at least 3 characters long';
        nameInput.focus();
        isValid = false;
    } else if (!isValidName(name)) {
        nameError.textContent = '⚠ Name can only contain letters and spaces';
        nameInput.focus();
        isValid = false;
    }
    
    // Validate Email
    const email = emailInput.value.trim();
    if (email === '') {
        emailError.textContent = '⚠ Please enter your email address';
        if (isValid) {
            emailInput.focus();
        }
        isValid = false;
    } else if (!isValidEmail(email)) {
        emailError.textContent = '⚠ Please enter a valid email address';
        if (isValid) {
            emailInput.focus();
        }
        isValid = false;
    }
    
    // If all validations pass, show success message
    if (isValid) {
        successMessage.style.display = 'block';
        
        // Log form data (in real app, this would be sent to server)
        console.log('Form submitted successfully:', {
            name: name,
            email: email,
            timestamp: new Date().toISOString()
        });
        
        // Clear the form
        nameInput.value = '';
        emailInput.value = '';
        
        // Hide success message after 4 seconds
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 4000);
    }
}

/**
 * Validates email format using regex
 * Checks for basic email structure: localpart@domain.extension
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validates name - only letters and spaces allowed
 */
function isValidName(name) {
    const nameRegex = /^[a-zA-Z\s]+$/;
    return nameRegex.test(name);
}

// ============================================
// Additional Features & Enhancements
// ============================================

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add input feedback on focus
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('focus', function() {
        this.style.backgroundColor = '#f9f9f9';
    });
    
    input.addEventListener('blur', function() {
        this.style.backgroundColor = '#ffffff';
    });
});

// Real-time email validation feedback
const emailInput = document.getElementById('email');
if (emailInput) {
    emailInput.addEventListener('change', function() {
        if (this.value && !isValidEmail(this.value)) {
            this.style.borderColor = '#e74c3c';
        } else if (this.value && isValidEmail(this.value)) {
            this.style.borderColor = '#2ecc71';
        } else {
            this.style.borderColor = '#a8d56e';
        }
    });
}

// Real-time name validation feedback
const nameInput = document.getElementById('name');
if (nameInput) {
    nameInput.addEventListener('change', function() {
        if (this.value && !isValidName(this.value)) {
            this.style.borderColor = '#e74c3c';
        } else if (this.value && isValidName(this.value) && this.value.length >= 3) {
            this.style.borderColor = '#2ecc71';
        } else {
            this.style.borderColor = '#a8d56e';
        }
    });
}

// Keyboard support for carousel
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowLeft') {
        changeSlide(-1);
    } else if (event.key === 'ArrowRight') {
        changeSlide(1);
    }
});

// Initialize page with logging
console.log('🌾 Modern Agriculture Website Loaded Successfully!');
console.log('Features Active:');
console.log('✓ Image Carousel (auto-advances every 5 seconds, use arrow buttons or keyboard arrows)');
console.log('✓ Read More Toggle (click "Read More" buttons to expand content)');
console.log('✓ Form Validation (email and name validation with real-time feedback)');
