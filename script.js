import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { translations } from './src/i18n.js';
// Initialize Lenis for premium smooth scrolling
const lenis = new Lenis({
    duration: 4.0,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    smoothTouch: true,
    touchMultiplier: 1.5,
});

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Optimize ScrollTrigger performance
ScrollTrigger.config({ limitCallbacks: true, ignoreMobileResize: true });

// Sync Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// Ambient Orbs Animation (Floating effect)
gsap.to(".orb-1", { y: "30vh", x: "10vw", duration: 15, ease: "sine.inOut", yoyo: true, repeat: -1 });
gsap.to(".orb-2", { y: "-20vh", x: "-15vw", duration: 20, ease: "sine.inOut", yoyo: true, repeat: -1 });
gsap.to(".orb-3", { y: "-40vh", x: "20vw", duration: 18, ease: "sine.inOut", yoyo: true, repeat: -1 });

// Initial Load Animation (Hero)
const heroTl = gsap.timeline();

heroTl.fromTo(".hero-img", 
    { scale: 1.2, filter: 'brightness(0)' }, 
    { scale: 1, filter: 'brightness(1)', duration: 2.5, ease: "power3.out" }
)
.fromTo(".hero-text", 
    { y: 30, opacity: 0 }, 
    { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power2.out" },
    "-=1.5"
)
.fromTo(".hero-title", 
    { y: 50, opacity: 0, scale: 0.95 }, 
    { y: 0, opacity: 1, scale: 1, duration: 1.5, ease: "power4.out" },
    "-=1.2"
)
.fromTo(".hero-btn",
    { opacity: 0 },
    { opacity: 1, duration: 1, ease: "power2.out" },
    "-=0.5"
);

// Scroll Progress Bar
gsap.to('#scroll-progress', {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3
    }
});

// Marquee Scrub Animation
gsap.to('.marquee-inner', {
    xPercent: -40,
    ease: 'none',
    scrollTrigger: {
        trigger: '.marquee-inner',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
    }
});

// Scroll Animations for elements with .anim-fade-up class
gsap.utils.toArray('.anim-fade-up').forEach(element => {
    gsap.fromTo(element, 
        { y: 60, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 2.5,
            ease: "power3.out",
            scrollTrigger: {
                trigger: element,
                start: "top 85%", 
                toggleActions: "play none none reverse"
            }
        }
    );
});

// Slide from Left
gsap.utils.toArray('.anim-slide-left').forEach(element => {
    gsap.fromTo(element, 
        { x: -100, opacity: 0 },
        {
            x: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
                trigger: element,
                start: "top 95%",
                end: "top 65%",
                scrub: 1
            }
        }
    );
});

// Slide from Right
gsap.utils.toArray('.anim-slide-right').forEach(element => {
    gsap.fromTo(element, 
        { x: 100, opacity: 0 },
        {
            x: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
                trigger: element,
                start: "top 95%",
                end: "top 65%",
                scrub: 1
            }
        }
    );
});

// Spec Cards Staggered Animation
gsap.fromTo('.anim-card',
    { y: 50, opacity: 0 },
    {
        y: 0, 
        opacity: 1, 
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
            trigger: "#specs",
            start: "top 95%",
            end: "top 50%",
            scrub: 1
            
        }
    }
);

// Image Parallax Effect
gsap.utils.toArray('.parallax-container').forEach(container => {
    const img = container.querySelector('.parallax-img');
    
    gsap.to(img, {
        yPercent: 20, // Move image down slightly as we scroll
        ease: "none",
        scrollTrigger: {
            trigger: container,
            start: "top bottom", 
            end: "bottom top",
            scrub: true
        }
    });
});

// Engine Modal Interaction Logic
const engineTrigger = document.getElementById('engine-trigger');
const engineModal = document.getElementById('engine-modal');
const closeModal = document.getElementById('close-modal');
const modalBg = document.querySelector('.modal-bg');
let isModalOpen = false;

if (engineTrigger && engineModal) {
    const openEngineModal = () => {
        if (isModalOpen) return;
        isModalOpen = true;
        
        // Show modal container
        engineModal.classList.remove('hidden');
        engineModal.classList.add('flex');
        
        // Animate in
        const modalTl = gsap.timeline();
        modalTl.to(engineModal, {
            opacity: 1,
            pointerEvents: 'auto',
            duration: 0.3,
            ease: "power2.out"
        })
        .to('.modal-content', {
            y: 0,
            duration: 0.6,
            ease: "back.out(1.2)"
        }, "-=0.2");
    };

    const closeEngineModal = () => {
        if (!isModalOpen) return;
        isModalOpen = false;
        
        // Animate out
        const modalTl = gsap.timeline({
            onComplete: () => {
                engineModal.classList.add('hidden');
                engineModal.classList.remove('flex');
            }
        });
        
        modalTl.to('.modal-content', {
            y: 30,
            duration: 0.4,
            ease: "power2.in"
        })
        .to(engineModal, {
            opacity: 0,
            pointerEvents: 'none',
            duration: 0.3,
            ease: "power2.inOut"
        }, "-=0.2");
    };

    engineTrigger.addEventListener('click', openEngineModal);
    closeModal.addEventListener('click', closeEngineModal);
    modalBg.addEventListener('click', closeEngineModal);
}


// Smooth anchor scrolling for nav links
document.querySelectorAll('nav a.nav-link').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        lenis.scrollTo(targetId, {
            duration: 1.8,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
        });
    });
});

// --- 3D Car Model (Three.js + GSAP Scroll) ---
const carCanvas = document.getElementById('car-canvas');
if (carCanvas && true) {
    const scene = new THREE.Scene();
    
    // Set up camera
    const camera = new THREE.PerspectiveCamera(35, carCanvas.clientWidth / carCanvas.clientHeight, 0.1, 100);
    camera.position.set(0, 1.2, 4); 
    
    // Set up renderer
    const renderer = new THREE.WebGLRenderer({ canvas: carCanvas, alpha: true, antialias: true });
    renderer.setSize(carCanvas.clientWidth, carCanvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputEncoding = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    
    // Lights (Stealth Aesthetic)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);
    
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(5, 10, 7);
    scene.add(dirLight);
    
    const backLight = new THREE.DirectionalLight(0xE7222E, 2); // Red rim light
    backLight.position.set(-5, 5, -5);
    scene.add(backLight);

    const sideLight = new THREE.DirectionalLight(0x003399, 1.5); // Blue rim light
    sideLight.position.set(5, 0, 0);
    scene.add(sideLight);
    
    // Load Model
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);
    
    let carPivot = new THREE.Group();
    scene.add(carPivot);
    
    // Start initial rotation angled
    carPivot.rotation.y = -Math.PI / 4;
    carPivot.rotation.x = 0.1;
    
    // Load the heavy bmw model provided by the user
    // The DRACOLoader is already configured above which will decompress it efficiently
    loader.load('/bmw_3-series_e36_street.glb', (gltf) => {
        const carModel = gltf.scene;
        // Center model
        const box = new THREE.Box3().setFromObject(carModel);
        const center = box.getCenter(new THREE.Vector3());
        carModel.position.sub(center);
        
        // Scale appropriately for this specific model (might need adjusting)
        carModel.scale.set(0.6, 0.6, 0.6);
        carPivot.add(carModel);
        
        ScrollTrigger.create({
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
            onUpdate: (self) => {
                carPivot.rotation.y = -Math.PI / 4 + (self.progress * Math.PI * 2);
            }
        });
    });
    
    // Render loop
    const animate = () => {
        requestAnimationFrame(animate);
        renderer.render(scene, camera);
    };
    animate();
    
    // Handle resize (even though it's fixed size, it might scale on mobile)
    window.addEventListener('resize', () => {
        if(carCanvas.clientWidth > 0) {
            camera.aspect = carCanvas.clientWidth / carCanvas.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(carCanvas.clientWidth, carCanvas.clientHeight);
        }
    });
}
