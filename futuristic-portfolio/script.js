// ========================================
// FUTURISTIC PORTFOLIO - MAIN JAVASCRIPT
// Three.js 3D Background + GSAP Animations
// ========================================

// ========================================
// THREE.JS - 3D BACKGROUND SETUP
// ========================================

let scene, camera, renderer, particles, particleGeometry, particleMaterial;
let mouseX = 0, mouseY = 0;
let windowHalfX = window.innerWidth / 2;
let windowHalfY = window.innerHeight / 2;

// Initialize Three.js Scene
function initThreeJS() {
    const canvas = document.getElementById('bg-canvas');

    // Create Scene
    scene = new THREE.Scene();

    // Setup Camera
    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.z = 50;

    // Setup Renderer
    renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create Particle System
    createParticles();

    // Create Floating Geometric Objects
    createFloatingObjects();

    // Add Ambient Light
    const ambientLight = new THREE.AmbientLight(0x00f3ff, 0.5);
    scene.add(ambientLight);

    // Add Point Lights for Neon Effect
    const pointLight1 = new THREE.PointLight(0x00f3ff, 2, 100);
    pointLight1.position.set(20, 20, 20);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xb026ff, 2, 100);
    pointLight2.position.set(-20, -20, 20);
    scene.add(pointLight2);

    // Mouse Move Event for Parallax Effect
    document.addEventListener('mousemove', onDocumentMouseMove, false);

    // Start Animation Loop
    animate();
}

// Create Particle System
function createParticles() {
    particleGeometry = new THREE.BufferGeometry();
    const particleCount = 2000;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    // Neon color palette
    const neonColors = [
        new THREE.Color(0x00f3ff), // Cyan
        new THREE.Color(0xb026ff), // Purple
        new THREE.Color(0xff006e), // Pink
        new THREE.Color(0x06ffa5)  // Green
    ];

    for (let i = 0; i < particleCount * 3; i += 3) {
        // Random positions in 3D space
        positions[i] = (Math.random() - 0.5) * 200;
        positions[i + 1] = (Math.random() - 0.5) * 200;
        positions[i + 2] = (Math.random() - 0.5) * 100;

        // Random neon colors
        const color = neonColors[Math.floor(Math.random() * neonColors.length)];
        colors[i] = color.r;
        colors[i + 1] = color.g;
        colors[i + 2] = color.b;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Particle Material
    particleMaterial = new THREE.PointsMaterial({
        size: 0.5,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
}

// Create Floating Geometric Objects
function createFloatingObjects() {
    const geometries = [
        new THREE.TorusGeometry(5, 1, 16, 100),
        new THREE.OctahedronGeometry(4),
        new THREE.IcosahedronGeometry(3),
        new THREE.TetrahedronGeometry(4)
    ];

    const material = new THREE.MeshPhongMaterial({
        color: 0x00f3ff,
        emissive: 0x00f3ff,
        emissiveIntensity: 0.5,
        wireframe: true,
        transparent: true,
        opacity: 0.3
    });

    for (let i = 0; i < 8; i++) {
        const geometry = geometries[Math.floor(Math.random() * geometries.length)];
        const mesh = new THREE.Mesh(geometry, material.clone());

        // Random positions
        mesh.position.x = (Math.random() - 0.5) * 100;
        mesh.position.y = (Math.random() - 0.5) * 100;
        mesh.position.z = (Math.random() - 0.5) * 50;

        // Random rotation speeds (stored for animation)
        mesh.userData.rotationSpeed = {
            x: Math.random() * 0.01,
            y: Math.random() * 0.01,
            z: Math.random() * 0.01
        };

        // Random colors
        const colors = [0x00f3ff, 0xb026ff, 0xff006e, 0x06ffa5];
        const color = colors[Math.floor(Math.random() * colors.length)];
        mesh.material.color.setHex(color);
        mesh.material.emissive.setHex(color);

        scene.add(mesh);
    }
}

// Mouse Move Handler for Parallax
function onDocumentMouseMove(event) {
    mouseX = (event.clientX - windowHalfX) / 100;
    mouseY = (event.clientY - windowHalfY) / 100;
}

// Animation Loop
function animate() {
    requestAnimationFrame(animate);

    // Rotate particles
    if (particles) {
        particles.rotation.y += 0.0005;
        particles.rotation.x += 0.0002;
    }

    // Animate floating objects
    scene.children.forEach(child => {
        if (child instanceof THREE.Mesh && child.userData.rotationSpeed) {
            child.rotation.x += child.userData.rotationSpeed.x;
            child.rotation.y += child.userData.rotationSpeed.y;
            child.rotation.z += child.userData.rotationSpeed.z;

            // Floating animation
            child.position.y += Math.sin(Date.now() * 0.001 + child.position.x) * 0.01;
        }
    });

    // Camera parallax effect based on mouse position
    camera.position.x += (mouseX - camera.position.x) * 0.05;
    camera.position.y += (-mouseY - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
}

// Handle Window Resize
window.addEventListener('resize', () => {
    windowHalfX = window.innerWidth / 2;
    windowHalfY = window.innerHeight / 2;

    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
});

// ========================================
// GSAP ANIMATIONS
// ========================================

// Register GSAP ScrollTrigger Plugin
gsap.registerPlugin(ScrollTrigger);

// Initialize GSAP Animations
function initGSAPAnimations() {

    // Hero Section Animations
    const heroTimeline = gsap.timeline();

    heroTimeline
        .from('.hero-title .title-line', {
            opacity: 0,
            y: 100,
            duration: 1,
            stagger: 0.2,
            ease: 'power4.out'
        })
        .from('.hero-subtitle', {
            opacity: 0,
            y: 50,
            duration: 0.8,
            ease: 'power3.out'
        }, '-=0.5')
        .from('.hero-buttons .btn', {
            opacity: 0,
            y: 30,
            duration: 0.6,
            stagger: 0.2,
            ease: 'back.out(1.7)'
        }, '-=0.4')
        .from('.scroll-indicator', {
            opacity: 0,
            y: 20,
            duration: 0.8,
            ease: 'power2.out'
        }, '-=0.3');

    // Navbar Scroll Effect
    ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        toggleClass: {
            className: 'scrolled',
            targets: '.navbar'
        }
    });

    // About Section Animations
    gsap.from('.about-text', {
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        x: -100,
        duration: 1,
        ease: 'power3.out'
    });

    gsap.from('.about-image', {
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        x: 100,
        duration: 1,
        ease: 'power3.out'
    });

    // Animate stat numbers with counter
    gsap.utils.toArray('.stat-number').forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));

        gsap.from(stat, {
            scrollTrigger: {
                trigger: stat,
                start: 'top 90%'
            },
            textContent: 0,
            duration: 2,
            ease: 'power1.inOut',
            snap: { textContent: 1 },
            onUpdate: function () {
                stat.textContent = Math.ceil(stat.textContent) + '+';
            }
        });
    });

    // Skills Section Animations - Start visible, animate on scroll
    const skillCategories = document.querySelectorAll('.skill-category');
    if (skillCategories.length > 0) {
        // Ensure they're visible first
        gsap.set('.skill-category', { opacity: 1, y: 0 });

        gsap.fromTo('.skill-category',
            { opacity: 1, y: 0 },
            {
                scrollTrigger: {
                    trigger: '.skills-section',
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                    once: true
                },
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power3.out'
            }
        );
    }

    // Animate skill bars
    gsap.utils.toArray('.skill-progress').forEach(bar => {
        const progress = bar.getAttribute('data-progress');

        gsap.to(bar, {
            scrollTrigger: {
                trigger: bar,
                start: 'top 90%',
                toggleActions: 'play none none none',
                once: true
            },
            width: progress + '%',
            duration: 1.5,
            ease: 'power2.out'
        });
    });

    // Tech Icons Animation - Start visible
    const techIcons = document.querySelectorAll('.tech-icon');
    if (techIcons.length > 0) {
        gsap.set('.tech-icon', { opacity: 1, scale: 1 });

        gsap.fromTo('.tech-icon',
            { opacity: 1, scale: 1 },
            {
                scrollTrigger: {
                    trigger: '.tech-icons',
                    start: 'top 90%',
                    toggleActions: 'play none none none',
                    once: true
                },
                opacity: 1,
                scale: 1,
                duration: 0.6,
                stagger: 0.1,
                ease: 'back.out(1.7)'
            }
        );
    }

    // Projects Section Animations - Start visible
    const projectCards = document.querySelectorAll('.project-card');
    if (projectCards.length > 0) {
        gsap.set('.project-card', { opacity: 1, y: 0 });

        gsap.fromTo('.project-card',
            { opacity: 1, y: 0 },
            {
                scrollTrigger: {
                    trigger: '.projects-section',
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                    once: true
                },
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power3.out'
            }
        );
    }

    // Contact Section Animations
    gsap.from('.contact-info', {
        scrollTrigger: {
            trigger: '.contact-section',
            start: 'top 80%'
        },
        opacity: 0,
        x: -100,
        duration: 1,
        ease: 'power3.out'
    });

    gsap.from('.contact-form', {
        scrollTrigger: {
            trigger: '.contact-section',
            start: 'top 80%'
        },
        opacity: 0,
        x: 100,
        duration: 1,
        ease: 'power3.out'
    });

    // Section Titles Animation
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 90%'
            },
            opacity: 0,
            x: -50,
            duration: 0.8,
            ease: 'power3.out'
        });
    });

    // Parallax Effect for Sections
    gsap.utils.toArray('section').forEach(section => {
        gsap.to(section, {
            scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            },
            y: (i, target) => -ScrollTrigger.maxScroll(window) * target.dataset.speed || 0,
            ease: 'none'
        });
    });
}

// ========================================
// NAVIGATION FUNCTIONALITY
// ========================================

function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile Menu Toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Active link highlighting on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// CONTACT FORM HANDLING
// ========================================

function initContactForm() {
    const contactForm = document.getElementById('contact-form');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        // Simulate form submission (replace with actual backend call)
        console.log('Form submitted:', data);

        // Show success animation
        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalText = submitBtn.innerHTML;

        submitBtn.innerHTML = '<span>Message Sent!</span> <i class="fas fa-check"></i>';
        submitBtn.style.background = 'linear-gradient(135deg, #06ffa5, #00f3ff)';

        // Reset form
        contactForm.reset();

        // Reset button after 3 seconds
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = '';
        }, 3000);

        // GSAP success animation
        gsap.from(submitBtn, {
            scale: 1.1,
            duration: 0.3,
            ease: 'back.out(1.7)'
        });
    });

    // Floating label effect
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');

    formInputs.forEach(input => {
        // Add placeholder attribute for CSS selector to work
        input.setAttribute('placeholder', ' ');
    });
}

// ========================================
// PROJECT CARD 3D TILT EFFECT
// ========================================

function initProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        // Make entire card clickable
        card.style.cursor = 'pointer';

        // Add click event to navigate to project URL
        card.addEventListener('click', (e) => {
            // Find the project link within this card
            const projectLink = card.querySelector('.project-link');
            if (projectLink && !e.target.closest('.project-link')) {
                // If clicked on card but not on the icon, open the link
                window.open(projectLink.href, '_blank');
            }
        });

        // 3D tilt effect on mouse move
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

// ========================================
// CURSOR CUSTOM EFFECT (Optional Enhancement)
// ========================================

function initCustomCursor() {
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);

    const cursorFollower = document.createElement('div');
    cursorFollower.classList.add('cursor-follower');
    document.body.appendChild(cursorFollower);

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth cursor animation
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;

        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;

        cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
        cursorFollower.style.transform = `translate(${followerX}px, ${followerY}px)`;

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Add hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .project-card');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform += ' scale(1.5)';
            cursorFollower.style.transform += ' scale(1.5)';
        });

        el.addEventListener('mouseleave', () => {
            cursor.style.transform = cursor.style.transform.replace(' scale(1.5)', '');
            cursorFollower.style.transform = cursorFollower.style.transform.replace(' scale(1.5)', '');
        });
    });
}

// Add custom cursor styles
const cursorStyles = `
    .custom-cursor {
        width: 10px;
        height: 10px;
        background: var(--neon-cyan);
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        box-shadow: 0 0 20px var(--neon-cyan);
        transition: transform 0.2s ease;
    }
    
    .cursor-follower {
        width: 40px;
        height: 40px;
        border: 2px solid var(--neon-cyan);
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9998;
        transition: transform 0.3s ease;
    }
    
    @media (max-width: 768px) {
        .custom-cursor,
        .cursor-follower {
            display: none;
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = cursorStyles;
document.head.appendChild(styleSheet);

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================

// Lazy load images when they come into viewport
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Reduce motion for users who prefer it
function respectReducedMotion() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (prefersReducedMotion.matches) {
        // Disable animations
        gsap.globalTimeline.timeScale(0);
        document.body.style.scrollBehavior = 'auto';
    }
}

// ========================================
// INITIALIZATION
// ========================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Three.js 3D Background
    initThreeJS();

    // Initialize GSAP Animations
    initGSAPAnimations();

    // Initialize Navigation
    initNavigation();

    // Initialize Contact Form
    initContactForm();

    // Initialize Project Cards 3D Effect
    initProjectCards();

    // Initialize Custom Cursor (Desktop only)
    if (window.innerWidth > 768) {
        initCustomCursor();
    }

    // Initialize Lazy Loading
    initLazyLoading();

    // Respect user's motion preferences
    respectReducedMotion();

    // Add loading complete class for fade-in effect
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);

    // Refresh ScrollTrigger after everything is loaded
    setTimeout(() => {
        ScrollTrigger.refresh();
    }, 500);
});

// Also refresh on window load to ensure all images/assets are loaded
window.addEventListener('load', () => {
    ScrollTrigger.refresh();
});

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Log initialization complete
console.log('%c🚀 Futuristic Portfolio Loaded! ', 'background: linear-gradient(135deg, #00f3ff, #b026ff); color: #fff; padding: 10px 20px; font-size: 16px; font-weight: bold;');
console.log('%c✨ Built with Three.js + GSAP + Modern Web Technologies', 'color: #00f3ff; font-size: 12px;');
