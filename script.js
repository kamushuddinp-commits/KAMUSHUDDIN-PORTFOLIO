
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // CURRENT YEAR
    // =====================================

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // =====================================
    // INTRO ANIMATION
    // =====================================

    const intro = document.getElementById("introSequence");

    function startPortfolio() {
        startTypingEffect();
        revealElements();
    }

    if (intro) {
        document.body.style.overflow = "hidden";

        setTimeout(() => {
            intro.classList.add("is-hidden");

            setTimeout(() => {
                intro.style.display = "none";
                document.body.style.overflow = "";
                startPortfolio();
            }, 1200);

        }, 4500);
    } else {
        startPortfolio();
    }


    // =====================================
    // TYPING ANIMATION
    // =====================================

    function startTypingEffect() {
        const typedText = document.getElementById("typedText");

        if (!typedText) return;

        const words = [
            "AI & Machine Learning Student",
            "Creative Developer",
            "Technology Enthusiast",
            "Future Innovator"
        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function type() {
            const word = words[wordIndex];

            typedText.textContent = word.substring(
                0,
                deleting ? charIndex - 1 : charIndex + 1
            );

            charIndex += deleting ? -1 : 1;

            if (!deleting && charIndex === word.length) {
                deleting = true;
                setTimeout(type, 1500);
                return;
            }

            if (deleting && charIndex === 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
            }

            setTimeout(type, deleting ? 45 : 85);
        }

        type();
    }


    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const nav = document.getElementById("nav");

    if (menuToggle && nav) {

        menuToggle.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("open");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        nav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {

                nav.classList.remove("open");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );
            });
        });

        document.addEventListener("click", event => {
            if (
                !nav.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                nav.classList.remove("open");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );
            }
        });
    }


    // =====================================
    // SCROLL REVEAL
    // =====================================

    function revealElements() {

        const elements = document.querySelectorAll(".reveal");

        if (!("IntersectionObserver" in window)) {
            elements.forEach(element => {
                element.classList.add("visible");
            });

            return;
        }

        const revealObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");

                        revealObserver.unobserve(entry.target);
                    }

                });
            },
            {
                threshold: 0.12
            }
        );

        elements.forEach(element => {
            revealObserver.observe(element);
        });
    }


    // =====================================
    // ACTIVE NAVIGATION
    // =====================================

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav a");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const activeId = entry.target.id;

                        navLinks.forEach(link => {

                            const active =
                                link.getAttribute("href") === `#${activeId}`;

                            link.classList.toggle("active", active);

                        });
                    }

                });

            },
            {
                rootMargin: "-35% 0px -55% 0px"
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }


    // =====================================
    // SMOOTH SCROLL
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const id = link.getAttribute("href");

            if (id === "#") return;

            const target = document.querySelector(id);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }
        });

    });


    // =====================================
    // PARTICLE BACKGROUND
    // =====================================

    const canvas = document.getElementById("particles");

    if (canvas) {

        const ctx = canvas.getContext("2d");

        if (ctx) {

            let particles = [];
            let animationFrame;

            function resizeCanvas() {

                const ratio = Math.min(
                    window.devicePixelRatio || 1,
                    2
                );

                canvas.width = window.innerWidth * ratio;
                canvas.height = window.innerHeight * ratio;

                canvas.style.width = window.innerWidth + "px";
                canvas.style.height = window.innerHeight + "px";

                ctx.setTransform(
                    ratio,
                    0,
                    0,
                    ratio,
                    0,
                    0
                );

                createParticles();
            }

            function createParticles() {

                particles = [];

                const count = Math.min(
                    70,
                    Math.floor(window.innerWidth / 18)
                );

                for (let i = 0; i < count; i++) {

                    particles.push({
                        x: Math.random() * window.innerWidth,
                        y: Math.random() * window.innerHeight,
                        radius: Math.random() * 1.8 + 0.5,
                        speedX: (Math.random() - 0.5) * 0.5,
                        speedY: (Math.random() - 0.5) * 0.5,
                        opacity: Math.random() * 0.5 + 0.15
                    });

                }
            }

            function animateParticles() {

                ctx.clearRect(
                    0,
                    0,
                    window.innerWidth,
                    window.innerHeight
                );

                particles.forEach(particle => {

                    particle.x += particle.speedX;
                    particle.y += particle.speedY;

                    if (
                        particle.x < 0 ||
                        particle.x > window.innerWidth
                    ) {
                        particle.speedX *= -1;
                    }

                    if (
                        particle.y < 0 ||
                        particle.y > window.innerHeight
                    ) {
                        particle.speedY *= -1;
                    }

                    ctx.beginPath();

                    ctx.arc(
                        particle.x,
                        particle.y,
                        particle.radius,
                        0,
                        Math.PI * 2
                    );

                    ctx.fillStyle =
                        `rgba(160, 130, 255, ${particle.opacity})`;

                    ctx.fill();

                });

                animationFrame = requestAnimationFrame(
                    animateParticles
                );
            }

            resizeCanvas();
            animateParticles();

            window.addEventListener("resize", resizeCanvas);

            document.addEventListener("visibilitychange", () => {

                if (document.hidden) {
                    cancelAnimationFrame(animationFrame);
                } else {
                    animateParticles();
                }

            });
        }
    }


    // =====================================
    // FLOATING EMAIL BUTTON
    // =====================================

    const chatFloat = document.getElementById("chatFloat");

    if (chatFloat) {

        chatFloat.addEventListener("click", () => {

            window.location.href =
                "mailto:kamushuddinp@gmail.com";

        });
    }


    // =====================================
    // SCROLL PROGRESS BAR
    // =====================================

    const scrollProgress =
        document.getElementById("scrollProgress");

    function updateScrollProgress() {

        if (!scrollProgress) return;

        const scrollable =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = scrollable > 0
            ? (window.scrollY / scrollable) * 100
            : 0;

        scrollProgress.style.width = `${progress}%`;
    }


    // =====================================
    // BACK TO TOP
    // =====================================

    const backToTop = document.getElementById("backToTop");

    function updateBackToTop() {

        if (!backToTop) return;

        backToTop.classList.toggle(
            "show",
            window.scrollY > 400
        );
    }

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });
    }


    // =====================================
    // CURSOR GLOW
    // =====================================

    const cursorGlow = document.getElementById("cursorGlow");

    if (
        cursorGlow &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {

        window.addEventListener("mousemove", event => {

            cursorGlow.style.left = `${event.clientX}px`;
            cursorGlow.style.top = `${event.clientY}px`;

        });
    }


    // =====================================
    // SECTION HEADING ANIMATION
    // =====================================

    const sectionHeadings =
        document.querySelectorAll(".section-heading");

    if ("IntersectionObserver" in window) {

        const headingObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        headingObserver.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        sectionHeadings.forEach(heading => {
            headingObserver.observe(heading);
        });

    } else {

        sectionHeadings.forEach(heading => {
            heading.classList.add("visible");
        });
    }


    // =====================================
    // COMBINED SCROLL EVENTS
    // =====================================

    function handleScroll() {

        updateScrollProgress();
        updateBackToTop();

    }

    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    handleScroll();

});
