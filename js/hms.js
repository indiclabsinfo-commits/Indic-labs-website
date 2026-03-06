// js/hms.js
document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scroll (Lenis)
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
    });

    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);

    gsap.registerPlugin(ScrollTrigger);
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    // 2. Nav hide on scroll
    const nav = document.querySelector('.nav');
    let lastScrollY = 0;
    lenis.on('scroll', ({ scroll }) => {
        if (scroll > lastScrollY && scroll > 80) {
            nav.classList.add('nav--hidden');
        } else {
            nav.classList.remove('nav--hidden');
        }
        lastScrollY = scroll;
    });

    // 3. Custom Cursor
    const cursor = document.querySelector('.cursor');
    if (window.innerWidth > 768 && cursor) {
        document.addEventListener('mousemove', (e) => {
            gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.15, ease: 'power2.out' });
        });
        document.querySelectorAll('a, button, .btn').forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('active'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
        });
    }

    // 4. Hero entry animation
    document.body.classList.remove('loading');

    const heroTl = gsap.timeline({
        onComplete: () => gsap.set('.nav', { clearProps: 'transform,opacity' })
    });

    heroTl
        .from('.hms-label .line', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.1 })
        .from('.hms-hero-title .line', { y: 100, opacity: 0, rotationZ: 2, duration: 1.2, stagger: 0.08, ease: 'power4.out' }, '-=0.5')
        .from('.hms-hero-sub .line', { y: 40, opacity: 0, duration: 1, ease: 'power3.out' }, '-=0.7')
        .from('.hms-hero-actions .line', { y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, '-=0.6')
        .from('.hms-card--main', { y: 40, opacity: 0, duration: 1.2, ease: 'expo.out' }, '-=1')
        .from('.hms-card--float', { y: 20, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }, '-=0.6')
        .from('.nav', { y: -20, opacity: 0, duration: 1, ease: 'power3.out' }, '-=2');

    // 5. Counting numbers in hero card
    document.querySelectorAll('.hms-stat-num').forEach(el => {
        const target = parseInt(el.dataset.target);
        gsap.to({ val: 0 }, {
            val: target,
            duration: 2,
            ease: 'power2.out',
            delay: 1.2,
            onUpdate: function () {
                el.textContent = Math.round(this.targets()[0].val);
            }
        });
    });

    // 6. Scroll reveals
    gsap.utils.toArray('.feature-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: { trigger: card, start: 'top 88%' },
            y: 40, opacity: 0,
            duration: 0.9,
            delay: (i % 3) * 0.1,
            ease: 'power3.out'
        });
    });

    gsap.utils.toArray('.hms-step').forEach((step) => {
        gsap.from(step, {
            scrollTrigger: { trigger: step, start: 'top 85%' },
            y: 40, opacity: 0, duration: 1, ease: 'power3.out'
        });
    });

    gsap.from('.hms-cta-inner', {
        scrollTrigger: { trigger: '.hms-cta', start: 'top 80%' },
        y: 50, opacity: 0, duration: 1.2, ease: 'expo.out'
    });

    gsap.utils.toArray('.stat-block').forEach((block, i) => {
        gsap.from(block, {
            scrollTrigger: { trigger: '.hms-stats-banner', start: 'top 80%' },
            y: 30, opacity: 0, duration: 0.8, delay: i * 0.1, ease: 'power3.out'
        });
    });
});
