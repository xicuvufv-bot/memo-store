/* ============================================================
   MEMO STORE 🦅💙 — Main JS
   ============================================================ */

(function () {
    'use strict';

    /* ---------- Preloader ---------- */
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', function () {
        setTimeout(function () {
            preloader.classList.add('hidden');
            document.body.style.overflow = '';
        }, 650);
    });

    /* ---------- Navbar scroll ---------- */
    const navbar = document.getElementById('navbar');
    function onScrollNav() {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', onScrollNav, { passive: true });
    onScrollNav();

    /* ---------- Mobile menu ---------- */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('open');
        navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            hamburger.classList.remove('open');
            navLinks.classList.remove('open');
        });
    });

    /* ---------- Active nav link ---------- */
    const sections = document.querySelectorAll('section[id], div[id="home"]');
    const linkItems = navLinks.querySelectorAll('a');
    function setActive() {
        let current = 'home';
        sections.forEach(function (sec) {
            const top = window.scrollY + 130;
            const off = sec.offsetTop;
            const h = sec.offsetHeight;
            if (top >= off && top < off + h) {
                current = sec.id;
            }
        });
        linkItems.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + current);
        });
    }
    window.addEventListener('scroll', setActive, { passive: true });
    setActive();

    /* ---------- Scroll reveal ---------- */
    const revealEls = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) {
        io.observe(el);
    });

    /* ---------- Animated counters ---------- */
    const counters = document.querySelectorAll('.stat-num');
    const counterIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            counterIO.unobserve(el);
            const target = parseFloat(el.dataset.count || '0');
            const suffix = el.dataset.suffix || '';
            const dur = 1800;
            const start = performance.now();
            function tick(now) {
                const p = Math.min((now - start) / dur, 1);
                const eased = 1 - Math.pow(1 - p, 3);
                el.textContent = Math.round(target * eased) + suffix;
                if (p < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
        });
    }, { threshold: 0.4 });
    counters.forEach(function (c) {
        counterIO.observe(c);
    });

    /* ---------- Particles canvas ---------- */
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let W, H;

    function resizeCanvas() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const P_COUNT = Math.min(70, Math.floor(window.innerWidth / 18));
    function makeParticle() {
        return {
            x: Math.random() * W,
            y: Math.random() * H,
            r: Math.random() * 1.8 + 0.4,
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,
            a: Math.random() * 0.45 + 0.12,
            tw: Math.random() * Math.PI * 2
        };
    }
    particles = Array.from({ length: P_COUNT }, makeParticle);

    function drawParticles() {
        ctx.clearRect(0, 0, W, H);
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.tw += 0.02;
            if (p.x < -10) p.x = W + 10;
            if (p.x > W + 10) p.x = -10;
            if (p.y < -10) p.y = H + 10;
            if (p.y > H + 10) p.y = -10;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(147, 197, 253,' + (p.a * (0.6 + 0.4 * Math.sin(p.tw))) + ')';
            ctx.fill();
        }
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const a = particles[i], b = particles[j];
                const dx = a.x - b.x, dy = a.y - b.y;
                const d2 = dx * dx + dy * dy;
                if (d2 < 140 * 140) {
                    const o = (1 - Math.sqrt(d2) / 140) * 0.12;
                    ctx.strokeStyle = 'rgba(96, 165, 250,' + o + ')';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(drawParticles);
    }
    drawParticles();

    /* ---------- Cursor glow ---------- */
    const glow = document.getElementById('cursorGlow');
    let mouseX = -500, mouseY = -500, curX = -500, curY = -500;
    document.addEventListener('mousemove', function (e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    (function glowLoop() {
        curX += (mouseX - curX) * 0.08;
        curY += (mouseY - curY) * 0.08;
        glow.style.left = curX + 'px';
        glow.style.top = curY + 'px';
        requestAnimationFrame(glowLoop);
    })();

    /* ---------- FAQ accordion ---------- */
    document.querySelectorAll('.faq-item').forEach(function (item) {
        const q = item.querySelector('.faq-q');
        const a = item.querySelector('.faq-a');
        q.addEventListener('click', function () {
            const isOpen = item.classList.contains('open');
            document.querySelectorAll('.faq-item.open').forEach(function (other) {
                other.classList.remove('open');
                other.querySelector('.faq-a').style.maxHeight = null;
            });
            if (!isOpen) {
                item.classList.add('open');
                a.style.maxHeight = a.scrollHeight + 'px';
            }
        });
    });

    /* ---------- Back to top ---------- */
    const toTop = document.getElementById('toTop');
    window.addEventListener('scroll', function () {
        toTop.classList.toggle('show', window.scrollY > 500);
    }, { passive: true });
    toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ---------- Hero parallax tilt ---------- */
    const heroCard = document.querySelector('.hero-card');
    if (heroCard) {
        const heroVisual = document.querySelector('.hero-visual');
        heroVisual.addEventListener('mousemove', function (e) {
            const r = heroVisual.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            heroCard.style.transition = 'transform 0.08s ease';
            heroCard.style.transform = 'rotateY(' + (x * 10) + 'deg) rotateX(' + (-y * 10) + 'deg)';
        });
        heroVisual.addEventListener('mouseleave', function () {
            heroCard.style.transition = 'transform 0.6s ease';
            heroCard.style.transform = 'rotateY(0) rotateX(0)';
        });
    }
})();
