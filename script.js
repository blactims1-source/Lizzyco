/* ============================================
   Lizzyco Fashion — script.js
   ============================================ */

// ─── State ────────────────────────────────────────────────────────────────────
let modalStyle  = '';
let modalFabric = '';
let currentStep = 1;

// ─── Navbar scroll effect ─────────────────────────────────────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}, { passive: true });

// ─── Hamburger menu ────────────────────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close menu on nav link click
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    });
});

// ─── Smooth scroll ─────────────────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const top    = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ─── Modal ─────────────────────────────────────────────────────────────────────
function openBookingModal() {
    const modal = document.getElementById('bookingModal');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    showStep(1);
}

function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    modal.classList.remove('open');
    document.body.style.overflow = '';
    resetModal();
}

// Close on backdrop click
document.getElementById('bookingModal').addEventListener('click', function (e) {
    if (e.target === this) closeBookingModal();
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeBookingModal();
});

function showStep(stepNum) {
    document.querySelectorAll('.modal-step').forEach(s => s.classList.remove('active'));
    document.getElementById('step' + stepNum).classList.add('active');
    currentStep = stepNum;
    updateProgress(stepNum);
}

function updateProgress(stepNum) {
    const widths = { 1: '33%', 2: '66%', 3: '100%' };
    document.getElementById('progressBar').style.width = widths[stepNum] || '33%';
}

function selectModalStyle(styleName) {
    modalStyle = styleName;
    const el = document.getElementById('modalStyleSelected');
    el.textContent = `Selected: ${styleName}`;
    el.classList.add('show');
    setTimeout(() => showStep(2), 450);
}

function selectModalFabric(fabricName) {
    modalFabric = fabricName;
    const el = document.getElementById('modalFabricSelected');
    el.textContent = `Selected: ${fabricName}`;
    el.classList.add('show');
    setTimeout(() => showStep(3), 450);
}

function resetModal() {
    modalStyle  = '';
    modalFabric = '';
    currentStep = 1;

    document.getElementById('modalStyleSelected').classList.remove('show');
    document.getElementById('modalFabricSelected').classList.remove('show');
    document.getElementById('modalBookingForm').reset();
    document.querySelectorAll('input[type="radio"]').forEach(r => { r.checked = false; });
    updateProgress(1);
}

// Form submission
document.getElementById('modalBookingForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name  = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const phone = this.querySelector('input[type="tel"]').value;
    const date  = this.querySelector('input[type="date"]').value;
    const time  = this.querySelector('input[type="time"]').value;
    const notes = this.querySelector('textarea').value || 'None';

    console.log('[Lizzyco] Booking submitted:', { name, email, phone, style: modalStyle, fabric: modalFabric, date, time, notes });

    // Show inline success instead of alert
    const form = document.getElementById('modalBookingForm');
    form.innerHTML = `
        <div style="text-align:center;padding:40px 0">
            <p style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;color:#c9a355;margin-bottom:12px">✓</p>
            <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#f0ebe3;margin-bottom:8px">Booking Confirmed!</h3>
            <p style="color:#8a7e6e;font-size:0.9rem;line-height:1.7">Thank you, <strong style="color:#e0c07a">${name}</strong>.<br>We will reach out at <strong style="color:#e0c07a">${email}</strong> to confirm your appointment on <strong style="color:#e0c07a">${date}</strong>.</p>
        </div>
    `;

    setTimeout(() => closeBookingModal(), 3200);
});

// ─── Scroll-reveal ─────────────────────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.08,
    rootMargin: '0px 0px -60px 0px',
});

document.addEventListener('DOMContentLoaded', () => {
    const targets = document.querySelectorAll(
        '.service-card, .gallery-item, .testimonial-card, .process-step, .hero-stats .stat'
    );

    targets.forEach((el, i) => {
        el.classList.add('reveal');
        el.style.transitionDelay = `${(i % 3) * 0.1}s`;
        revealObserver.observe(el);
    });
});
