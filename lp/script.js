gsap.registerPlugin(ScrollTrigger);

// 1. Parliament Zoom and Opacity (Page 1)
gsap.to("#parliament-img", {
    scrollTrigger: {
        trigger: "#page1",
        start: "top top",
        end: "bottom top",
        scrub: 1,
    },
    scale: 3, // Majestic zoom
    opacity: 0.02, // Fade out almost completely
    filter: "grayscale(100%) blur(5px)", // Add focus effect
});

// 2. Project Name Fading (Page 1)
gsap.to(".project-name", {
    scrollTrigger: {
        trigger: "#page1",
        start: "top top",
        end: "60% top",
        scrub: 1,
    },
    y: -50,
    opacity: 0,
    letterSpacing: "4rem", // Expanding text effect
});

// 3. Page 2: Ashok Chakra Rotation (On the Left)
gsap.to(".rotating-chakra", {
    scrollTrigger: {
        trigger: "#page2",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
    },
    rotation: 360 * 3, // Majestic spin on its own page
    ease: "none"
});

// 4. Page 2: Mac Container Reveal
gsap.from(".mac-container", {
    scrollTrigger: {
        trigger: "#page2",
        start: "top 80%",
        end: "center center",
        scrub: 1.5,
    },
    opacity: 0,
    x: 100,
    ease: "power2.out"
});

// 5. Page 2: Chat Messages Panning Reveal on Scroll
gsap.utils.toArray(".chat-message").forEach((msg, i) => {
    gsap.to(msg, {
        scrollTrigger: {
            trigger: msg,
            start: "top 85%", // Appears as it enters the lower part of the screen
            toggleActions: "play none none reverse",
        },
        opacity: 1,
        x: 0, // Pan back to original position (center)
        duration: 1,
        ease: "power3.out"
    });
});

// 6. Sub-list items reveal (tech goals list)
gsap.utils.toArray(".tech-goals-list li").forEach((li, i) => {
    gsap.to(li, {
        scrollTrigger: {
            trigger: li,
            start: "top 95%",
            toggleActions: "play none none reverse",
        },
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        delay: 0.3 // Brief wait for bubble animation
    });
});




// Navigation & Smooth Behavior
document.getElementById('about-btn').addEventListener('click', () => {
    gsap.to(window, { scrollTo: "#page3", duration: 1.5, ease: "power4.inOut" });
});

// Ensure smooth scroll behavior
document.documentElement.style.scrollBehavior = "auto"; // Prevent conflict with GSAP

