let currentSlide = 0;

function changeSlide(n) {
    const images = document.querySelectorAll('.carousel-image');
    
    images.forEach(img => img.classList.remove('active'));
    
    currentSlide += n;
    
    if (currentSlide >= images.length) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = images.length - 1;
    }
    
    images[currentSlide].classList.add('active');
}

setInterval(() => {
    changeSlide(1);
}, 5000);

function toggleReadMore(button) {
    const hiddenContent = button.nextElementSibling;
    
    const isHidden = hiddenContent.style.display === 'none';
    
    hiddenContent.style.display = isHidden ? 'block' : 'none';
    
    button.textContent = isHidden ? 'Read Less' : 'Read More';
    
    button.style.backgroundColor = isHidden ? '#2d5016' : '#5a8c47';
}

function validateForm(event) {
    event.preventDefault();
    
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const successMessage = document.getElementById('successMessage');
    
    nameError.textContent = '';
    emailError.textContent = '';
    successMessage.style.display = 'none';
    
    let isValid = true;
    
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
    
    if (isValid) {
        successMessage.style.display = 'block';
        
        console.log('Form submitted successfully:', {
            name: name,
            email: email,
            timestamp: new Date().toISOString()
        });
        
        nameInput.value = '';
        emailInput.value = '';
        
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 4000);
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidName(name) {
    const nameRegex = /^[a-zA-Z\s]+$/;
    return nameRegex.test(name);
}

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

document.querySelectorAll('input').forEach(input => {
    input.addEventListener('focus', function() {
        this.style.backgroundColor = '#f9f9f9';
    });
    
    input.addEventListener('blur', function() {
        this.style.backgroundColor = '#ffffff';
    });
});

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

document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowLeft') {
        changeSlide(-1);
    } else if (event.key === 'ArrowRight') {
        changeSlide(1);
    }
});
