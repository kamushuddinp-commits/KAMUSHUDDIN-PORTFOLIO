
document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // CONFIGURATION
    // =========================================

    const EMAIL = "kamushuddinp@gmail.com";
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // =========================================
    // CURRENT YEAR
    // =========================================

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // =========================================
    // INTRO ANIMATION
    // =========================================

    const intro = document.getElementById("introSequence");

    function startPortfolio() {
        startTypingEffect();
        revealElements();
    }

    if (intro && !prefersReducedMotion) {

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

        if (intro) {
            intro.style.display = "none";
        }

        startPortfolio();
    }


    // =========================================
    // TYPING ANIMATION
    // =========================================

    function startTypingEffect() {

        const typedText = document.getElementById("typedText");

        if (!typedText) return;

        const words = [
            "AI & Machine Learning Student",
            "Creative Developer",
            "Technology Enthusiast",
            "Future Innovator"
        ];

        if (prefersReducedMotion) {
            typedText.textContent = words[0];
            return;
        }

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function type() {

            const word = words[wordIndex];

            if (deleting) {
                charIndex--;
            } else {
                charIndex++;
            }

            typedText.textContent = word.substring(0, charIndex);

            let delay = deleting ? 40 : 85;

            if (!deleting && charIndex === word.length) {

                deleting = true;
                delay = 1500;

            } else if (deleting && charIndex === 0) {

                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;

                delay = 400;
            }

            setTimeout(type, delay);
        }

        type();
    }


    // =========================================
    // MOBILE NAVIGATION
    // =========================================

    const menuToggle = document.getElementById("menuToggle");
    const nav = document.getElementById("nav");

    function closeMenu() {

        if (!menuToggle || !nav) return;

        nav.classList.remove("open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
    }

    if (menuToggle && nav) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", () => {

            const isOpen = nav.classList.toggle("open");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        nav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });

        document.addEventListener("click", event => {

            if (
                !nav.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }
        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 768) {
                closeMenu();
            }
        });
    }


    // =========================================
    // SCROLL REVEAL
    // =========================================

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


    // =========================================
    // ACTIVE NAVIGATION
    // =========================================

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav a");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    const activeId = entry.target.id;

                    navLinks.forEach(link => {

                        const active =
                            link.getAttribute("href") === `#${activeId}`;

                        link.classList.toggle("active", active);

                        if (active) {
                            link.setAttribute("aria-current", "location");
                        } else {
                            link.removeAttribute("aria-current");
                        }
                    });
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


    // =========================================
    // SMOOTH SCROLL
    // =========================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const id = link.getAttribute("href");

            if (!id || id === "#") return;

            const target = document.getElementById(id.slice(1));

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start"
            });
        });
    });


    // =========================================
    // PARTICLE BACKGROUND
    // =========================================

    const canvas = document.getElementById("particles");

    if (canvas && !prefersReducedMotion) {

        const ctx = canvas.getContext("2d");

        if (ctx) {

            let particles = [];
            let animationFrame = null;
            let isAnimating = false;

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

            function resizeCanvas() {

                const ratio = Math.min(
                    window.devicePixelRatio || 1,
                    2
                );

                canvas.width = window.innerWidth * ratio;
                canvas.height = window.innerHeight * ratio;

                canvas.style.width = `${window.innerWidth}px`;
                canvas.style.height = `${window.innerHeight}px`;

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

            function animateParticles() {

                if (!isAnimating || document.hidden) return;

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

            function startParticles() {

                if (isAnimating || document.hidden) return;

                isAnimating = true;

                animateParticles();
            }

            function stopParticles() {

                isAnimating = false;

                if (animationFrame !== null) {

                    cancelAnimationFrame(animationFrame);

                    animationFrame = null;
                }
            }

            resizeCanvas();
            startParticles();

            let resizeTimeout;

            window.addEventListener("resize", () => {

                clearTimeout(resizeTimeout);

                resizeTimeout = setTimeout(() => {
                    resizeCanvas();
                }, 150);

            });

            document.addEventListener("visibilitychange", () => {

                if (document.hidden) {
                    stopParticles();
                } else {
                    startParticles();
                }
            });
        }
    }


    // =========================================
    // FLOATING EMAIL BUTTON
    // =========================================

    const chatFloat = document.getElementById("chatFloat");

    if (chatFloat) {

        chatFloat.addEventListener("click", () => {

            window.location.href = `mailto:${EMAIL}`;

        });
    }


    // =========================================
    // SCROLL PROGRESS BAR
    // =========================================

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


    // =========================================
    // BACK TO TOP
    // =========================================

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
                behavior: prefersReducedMotion ? "auto" : "smooth"
            });

        });
    }


    // =========================================
    // CURSOR GLOW
    // =========================================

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


    // =========================================
    // SECTION HEADING ANIMATION
    // =========================================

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


    // =========================================
    // OPTIMISED SCROLL EVENTS
    // =========================================

    let scrollTicking = false;

    function handleScroll() {

        if (scrollTicking) return;

        scrollTicking = true;

        requestAnimationFrame(() => {

            updateScrollProgress();
            updateBackToTop();

            scrollTicking = false;

        });
    }

    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    handleScroll();


    // =========================================
    // PORTFOLIO READY
    // =========================================

    console.log(
        "Kamushuddin Pathan Portfolio Loaded Successfully!"
    );



    // PORTFOLIO PRESENTATION MODE
    const presentationSections = Array.from(
        document.querySelectorAll("main section[id]")
    );

    if (presentationSections.length) {
        let currentSlide = 0;

        const controls = document.createElement("div");
        controls.className = "slide-controls";
        controls.setAttribute("aria-label", "Presentation navigation");

        controls.innerHTML = `
            <button type="button" id="slidePrevious">← Previous</button>
            <span class="slide-counter" id="slideCounter" aria-live="polite"></span>
            <button type="button" id="slideNext">Next →</button>
            <button type="button" class="slide-exit" id="slideExit">Exit Slides</button>
        `;

        document.querySelector("main").insertAdjacentElement("afterend", controls);

        const previousButton = document.getElementById("slidePrevious");
        const nextButton = document.getElementById("slideNext");
        const exitButton = document.getElementById("slideExit");
        const counter = document.getElementById("slideCounter");

        function showSlide(index) {
            currentSlide = Math.max(0, Math.min(index, presentationSections.length - 1));

            presentationSections.forEach((section, i) => {
                const active = i === currentSlide;
                section.classList.toggle("slide-active", active);
                section.setAttribute("aria-hidden", String(!active));

                if (active) {
                    section.scrollTop = 0;
                    section.querySelectorAll(".reveal, .section-heading").forEach(
                        element => element.classList.add("visible")
                    );
                }
            });

            const activeId = presentationSections[currentSlide].id;

            document.querySelectorAll(".nav a").forEach(link => {
                const active = link.getAttribute("href") === `#${activeId}`;
                link.classList.toggle("active", active);

                if (active) link.setAttribute("aria-current", "location");
                else link.removeAttribute("aria-current");
            });

            counter.textContent =
                `${String(currentSlide + 1).padStart(2, "0")} / ` +
                `${String(presentationSections.length).padStart(2, "0")}`;

            previousButton.disabled = currentSlide === 0;
            nextButton.disabled = currentSlide === presentationSections.length - 1;
        }

        function exitPresentation() {
            document.body.classList.remove("presentation-mode");
            document.body.style.overflow = "";
            controls.style.display = "none";

            presentationSections.forEach(section => {
                section.classList.remove("slide-active");
                section.removeAttribute("aria-hidden");
            });

            presentationSections[currentSlide].scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start"
            });
        }

        previousButton.addEventListener("click", () => showSlide(currentSlide - 1));
        nextButton.addEventListener("click", () => showSlide(currentSlide + 1));
        exitButton.addEventListener("click", exitPresentation);

        document.addEventListener("click", event => {
            const link = event.target.closest('a[href^="#"]');
            if (!link || !document.body.classList.contains("presentation-mode")) return;

            const targetId = link.getAttribute("href").slice(1);
            const targetIndex = presentationSections.findIndex(
                section => section.id === targetId
            );

            if (targetIndex !== -1) {
                event.preventDefault();
                event.stopImmediatePropagation();
                showSlide(targetIndex);
                closeMenu();
            }
        }, true);

        document.addEventListener("keydown", event => {
            if (!document.body.classList.contains("presentation-mode")) return;

            if (event.target.matches("input, textarea, select, [contenteditable='true']")) {
                return;
            }

            if (event.key === "ArrowRight" || event.key === "PageDown") {
                event.preventDefault();
                showSlide(currentSlide + 1);
            } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
                event.preventDefault();
                showSlide(currentSlide - 1);
            } else if (event.key === "Home") {
                event.preventDefault();
                showSlide(0);
            } else if (event.key === "End") {
                event.preventDefault();
                showSlide(presentationSections.length - 1);
            } else if (event.key === "Escape") {
                exitPresentation();
            }
        });

        document.body.classList.add("presentation-mode");
        showSlide(0);
    }

});
