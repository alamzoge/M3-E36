const fs = require('fs');
let code = fs.readFileSync('script.js', 'utf8');

const oldCode = `    // Awaiting new 3D model from user.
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

const newCode = `    // Load the heavy bmw model provided by the user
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
    });`;

code = code.replace(oldCode, newCode);
fs.writeFileSync('script.js', code);
