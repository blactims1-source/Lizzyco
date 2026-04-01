// Modal state
let modalStyle = '';
let modalFabric = '';
let currentStep = 1;

// Open booking modal
function openBookingModal() {
    document.getElementById('bookingModal').style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent scrolling
    showStep(1);
}

// Close booking modal
function closeBookingModal() {
    document.getElementById('bookingModal').style.display = 'none';
    document.body.style.overflow = 'auto'; // Re-enable scrolling
    resetModal();
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('bookingModal');
    if (event.target === modal) {
        closeBookingModal();
    }
}

// Show specific step in modal
function showStep(stepNumber) {
    // Hide all steps
    document.querySelectorAll('.modal-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Show requested step
    document.getElementById('step' + stepNumber).classList.add('active');
    currentStep = stepNumber;
}

// Select style in modal
function selectModalStyle(styleName) {
    modalStyle = styleName;
    const styleText = document.getElementById('modalStyleSelected');
    styleText.textContent = `✓ Selected: ${styleName}`;
    styleText.classList.add('show');
    
    // Move to next step after short delay
    setTimeout(() => {
        showStep(2);
    }, 500);
}

// Select fabric in modal
function selectModalFabric(fabricName) {
    modalFabric = fabricName;
    const fabricText = document.getElementById('modalFabricSelected');
    fabricText.textContent = `✓ Selected: ${fabricName}`;
    fabricText.classList.add('show');
    
    // Move to next step after short delay
    setTimeout(() => {
        showStep(3);
    }, 500);
}

// Handle form submission
document.getElementById('modalBookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const phone = this.querySelector('input[type="tel"]').value;
    const date = this.querySelector('input[type="date"]').value;
    const time = this.querySelector('input[type="time"]').value;
    const notes = this.querySelector('textarea').value || 'None';
    
    // Create confirmation message
    const confirmationMessage = `
        🎉 Booking Confirmed!
        
        Name: ${name}
        Email: ${email}
        Phone: ${phone}
        Style: ${modalStyle}
        Fabric: ${modalFabric}
        Appointment: ${date} at ${time}
        
        We'll send you a confirmation email shortly!
    `;
    
    // Show success message
    alert(confirmationMessage);
    
    // Log booking data (in real app, send to server)
    console.log('Booking Details:', {
        name, email, phone, modalStyle, modalFabric, date, time, notes
    });
    
    // Close modal and reset
    closeBookingModal();
});

// Reset modal to initial state
function resetModal() {
    modalStyle = '';
    modalFabric = '';
    currentStep = 1;
    
    // Reset selected text displays
    document.getElementById('modalStyleSelected').classList.remove('show');
    document.getElementById('modalFabricSelected').classList.remove('show');
    
    // Reset form
    document.getElementById('modalBookingForm').reset();
    
    // Reset radio buttons
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.checked = false;
    });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll animation effects
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all service cards, gallery items, and testimonials
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll(
        '.service-card, .gallery-item, .testimonial-card'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});