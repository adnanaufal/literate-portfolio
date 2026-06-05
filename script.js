document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. Typing Animation
    // ==========================================
    const typedTextSpan = document.getElementById("typed-text");
    const textArray = ["an AI Engineer.", "a Full Stack Developer.", "intelligent systems.", "secure APIs."];
    const typingSpeed = 100;
    const erasingSpeed = 60;
    const newTextDelay = 2000; // Delay between current and next text
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingSpeed + 500);
        }
    }

    // Start the typing animation
    if (typedTextSpan) {
        setTimeout(type, 1000);
    }

    // ==========================================
    // 2. Responsive Mobile Menu
    // ==========================================
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const navLinksItems = document.querySelectorAll(".nav-links a");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            // Toggle hamburger icon between bars and times (close)
            const icon = menuToggle.querySelector("i");
            if (navLinks.classList.contains("active")) {
                icon.className = "fa-solid fa-xmark";
            } else {
                icon.className = "fa-solid fa-bars";
            }
        });

        // Close menu when clicking link
        navLinksItems.forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuToggle.querySelector("i").className = "fa-solid fa-bars";
            });
        });
    }

    // ==========================================
    // 3. Navbar scroll effect
    // ==========================================
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // ==========================================
    // 4. Scroll Reveal & Stats Counter
    // ==========================================
    const reveals = document.querySelectorAll(".reveal");
    const stats = document.querySelectorAll(".stat-num");
    let statsAnimated = false;

    // Helper function to animate number counters
    function animateCounters() {
        if (statsAnimated) return;
        statsAnimated = true;
        
        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute("data-val"));
            const duration = 1500; // ms
            const stepTime = Math.abs(Math.floor(duration / target));
            let current = 0;
            
            const timer = setInterval(() => {
                current += 1;
                stat.textContent = current + "+";
                if (current >= target) {
                    stat.textContent = target + "+";
                    clearInterval(timer);
                }
            }, stepTime);
        });
    }

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                
                // If it is the about section, trigger statistics count-up
                if (entry.target.id === "about") {
                    animateCounters();
                }
                
                // Once element is shown, we don't need to observe it anymore
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    reveals.forEach(reveal => revealObserver.observe(reveal));

    // ==========================================
    // 5. Active Link Highlight on Scroll
    // ==========================================
    const sections = document.querySelectorAll("section");
    
    window.addEventListener("scroll", () => {
        let currentSection = "";
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinksItems.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSection}`) {
                link.classList.add("active");
            }
        });
    });

    // ==========================================
    // 6. Interactive Card Parallax Hover
    // ==========================================
    const cards = document.querySelectorAll(".glass-panel");
    cards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x coordinate within element
            const y = e.clientY - rect.top;  // y coordinate within element
            
            // Calculate rotational values based on cursor offset
            const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -4; // max -4deg
            const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 4;   // max 4deg
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
        });
    });

    // ==========================================
    // 7. Contact Form Handling
    // ==========================================
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            // Show sending status
            formStatus.className = "form-status";
            formStatus.textContent = "Sending message...";
            formStatus.style.opacity = "1";
            
            // Simulate API request delay
            setTimeout(() => {
                const name = document.getElementById("name").value;
                formStatus.className = "form-status success";
                formStatus.textContent = `Thank you, ${name}! Your message has been sent successfully.`;
                
                // Clear the form fields
                contactForm.reset();
                
                // Fade out message after 5 seconds
                setTimeout(() => {
                    formStatus.style.opacity = "0";
                }, 5000);
            }, 1500);
        });
    }
});
