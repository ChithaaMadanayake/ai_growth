document.addEventListener('DOMContentLoaded', () => {

    // 0. Splash Screen Logic
    const splashScreen = document.getElementById('splash-screen');
    const loaderBar = document.querySelector('.loader-bar');

    // 0. Smoother Splash Screen
    let progress = 0;
    const updateLoader = () => {
        progress += (Math.random() * 2) + 0.5;
        if (progress > 100) progress = 100;
        loaderBar.style.width = `${progress}%`;

        if (progress < 100) {
            requestAnimationFrame(updateLoader);
        } else {
            setTimeout(() => {
                splashScreen.classList.add('hidden');
                document.body.classList.remove('no-scroll');
            }, 500);
        }
    };
    requestAnimationFrame(updateLoader);

    // 1. Custom Cursor & Hero Parallax (Optimized with requestAnimationFrame)
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');
    const parallaxImg = document.querySelector('.hero-parallax-img');

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let followerX = 0, followerY = 0;

    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const animate = () => {
            // Smooth cursor follow (lerping)
            cursorX += (mouseX - cursorX) * 0.15;
            cursorY += (mouseY - cursorY) * 0.15;
            cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;

            followerX += (mouseX - followerX) * 0.08;
            followerY += (mouseY - followerY) * 0.08;
            follower.style.transform = `translate3d(${followerX - 20}px, ${followerY - 20}px, 0)`;

            // Parallax with dampening
            if (parallaxImg) {
                const moveX = (mouseX - window.innerWidth / 2) * 0.005;
                const moveY = (mouseY - window.innerHeight / 2) * 0.005;
                parallaxImg.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) scale(1.05)`;
            }

            requestAnimationFrame(animate);
        };
        animate();

        // Hover Effect on Links - Efficient delegate
        const interactiveElements = document.querySelectorAll('a, button, .glass-card, .mini-card');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => follower.style.transform += ' scale(2)');
            el.addEventListener('mouseleave', () => follower.style.transform = follower.style.transform.replace(' scale(2)', ''));
        });
    }

    // 3. Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.05,
        rootMargin: "0px 0px -20px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // observer.unobserve(entry.target); 
            }
        });
    }, revealOptions);

    reveals.forEach(el => revealObserver.observe(el));

    // 4. Charts Initialization
    Chart.defaults.color = '#8b949e';
    Chart.defaults.font.family = "'Inter', sans-serif";

    // Market Chart
    const marketCtx = document.getElementById('marketChart');
    if (marketCtx) {
        new Chart(marketCtx, {
            type: 'bar',
            data: {
                labels: ['21', '22', '23', '24', '25', '26'],
                datasets: [{
                    label: 'USD Billions',
                    data: [95, 142, 208, 305, 450, 680],
                    backgroundColor: 'rgba(0, 243, 255, 0.5)',
                    borderColor: '#00f3ff',
                    borderWidth: 2,
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(255,255,255,0.03)' },
                        ticks: { stepSize: 100 }
                    },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    // Invest Chart
    const investCtx = document.getElementById('investChart');
    if (investCtx) {
        new Chart(investCtx, {
            type: 'line',
            data: {
                labels: ['18', '20', '22', '23', '24', '25'],
                datasets: [{
                    data: [15, 38, 92, 150, 240, 400],
                    borderColor: '#7000ff',
                    backgroundColor: 'rgba(112, 0, 255, 0.1)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                aspectRatio: 2,
                plugins: { legend: { display: false } },
                scales: {
                    y: { grid: { display: false }, ticks: { display: false } },
                    x: { grid: { display: false } }
                }
            }
        });
    }

    // 5. Navbar Interaction
    const nav = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            nav.classList.add('glass-active');
        } else {
            nav.classList.remove('glass-active');
        }
    });

    // 6. Mobile Menu
    const mobileBtn = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if (navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'rgba(1,4,9,0.98)';
                navLinks.style.padding = '40px 0';
            }
        });
    }

    // 7. Contact Form Logic
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('contact-email').value;
            const message = document.getElementById('contact-msg').value;
            const mailtoLink = `mailto:chithaa2003@gmail.com?subject=Contact from AI Website&body=From: ${email}%0D%0AMessage: ${message}`;
            window.location.href = mailtoLink;
            alert("Opening your email client to send the message! 🚀");
        });
    }

});
