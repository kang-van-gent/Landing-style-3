// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// =============================================
// NAVIGATION
// =============================================
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Smooth scroll for anchor links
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

// =============================================
// HERO ANIMATIONS
// =============================================
const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

heroTimeline
    .from('.hero-badge', {
        y: -30,
        opacity: 0,
        duration: 0.8
    })
    .from('.hero-title', {
        y: 60,
        opacity: 0,
        duration: 1
    }, '-=0.4')
    .from('.hero-text', {
        y: 40,
        opacity: 0,
        duration: 0.8
    }, '-=0.6')
    .from('.hero-buttons', {
        y: 30,
        opacity: 0,
        duration: 0.8
    }, '-=0.5')
    .from('.stat-item', {
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 0.6
    }, '-=0.3');

// Hero background pulse
gsap.to('.hero-bg', {
    scale: 1.1,
    opacity: 0.5,
    duration: 3,
    yoyo: true,
    repeat: -1,
    ease: 'sine.inOut'
});

// =============================================
// ABOUT SECTION ANIMATIONS
// =============================================
gsap.from('.about-image', {
    scrollTrigger: {
        trigger: '#about',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    x: -100,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
});

gsap.from('.about-content', {
    scrollTrigger: {
        trigger: '#about',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    x: 100,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
});

// =============================================
// SERVICES SECTION ANIMATIONS
// =============================================
const serviceCards = document.querySelectorAll('.service-card');

if (serviceCards.length > 0) {
    // Set initial hidden state
    serviceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px)';
    });

    // Animate on scroll
    ScrollTrigger.create({
        trigger: '#services',
        start: 'top 80%',
        once: true,
        onEnter: () => {
            serviceCards.forEach((card, index) => {
                gsap.to(card, {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: 'power2.out'
                });
            });
        }
    });
}

// =============================================
// PRICING SECTION ANIMATIONS
// =============================================
const pricingCards = document.querySelectorAll('.pricing-card');

if (pricingCards.length > 0) {
    // Set initial hidden state
    pricingCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px)';
    });

    // Animate on scroll
    ScrollTrigger.create({
        trigger: '#pricing',
        start: 'top 80%',
        once: true,
        onEnter: () => {
            pricingCards.forEach((card, index) => {
                gsap.to(card, {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    delay: index * 0.15,
                    ease: 'power2.out'
                });
            });
        }
    });
}

// =============================================
// CTA SECTION ANIMATIONS
// =============================================
const ctaTimeline = gsap.timeline({
    scrollTrigger: {
        trigger: '#cta',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    }
});

ctaTimeline
    .from('.cta-title', {
        y: 50,
        opacity: 0,
        duration: 0.8
    })
    .from('.cta-text', {
        y: 30,
        opacity: 0,
        duration: 0.6
    }, '-=0.4')
    .from('.cta-form', {
        y: 30,
        opacity: 0,
        duration: 0.6
    }, '-=0.3');

// =============================================
// FAQ SECTION
// =============================================
gsap.from('.faq-item', {
    scrollTrigger: {
        trigger: '#faq',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    y: 40,
    opacity: 0,
    stagger: 0.1,
    duration: 0.6,
    ease: 'power3.out'
});

// FAQ Accordion
document.querySelectorAll('.faq-trigger').forEach(trigger => {
    trigger.addEventListener('click', function () {
        const faqItem = this.parentElement;
        const content = faqItem.querySelector('.faq-content');
        const icon = this.querySelector('i');

        // Close all other FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            if (item !== faqItem) {
                item.classList.remove('active');
                item.querySelector('.faq-content').classList.add('hidden');
                item.querySelector('.faq-trigger i').classList.remove('rotate-45');
            }
        });

        // Toggle current FAQ item
        faqItem.classList.toggle('active');
        content.classList.toggle('hidden');
        icon.classList.toggle('rotate-45');

        // Animate content
        if (!content.classList.contains('hidden')) {
            gsap.from(content, {
                height: 0,
                opacity: 0,
                duration: 0.3,
                ease: 'power2.out'
            });
        }
    });
});

// =============================================
// COUNTER ANIMATION
// =============================================
const counters = document.querySelectorAll('.stat-item');

counters.forEach(counter => {
    const target = counter.querySelector('.font-display');
    const text = target.textContent;
    const number = parseInt(text);
    const suffix = text.replace(/[0-9]/g, '');

    ScrollTrigger.create({
        trigger: counter,
        start: 'top 90%',
        onEnter: () => {
            gsap.to({ value: 0 }, {
                value: number,
                duration: 2,
                ease: 'power2.out',
                onUpdate: function () {
                    target.textContent = Math.round(this.targets()[0].value) + suffix;
                }
            });
        },
        once: true
    });
});

// =============================================
// PARALLAX EFFECTS
// =============================================
gsap.to('.hero-bg', {
    scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1
    },
    y: 200,
    ease: 'none'
});

// =============================================
// MAGNETIC BUTTONS
// =============================================
document.querySelectorAll('a[href="#cta"], button[type="submit"]').forEach(btn => {
    btn.addEventListener('mousemove', function (e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(this, {
            x: x * 0.2,
            y: y * 0.2,
            duration: 0.3,
            ease: 'power2.out'
        });
    });

    btn.addEventListener('mouseleave', function () {
        gsap.to(this, {
            x: 0,
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// =============================================
// FORM HANDLING
// =============================================
const ctaForm = document.querySelector('.cta-form');

if (ctaForm) {
    ctaForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const email = this.querySelector('input[type="email"]').value;
        const button = this.querySelector('button');
        const originalText = button.textContent;

        // Animate button
        gsap.to(button, {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1
        });

        // Show success state
        button.textContent = 'Sending...';
        button.disabled = true;

        // Simulate API call
        setTimeout(() => {
            button.textContent = '✓ Welcome!';
            button.classList.add('bg-green-500');

            // Reset after delay
            setTimeout(() => {
                button.textContent = originalText;
                button.disabled = false;
                button.classList.remove('bg-green-500');
                this.reset();
            }, 2000);
        }, 1500);
    });
}

// =============================================
// REVEAL ON SCROLL
// =============================================
const revealElements = document.querySelectorAll('section > div > .text-center');

revealElements.forEach(el => {
    gsap.from(el, {
        scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    });
});

// =============================================
// FOOTER ANIMATION
// =============================================
gsap.from('footer > div > div', {
    scrollTrigger: {
        trigger: 'footer',
        start: 'top 90%',
        toggleActions: 'play none none reverse'
    },
    y: 40,
    opacity: 0,
    stagger: 0.1,
    duration: 0.6,
    ease: 'power3.out'
});

// =============================================
// PRELOADER (Optional Enhancement)
// =============================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

console.log('🏋️ FitForge - Ready to transform!');
