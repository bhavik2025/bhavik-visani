function openCertModal(card) {
    const img = card.querySelector('img');
    const title = card.querySelector('p').textContent;
    document.getElementById('certModalImg').src = img.src;
    document.getElementById('certModalTitle').textContent = title;
    document.getElementById('certModal').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeCertModal() {
    document.getElementById('certModal').classList.remove('open');
    document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {

    /* ==============================
       Theme Toggle Logic
       ============================== */
    const themeToggleBtn = document.getElementById('themeToggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.classList.replace('ph-moon', 'ph-sun');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            themeIcon.classList.replace('ph-sun', 'ph-moon');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.replace('ph-moon', 'ph-sun');
        }
    });

    /* ==============================
       Mobile Menu Logic
       ============================== */
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = mobileMenuBtn.querySelector('i');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
        menuIcon.classList.toggle('ph-list');
        menuIcon.classList.toggle('ph-x');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            menuIcon.classList.replace('ph-x', 'ph-list');
        });
    });

    /* ==============================
       Scroll Animations
       ============================== */
    const revealElements = document.querySelectorAll('.section-reveal');
    const revealOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -50px 0px" });

    revealElements.forEach(el => revealOnScroll.observe(el));

    /* ==============================
       Active Nav Link
       ============================== */
    const sections = document.querySelectorAll('section');
    const navLinksList = document.querySelectorAll('.nav-links a, .mobile-nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            if (pageYOffset >= section.offsetTop - 150) {
                current = section.getAttribute('id');
            }
        });
        navLinksList.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current) && current !== '') {
                link.classList.add('active');
            }
        });
    });

    /* ==============================
       Typing Animation
       ============================== */
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        const phrases = [
            'Turning ideas into functional applications.',
            'Building real-world projects with Python & AI.',
            'Full-stack developer from Ahmedabad, India.',
            'MCA student. Builder. Problem Solver.'
        ];

        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        // Create cursor element
        const cursor = document.createElement('span');
        cursor.classList.add('typing-cursor');
        heroSubtitle.textContent = '';
        heroSubtitle.appendChild(cursor);

        function type() {
            const currentPhrase = phrases[phraseIndex];

            if (isDeleting) {
                charIndex--;
            } else {
                charIndex++;
            }

            heroSubtitle.textContent = currentPhrase.substring(0, charIndex);
            heroSubtitle.appendChild(cursor);

            let typeSpeed = isDeleting ? 40 : 70;

            if (!isDeleting && charIndex === currentPhrase.length) {
                typeSpeed = 1800;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeSpeed = 400;
            }

            setTimeout(type, typeSpeed);
        }

        setTimeout(type, 800);
    }

    /* ==============================
       Animated Stat Counters
       ============================== */
    function animateCounter(el, target, suffix = '', duration = 1500) {
        let start = 0;
        const isDecimal = target % 1 !== 0;
        const step = target / (duration / 16);

        const timer = setInterval(() => {
            start += step;
            if (start >= target) {
                start = target;
                clearInterval(timer);
            }
            el.textContent = (isDecimal ? start.toFixed(1) : Math.floor(start)) + suffix;
        }, 16);
    }

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    const text = stat.textContent.trim();
                    const suffix = text.replace(/[\d.]/g, '');
                    const value = parseFloat(text.replace(/[^0-9.]/g, ''));
                    stat.textContent = '0' + suffix;
                    animateCounter(stat, value, suffix);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.about-stats');
    if (statsSection) statsObserver.observe(statsSection);

    /* ==============================
       Particle Canvas Background
       ============================== */
    const heroSection = document.querySelector('.hero');
    const canvas = document.createElement('canvas');
    canvas.id = 'particles-canvas';
    heroSection.prepend(canvas);

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animFrame;

    function resizeCanvas() {
        canvas.width = heroSection.offsetWidth;
        canvas.height = heroSection.offsetHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });

    const colors = ['#3b82f6', '#8b5cf6', '#06b6d4', '#ec4899', '#10b981'];

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2.5 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.6;
            this.speedY = (Math.random() - 0.5) * 0.6;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.opacity = Math.random() * 0.5 + 0.1;
            this.life = 0;
            this.maxLife = Math.random() * 200 + 100;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.life++;
            if (this.life >= this.maxLife || this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                this.reset();
            }
        }
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity * (1 - this.life / this.maxLife);
            ctx.fillStyle = this.color;
            ctx.shadowColor = this.color;
            ctx.shadowBlur = 6;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    function initParticles() {
        particles = [];
        const count = Math.floor((canvas.width * canvas.height) / 12000);
        for (let i = 0; i < Math.min(count, 80); i++) {
            particles.push(new Particle());
        }
    }

    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 100) {
                    ctx.save();
                    ctx.globalAlpha = 0.08 * (1 - dist / 100);
                    ctx.strokeStyle = particles[i].color;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                    ctx.restore();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        connectParticles();
        animFrame = requestAnimationFrame(animate);
    }

    initParticles();
    animate();

    /* ==============================
       Skill Tags Stagger Animation
       ============================== */
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const tags = entry.target.querySelectorAll('.tag');
                tags.forEach((tag, i) => {
                    tag.style.opacity = '0';
                    tag.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        tag.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
                        tag.style.opacity = '1';
                        tag.style.transform = 'scale(1)';
                    }, i * 60);
                });
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.skill-category').forEach(cat => skillObserver.observe(cat));

    /* ==============================
       EmailJS Contact Form
       ============================== */
    // ── REPLACE THESE 3 VALUES after setting up EmailJS ──────────────────────
    const EMAILJS_PUBLIC_KEY  = 'W5UACajMb9c0NmUiC';
    const EMAILJS_SERVICE_ID  = 'service_re8mklj';
    const EMAILJS_TEMPLATE_ID = 'template_8ujyuq5';
    // ─────────────────────────────────────────────────────────────────────────

    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalHTML = btn.innerHTML;

            btn.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Sending...';
            btn.disabled = true;

            const templateParams = {
                from_name:  document.getElementById('name').value,
                from_email: document.getElementById('email').value,
                subject:    document.getElementById('subject').value,
                message:    document.getElementById('message').value,
            };

            emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
                .then(() => {
                    btn.innerHTML = '<i class="ph ph-check-circle"></i> Message Sent!';
                    btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                    contactForm.reset();
                    setTimeout(() => {
                        btn.innerHTML = originalHTML;
                        btn.disabled = false;
                        btn.style.background = '';
                    }, 3000);
                })
                .catch((err) => {
                    console.error('EmailJS error:', err);
                    btn.innerHTML = '<i class="ph ph-warning-circle"></i> Failed — try again';
                    btn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
                    btn.disabled = false;
                    setTimeout(() => {
                        btn.innerHTML = originalHTML;
                        btn.style.background = '';
                    }, 3000);
                });
        });
    }

    /* ==============================
       Certificate Lightbox
       ============================== */
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeCertModal();
    });

    /* ==============================
       Certificate Strip — Overlay + Marquee + Arrows + Drag
       ============================== */
    const strip   = document.getElementById('certStrip');
    const prevBtn = document.getElementById('certPrev');
    const nextBtn = document.getElementById('certNext');

    if (strip) {
        // Clone track for seamless loop
        const track = strip.querySelector('.cert-track');
        const clone = track.cloneNode(true);
        clone.querySelectorAll('.cert-preview-card').forEach(c => c.removeAttribute('onclick'));
        clone.setAttribute('aria-hidden', 'true');
        strip.appendChild(clone);

        const CARD_WIDTH = 200 + 16;

        // Arrow buttons — pause marquee, scroll manually, resume after 2.5s
        nextBtn && nextBtn.addEventListener('click', () => {
            strip.classList.add('dragging');
            strip.scrollLeft += CARD_WIDTH;
            clearTimeout(strip._resumeTimer);
            strip._resumeTimer = setTimeout(() => strip.classList.remove('dragging'), 2500);
        });

        prevBtn && prevBtn.addEventListener('click', () => {
            strip.classList.add('dragging');
            strip.scrollLeft -= CARD_WIDTH;
            clearTimeout(strip._resumeTimer);
            strip._resumeTimer = setTimeout(() => strip.classList.remove('dragging'), 2500);
        });

        // Drag to scroll
        let isDown = false, startX, scrollLeft;
        strip.addEventListener('mousedown', (e) => {
            isDown = true;
            strip.classList.add('dragging');
            startX = e.pageX - strip.offsetLeft;
            scrollLeft = strip.scrollLeft;
        });
        strip.addEventListener('mouseleave', () => { isDown = false; strip.classList.remove('dragging'); });
        strip.addEventListener('mouseup',    () => { isDown = false; strip.classList.remove('dragging'); });
        strip.addEventListener('mousemove',  (e) => {
            if (!isDown) return;
            e.preventDefault();
            strip.scrollLeft = scrollLeft - (e.pageX - strip.offsetLeft - startX);
        });
    }

    /* ==============================
       Mouse Parallax on Hero Image
       ============================== */
    const heroImage = document.querySelector('.image-placeholder');
    document.addEventListener('mousemove', (e) => {
        if (!heroImage) return;
        const xAxis = (window.innerWidth / 2 - e.pageX) / 40;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 40;
        heroImage.style.transform = `translateY(${Math.sin(Date.now() / 1000) * 10 - yAxis}px) rotateY(${xAxis * 0.5}deg)`;
    });

});
