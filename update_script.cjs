const fs = require('fs');
let code = fs.readFileSync('script.js', 'utf8');

// 1. Slow down Lenis
code = code.replace('duration: 2.5,', 'duration: 4.0,');

// 2. Speed up marquee
code = code.replace('xPercent: -30,', 'xPercent: -150,');

// 3. Slow down .anim-fade-up
code = code.replace(/y: 0,\s*opacity: 1,\s*duration: 1.2,\s*ease: "power2.out"/g, 'y: 0, opacity: 1, duration: 2.0, ease: "power3.out"');
code = code.replace(/y: 0,\s*opacity: 1,\s*duration: 1\s*,\s*ease: "power2.out"/g, 'y: 0, opacity: 1, duration: 2.0, ease: "power3.out"');

// 4. Slow down .stagger-up
code = code.replace(/y: 0,\s*opacity: 1,\s*duration: 1,\s*stagger: 0.15,\s*ease: "power2.out"/g, 'y: 0, opacity: 1, duration: 1.8, stagger: 0.3, ease: "power3.out"');

// 5. Replace 3D Model logic with placeholder
const old3DLoader = `    loader.load('/ferrari.glb', (gltf) => {
        const carModel = gltf.scene;
        
        // Stealth/Blackout all materials
        carModel.traverse((child) => {
            if (child.isMesh && child.material) {
                // Keep the materials but make them dark/stealthy
                child.material.color.setHex(0x050505);
                if (child.material.emissive) {
                    child.material.emissive.setHex(0x000000);
                }
            }
        });
        
        // Center model
        const box = new THREE.Box3().setFromObject(carModel);
        const center = box.getCenter(new THREE.Vector3());
        carModel.position.sub(center);
        
        // Scale to fit nicely
        carModel.scale.set(0.6, 0.6, 0.6);
        
        carPivot.add(carModel);
        
        // GSAP ScrollTrigger for 3D rotation
        ScrollTrigger.create({
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 1, // Smooth scrub
            onUpdate: (self) => {
                // Rotate a full 360 degrees (or more) based on scroll
                // Start from -PI/4 and add full rotation
                carPivot.rotation.y = -Math.PI / 4 + (self.progress * Math.PI * 2);
                
                // Add slight tilting for dynamic effect
                carPivot.rotation.z = Math.sin(self.progress * Math.PI * 2) * 0.05;
                carPivot.rotation.x = 0.1 + Math.cos(self.progress * Math.PI * 2) * 0.05;
            }
        });
        
    }, undefined, (error) => {
        console.error("Error loading 3D model:", error);
    });`;

const new3DLoader = `    // Awaiting new 3D model from user.
    // Replace 'PLACEHOLDER.glb' with the new model name once provided.
    /*
    loader.load('/PLACEHOLDER.glb', (gltf) => {
        const carModel = gltf.scene;
        // Center model
        const box = new THREE.Box3().setFromObject(carModel);
        const center = box.getCenter(new THREE.Vector3());
        carModel.position.sub(center);
        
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
    */`;

code = code.replace(old3DLoader, new3DLoader);

fs.writeFileSync('script.js', code);
