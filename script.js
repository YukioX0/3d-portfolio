gsap.registerPlugin(ScrollTrigger);

gsap.from(".hero-content h1", {
    duration: 1.5,
    y: -100,
    opacity: 0,
    rotateX: 90,
    ease: "power3.out"
});

gsap.from(".hero-content .tagline", {
    duration: 1.5,
    y: 50,
    opacity: 0,
    delay: 0.5,
    ease: "power3.out"
});

gsap.from(".about-card", {
    scrollTrigger: {
        trigger: ".about",
        start: "top 80%",
        end: "top 30%",
        scrub: 1
    },
    rotateY: -90,
    opacity: 0,
    x: -200
});

gsap.from(".skill-card", {
    scrollTrigger: {
        trigger: ".skills",
        start: "top 80%",
        end: "top 30%",
        scrub: 1
    },
    opacity: 0,
    y: 60,
    scale: 0.96,
    stagger: 0.2
});

gsap.from(".project-card", {
    scrollTrigger: {
        trigger: ".projects",
        start: "top 80%",
        end: "top 30%",
        scrub: 1
    },
    z: -500,
    opacity: 0,
    rotateY: 45,
    stagger: 0.3
});

gsap.from(".contact-content", {
    scrollTrigger: {
        trigger: ".contact",
        start: "top 80%",
        end: "top 50%",
        scrub: 1
    },
    scale: 0.5,
    opacity: 0,
    rotateX: -45
});

// Parallax Starfield Background
const canvas = document.createElement("canvas");
canvas.id = "starfield";
document.body.prepend(canvas);
const ctx = canvas.getContext("2d");

canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.width = "100%";
canvas.style.height = "100%";
canvas.style.zIndex = "-1";
canvas.style.pointerEvents = "none";

let stars = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function createStars(count) {
    stars = [];
    for (let i = 0; i < count; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2,
            speed: Math.random() * 0.5 + 0.1
        });
    }
}

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const scrollY = window.scrollY;

    stars.forEach(star => {
        const parallaxY = (star.y - scrollY * star.speed) % canvas.height;
        const adjustedY = parallaxY < 0 ? parallaxY + canvas.height : parallaxY;

        ctx.beginPath();
        ctx.arc(star.x, adjustedY, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.speed})`;
        ctx.fill();
    });

    requestAnimationFrame(animateStars);
}

resizeCanvas();
createStars(200);
animateStars();
window.addEventListener("resize", () => {
    resizeCanvas();
    createStars(200);
});
