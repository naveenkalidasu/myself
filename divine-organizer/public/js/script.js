 
// public/js/script.js

// DOM Ready function
document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Initialize popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    const popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
    
    // Water intake tracker
    const waterGlasses = document.querySelectorAll('.water-glass');
    if (waterGlasses.length > 0) {
        waterGlasses.forEach((glass, index) => {
            glass.addEventListener('click', function() {
                this.querySelector('.water-fill').style.height = '100%';
                // You would typically send an AJAX request to update the database here
            });
        });
    }
    
    // Japa Mala counter
    const beads = document.querySelectorAll('.bead');
    if (beads.length > 0) {
        beads.forEach(bead => {
            bead.addEventListener('click', function() {
                const beadNum = this.getAttribute('data-bead');
                // You would typically send an AJAX request to update the database here
                this.classList.add('completed');
            });
        });
    }
    
    // Auto-calculate BMI
    const weightInput = document.getElementById('currentWeight');
    const heightInput = document.getElementById('height');
    const bmiDisplay = document.getElementById('bmiValue');
    
    if (weightInput && heightInput && bmiDisplay) {
        const calculateBMI = () => {
            const weight = parseFloat(weightInput.value);
            const height = parseFloat(heightInput.value) / 100; // convert cm to m
            
            if (weight && height) {
                const bmi = weight / (height * height);
                bmiDisplay.textContent = bmi.toFixed(1);
                
                // Update BMI category
                let category = '';
                if (bmi < 18.5) category = 'Underweight';
                else if (bmi < 25) category = 'Normal weight';
                else if (bmi < 30) category = 'Overweight';
                else category = 'Obese';
                
                bmiDisplay.nextElementSibling.textContent = `(${category})`;
            }
        };
        
        weightInput.addEventListener('input', calculateBMI);
        heightInput.addEventListener('input', calculateBMI);
    }
    
    // Progress bar animations
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
    
    // Form validation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const requiredFields = this.querySelectorAll('[required]');
            let valid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    valid = false;
                    field.classList.add('is-invalid');
                } else {
                    field.classList.remove('is-invalid');
                }
            });
            
            if (!valid) {
                e.preventDefault();
                // Show error message
                const errorDiv = document.createElement('div');
                errorDiv.className = 'alert alert-danger mt-3';
                errorDiv.textContent = 'Please fill in all required fields.';
                this.appendChild(errorDiv);
                
                // Remove error message after 3 seconds
                setTimeout(() => {
                    errorDiv.remove();
                }, 3000);
            }
        });
    });
    
    // Real-time character count for textareas
    const textareas = document.querySelectorAll('textarea');
    textareas.forEach(textarea => {
        const maxLength = textarea.getAttribute('maxlength');
        if (maxLength) {
            const counter = document.createElement('div');
            counter.className = 'form-text text-end';
            counter.textContent = `0/${maxLength}`;
            textarea.parentNode.appendChild(counter);
            
            textarea.addEventListener('input', function() {
                const count = this.value.length;
                counter.textContent = `${count}/${maxLength}`;
                
                if (count > maxLength * 0.9) {
                    counter.classList.add('text-danger');
                } else {
                    counter.classList.remove('text-danger');
                }
            });
        }
    });
    
    // Password strength meter
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        const strengthMeter = document.createElement('div');
        strengthMeter.className = 'password-strength mt-2';
        passwordInput.parentNode.appendChild(strengthMeter);
        
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            let strength = 0;
            let message = '';
            
            if (password.length >= 8) strength += 1;
            if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength += 1;
            if (password.match(/\d/)) strength += 1;
            if (password.match(/[^a-zA-Z\d]/)) strength += 1;
            
            switch(strength) {
                case 0:
                case 1:
                    message = 'Weak';
                    strengthMeter.className = 'password-strength text-danger';
                    break;
                case 2:
                    message = 'Medium';
                    strengthMeter.className = 'password-strength text-warning';
                    break;
                case 3:
                    message = 'Strong';
                    strengthMeter.className = 'password-strength text-success';
                    break;
                case 4:
                    message = 'Very Strong';
                    strengthMeter.className = 'password-strength text-success';
                    break;
            }
            
            strengthMeter.textContent = message;
        });
    }
});