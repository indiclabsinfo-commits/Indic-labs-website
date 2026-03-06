// js/main.js
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lenis (Smooth Scroll)
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Integrate Lenis with GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Update ScrollTrigger on Lenis scroll
    lenis.on('scroll', ScrollTrigger.update);

    // 1b. Hide nav on scroll down, show on scroll up
    const nav = document.querySelector('.nav');
    let lastScrollY = 0;

    lenis.on('scroll', ({ scroll }) => {
        const currentScrollY = scroll;
        if (currentScrollY > lastScrollY && currentScrollY > 80) {
            nav.classList.add('nav--hidden');
        } else {
            nav.classList.remove('nav--hidden');
        }
        lastScrollY = currentScrollY;
    });

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // 2. Custom Cursor
    const cursor = document.querySelector('.cursor');
    const linksAndButtons = document.querySelectorAll('a, button, .btn');

    if (window.innerWidth > 768 && cursor) {
        document.addEventListener('mousemove', (e) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.15,
                ease: "power2.out"
            });
        });

        linksAndButtons.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('active'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
        });
    }

    // 3. Hero Initial Animation
    const heroTl = gsap.timeline({
        onComplete: () => gsap.set('.nav', { clearProps: 'transform,opacity' })
    });

    // Prevent flash of unstyled content
    document.body.classList.remove('loading');

    heroTl.from('.hero-title .line', {
        y: 150,
        opacity: 0,
        rotationZ: 3,
        duration: 1.2,
        stagger: 0.1,
        ease: "power4.out",
        delay: 0.2
    })
        .from('.hero-subtitle .line', {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power3.out"
        }, "-=0.8")
        .from('.hero-buttons .line', {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        }, "-=0.6")
        .from('.nav', {
            y: -20,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        }, "-=1")
        .from('.glow-orb', {
            scale: 0.8,
            opacity: 0,
            duration: 2,
            ease: "power2.out"
        }, "-=1.5");

    // 4. Scroll Animations for Services
    gsap.utils.toArray('.service-item').forEach((item) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 85%",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    });

    // 5. Scroll Animations for HMS
    gsap.from('.hms-text', {
        scrollTrigger: {
            trigger: ".hms-container",
            start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    gsap.from('.glass-orb', {
        scrollTrigger: {
            trigger: ".hms-visual",
            start: "top 85%",
        },
        scale: 0.5,
        opacity: 0,
        duration: 1.5,
        ease: "expo.out"
    });

    // Parallax effect on glowing orb in Hero
    gsap.to('.glow-orb', {
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        },
        y: 300,
        opacity: 0.1
    });
});
