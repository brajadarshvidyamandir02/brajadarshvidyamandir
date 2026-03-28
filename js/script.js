document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Sticky Header Scroll Effect
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.style.padding = '10px 0';
        } else {
            nav.style.padding = '0';
        }
    });

    // Admission Form PDF Download Logic
    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', async () => {
            const btnText = document.getElementById('btnText');
            const originalText = btnText.innerText;
            const formElement = document.getElementById('formPreview');

            try {
                // Show loading state
                downloadBtn.disabled = true;
                btnText.innerText = "Generating PDF...";
                downloadBtn.style.opacity = "0.7";

                // High-fidelity rendering with html2canvas
                // scale: 3 ensures sharp, printable text and images
                const canvas = await html2canvas(formElement, {
                    scale: 3,
                    useCORS: true,
                    logging: false,
                    backgroundColor: "#ffffff"
                });

                const imgData = canvas.toDataURL('image/png');

                // Initialize jsPDF (A4 size, portrait)
                const { jsPDF } = window.jspdf;
                const pdf = new jsPDF({
                    orientation: 'portrait',
                    unit: 'mm',
                    format: 'a4'
                });

                const imgProps = pdf.getImageProperties(imgData);
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

                pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
                pdf.save('Admission_Form.pdf');

            } catch (error) {
                console.error("PDF Generation Error:", error);
                alert("Sorry, there was an error generating the PDF. Please try again.");
            } finally {
                // Restore button state
                downloadBtn.disabled = false;
                btnText.innerText = originalText;
                downloadBtn.style.opacity = "1";
            }
        });
    }

    // Contact Form Submission (Legacy/Existing)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function () {
            const timeField = document.getElementById('submissionTime');
            if (timeField) {
                const now = new Date();
                const options = {
                    timeZone: 'Asia/Kolkata',
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: true
                };
                const formatter = new Intl.DateTimeFormat('en-GB', options);
                const parts = formatter.formatToParts(now);
                let day, month, year, hour, minute, dayPeriod;
                parts.forEach(part => {
                    if (part.type === 'day') day = part.value;
                    if (part.type === 'month') month = part.value;
                    if (part.type === 'year') year = part.value;
                    if (part.type === 'hour') hour = part.value;
                    if (part.type === 'minute') minute = part.value;
                    if (part.type === 'dayPeriod') dayPeriod = part.value.toUpperCase();
                });
                const formattedTime = `${day}-${month}-${year} ${hour}:${minute} ${dayPeriod} (IST)`;
                timeField.value = formattedTime;
            }
        });
    }

    // Scroll Reveal Animation (Observe both Event Cards and the About Collage)
    const revealElements = document.querySelectorAll('.event-card, .reveal-zoom');

    if (revealElements.length > 0) {
        const revealOnScroll = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                    observer.unobserve(entry.target); // Only animate once
                }
            });
        }, {
            threshold: 0.15, // Trigger when 15% of the card is visible
            rootMargin: '0px 0px -50px 0px' // Slight offset from bottom
        });

        revealElements.forEach(el => {
            revealOnScroll.observe(el);
        });
    }

});

// Lightbox Functionality
function openLightbox(src) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    if (lightbox && lightboxImg) {
        lightboxImg.src = src;
        lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
    }
}
