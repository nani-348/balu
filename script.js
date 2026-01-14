// Global variables 


// Initialize EmailJS with your public key 
(function () {
    emailjs.init("ticqJg3yi_7s1Vmse"); // Your EmailJS public key 
})();

// Main functionality 
document.addEventListener('DOMContentLoaded', function () {
    // Add page transition class 
    document.body.classList.add('page-load');

    // Trigger animations after short delay 
    setTimeout(() => {
        document.body.classList.remove('page-load');
    }, 50);

    // Viewer count logic 
    let viewerCount = localStorage.getItem('viewerCount');
    viewerCount = viewerCount ? parseInt(viewerCount) + 1 : 1;
    localStorage.setItem('viewerCount', viewerCount);

    // Set minimum date for date picker (prevent past dates)
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        dateInput.min = `${yyyy}-${mm}-${dd}`;
    }

    // Form submission handling 
    const consultationForm = document.getElementById('consultationForm');
    if (consultationForm) {
        consultationForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const fullName = document.getElementById('fullName').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const service = document.getElementById('service').value;
            const date = document.getElementById('date').value;

            // Prepare email parameters
            const templateParams = {
                from_name: fullName,
                from_email: email,
                phone: phone,
                service: service,
                date: date,
                to_email: 'baluassociates.net@gmail.com' // Admin's email
            };

            // Send email using EmailJS with your credentials
            emailjs.send('service_2uda0ap', 'template_keddqvl', templateParams)
                .then(function (response) {
                    console.log('SUCCESS!', response.status, response.text);
                    alert(`Thank you, ${fullName}! Your consultation request for ${service} on ${date} has been sent. We will contact you shortly at ${email} or ${phone}.`);
                    consultationForm.reset();
                }, function (error) {
                    console.log('FAILED...', error);
                    alert('Sorry, there was an error sending your request. Please try again later.');
                });
        });
    }

    // Mobile menu toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const mainNav = document.querySelector('.main-nav');

    if (mobileMenu && mainNav) {
        // Create overlay element
        const overlay = document.createElement('div');
        overlay.className = 'nav-overlay';
        document.body.appendChild(overlay);

        mobileMenu.addEventListener('click', function (e) {
            e.stopPropagation();
            mainNav.classList.toggle('open');
            mobileMenu.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });

        // Close menu when overlay is clicked
        overlay.addEventListener('click', function () {
            mainNav.classList.remove('open');
            mobileMenu.classList.remove('active');
            overlay.classList.remove('active');
            document.body.classList.remove('menu-open');
        });

        // Close menu when a nav link is clicked
        mainNav.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function () {
                mainNav.classList.remove('open');
                mobileMenu.classList.remove('active');
                overlay.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });
    }

    // GST Calculator Logic
    const amountInput = document.getElementById('amount');
    const gstRateSelect = document.getElementById('gst-rate');
    const calculateGstBtn = document.getElementById('calculate-gst');
    const resetGstBtn = document.getElementById('reset-gst');
    const gstAmountSpan = document.getElementById('gst-amount');
    const totalAmountSpan = document.getElementById('total-amount');

    if (calculateGstBtn) {
        calculateGstBtn.addEventListener('click', calculateGst);
    }

    if (resetGstBtn) {
        resetGstBtn.addEventListener('click', resetGst);
    }

    function calculateGst() {
        const amount = parseFloat(amountInput.value);
        const gstRate = parseFloat(gstRateSelect.value);

        if (isNaN(amount) || amount < 0) {
            alert("Please enter a valid amount.");
            return;
        }

        const gstAmount = amount * (gstRate / 100);
        const totalAmount = amount + gstAmount;

        gstAmountSpan.textContent = gstAmount.toFixed(2);
        totalAmountSpan.textContent = totalAmount.toFixed(2);
    }

    function resetGst() {
        amountInput.value = "0";
        gstRateSelect.value = "18"; // Default to 18%
        gstAmountSpan.textContent = "0.00";
        totalAmountSpan.textContent = "0.00";
    }

    // Review Form Submission
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        // Star rating functionality
        const stars = document.querySelectorAll('.star');
        const ratingInput = document.getElementById('reviewRating');

        stars.forEach(star => {
            star.addEventListener('click', function () {
                const rating = this.getAttribute('data-rating');
                ratingInput.value = rating;

                // Update star appearance
                stars.forEach(s => {
                    if (parseInt(s.getAttribute('data-rating')) <= parseInt(rating)) {
                        s.classList.add('active');
                    } else {
                        s.classList.remove('active');
                    }
                });
            });

            // Hover effect
            star.addEventListener('mouseover', function () {
                const rating = parseInt(this.getAttribute('data-rating'));
                stars.forEach(s => {
                    if (parseInt(s.getAttribute('data-rating')) <= rating) {
                        s.style.color = '#ffc107';
                    }
                });
            });

            star.addEventListener('mouseout', function () {
                stars.forEach(s => {
                    if (!s.classList.contains('active')) {
                        s.style.color = '#ddd';
                    }
                });
            });
        });

        // Form submission
        reviewForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('reviewerName').value;
            const email = document.getElementById('reviewerEmail').value;
            const rating = document.getElementById('reviewRating').value;
            const message = document.getElementById('reviewMessage').value;

            if (rating === '0') {
                alert('Please select a rating.');
                return;
            }

            // Prepare email parameters for review submission
            const templateParams = {
                from_name: name,
                from_email: email,
                rating: rating,
                message: message,
                to_email: 'baluassociates.net@gmail.com' // Admin's email
            };

            // Send email using EmailJS with your NEW credentials
            emailjs.send('service_04jaj2y', 'template_bwargqk', templateParams)
                .then(function (response) {
                    console.log('SUCCESS!', response.status, response.text);
                    alert(`Thank you, ${name}! Your review has been submitted successfully. We appreciate your feedback.`);
                    reviewForm.reset();

                    // Reset star ratings
                    stars.forEach(s => {
                        s.classList.remove('active');
                        s.style.color = '#ddd';
                    });
                }, function (error) {
                    console.log('FAILED...', error);
                    alert('Sorry, there was an error submitting your review. Please try again later.');
                });
        });
    }
});



// Add intersection observer for scroll animations 
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Add mouse movement effects 
document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    document.documentElement.style.setProperty('--mouse-x', x);
    document.documentElement.style.setProperty('--mouse-y', y);
});

// Add floating animation to hero quick links 
document.addEventListener('DOMContentLoaded', function () {
    const quickLinks = document.querySelectorAll('.hero-quick-links span');
    quickLinks.forEach((link, index) => {
        link.style.setProperty('--delay', index);
    });

    const statBoxes = document.querySelectorAll('.hero-stats .stat-box');
    statBoxes.forEach((box, index) => {
        box.style.setProperty('--delay', index);
    });
});


// Back to Top Button functionality
document.addEventListener('DOMContentLoaded', function () {
    const backToTop = document.getElementById('backToTop');

    if (backToTop) {
        // Show/hide back to top button based on scroll position
        window.addEventListener('scroll', function () {
            if (window.scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
    }
});

// Enhanced GST Calculator with inclusive/exclusive option
document.addEventListener('DOMContentLoaded', function () {
    const gstTypeSelect = document.getElementById('gst-type');
    const baseAmountSpan = document.getElementById('base-amount');

    if (gstTypeSelect && baseAmountSpan) {
        const calculateGstBtn = document.getElementById('calculate-gst');

        if (calculateGstBtn) {
            calculateGstBtn.removeEventListener('click', calculateGst);
            calculateGstBtn.addEventListener('click', calculateGstEnhanced);
        }
    }

    function calculateGstEnhanced() {
        const amountInput = document.getElementById('amount');
        const gstRateSelect = document.getElementById('gst-rate');
        const gstTypeSelect = document.getElementById('gst-type');
        const baseAmountSpan = document.getElementById('base-amount');
        const gstAmountSpan = document.getElementById('gst-amount');
        const totalAmountSpan = document.getElementById('total-amount');

        const amount = parseFloat(amountInput.value);
        const gstRate = parseFloat(gstRateSelect.value);
        const gstType = gstTypeSelect ? gstTypeSelect.value : 'exclusive';

        if (isNaN(amount) || amount < 0) {
            alert("Please enter a valid amount.");
            return;
        }

        let baseAmount, gstAmount, totalAmount;

        if (gstType === 'exclusive') {
            // Add GST to amount
            baseAmount = amount;
            gstAmount = amount * (gstRate / 100);
            totalAmount = amount + gstAmount;
        } else {
            // Remove GST from amount (inclusive)
            totalAmount = amount;
            baseAmount = amount / (1 + gstRate / 100);
            gstAmount = totalAmount - baseAmount;
        }

        if (baseAmountSpan) baseAmountSpan.textContent = baseAmount.toFixed(2);
        gstAmountSpan.textContent = gstAmount.toFixed(2);
        totalAmountSpan.textContent = totalAmount.toFixed(2);
    }
});

// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

// Active navigation link highlighting
document.addEventListener('DOMContentLoaded', function () {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function highlightNavLink() {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);
});

// Lazy loading for images
document.addEventListener('DOMContentLoaded', function () {
    const images = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
});

// Phone number formatting
document.addEventListener('DOMContentLoaded', function () {
    const phoneInput = document.getElementById('phone');

    if (phoneInput) {
        phoneInput.addEventListener('input', function (e) {
            // Remove non-numeric characters
            this.value = this.value.replace(/[^0-9]/g, '');

            // Limit to 10 digits
            if (this.value.length > 10) {
                this.value = this.value.slice(0, 10);
            }
        });
    }
});
