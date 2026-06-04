/**
 * ROTLI MULTICUISINE RESTAURANT INTERACTION CONTROL ENGINE
 * Updated with modular lightboxes, hamburger menus, and updated operational imagery links
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. LENIS SMOOTH RUNTIME ENGINE
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
    });

    function renderFrameScrollStep(time) {
        lenis.raf(time);
        requestAnimationFrame(renderFrameScrollStep);
    }
    requestAnimationFrame(renderFrameScrollStep);
    lenis.on('scroll', ScrollTrigger.update);

    // 2. DATA SOURCE BLUEPRINT WITH UNIQUE DISH IMAGERY
    const tableMenuMatrixData = [
        { 
            name: "Premium Gujarati Thali", 
            category: "gujarati", 
            desc: "Authentic micro-thin hot rotlis, seasonal traditional shaak array, choice sweet dal, organic kadhi, fresh farsan, and premium traditional desserts.",
            img: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&q=80&w=600"
        },
        { 
            name: "Ringan No Oro", 
            category: "gujarati", 
            desc: "Smoked local eggplant mash slow roasted over open embers with spring garlic, fresh green chillies, and ginger.",
            img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600"
        },
        { 
            name: "Paneer Tikka Lababdar", 
            category: "paneer", 
            desc: "Charred cottage cheese cubes cooked inside a rich tandoor layout, served floating inside an ultra-spiced velvet gravy.",
            img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=600"
        },
        { 
            name: "Paneer Butter Masala", 
            category: "paneer", 
            desc: "Delicate fresh paneer segments submerged inside an authentic tomato-cashew smooth artisan sauce layout.",
            img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=600"
        },
        { 
            name: "Veg Angara Sizzler", 
            category: "punjabi", 
            desc: "A fresh aromatic collection of countryside greens wrapped tightly in specialized hot red gravy spices, served smoking hot.",
            img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600"
        },
        { 
            name: "Arborio Mushroom Risotto", 
            category: "italian", 
            desc: "Premium Italian high-starch rice slowly simmered with forest mushrooms, wild herbs, and reduced vegetable broth.",
            img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=600"
        },
        { 
            name: "Wood-Fired Garden Pizza", 
            category: "italian", 
            desc: "Hand-stretched cold fermented dough crust topped with structural olive slices, sweet peppers, and pulled mozzarella base.",
            img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600"
        },
        { 
            name: "Wok-Fired Szechuan Noodles", 
            category: "chinese", 
            desc: "High-velocity thermal interactions tracking continuous crisp hand-rolled noodles tossed with spicy peppers.",
            img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=600"
        },
        { 
            name: "Vegetable Enchiladas Verdes", 
            category: "mexican", 
            desc: "Soft baked corn flour rolls wrapped over spicy bean pastes, drenched beneath refreshing wild tomatillo matrices.",
            img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=600"
        },
        { 
            name: "Spiced Masala Papad Tray", 
            category: "sides", 
            desc: "Crispy roasted baseline lentil crackers topped with hand-chopped raw onions, red tomatoes, and fresh mint dust.",
            img: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600"
        }
    ];

    const targetMenuGrid = document.getElementById("menu-injection-target");
    
    function injectFilteredMenuNodes(items) {
        targetMenuGrid.innerHTML = "";
        if (items.length === 0) {
            targetMenuGrid.innerHTML = `<p style="grid-column: span 2; text-align: center; padding: 4rem 0; opacity: 0.6;">No culinary nodes found matching selection.</p>`;
            return;
        }

        items.forEach((dish, index) => {
            const nodeElement = document.createElement("div");
            nodeElement.className = "menu-item-structural-node";
            // Storing dataset properties for the runtime modal injection framework
            nodeElement.setAttribute("data-dish-index", tableMenuMatrixData.indexOf(dish));
            nodeElement.innerHTML = `
                <div class="node-header-row">
                    <h4>${dish.name}</h4>
                    <span class="node-cost-indicator">View Plate</span>
                </div>
                <p class="node-description-text">${dish.desc}</p>
            `;
            targetMenuGrid.appendChild(nodeElement);
        });

        gsap.fromTo(".menu-item-structural-node", 
            { opacity: 0, y: 20 }, 
            { opacity: 1, y: 0, duration: 0.4, stagger: 0.03, ease: "power2.out" }
        );

        // Bind clicks directly onto generated item layout blocks to call Lightbox window
        document.querySelectorAll(".menu-item-structural-node").forEach(node => {
            node.addEventListener("click", () => {
                const globalIndex = node.getAttribute("data-dish-index");
                triggerModalWindow(tableMenuMatrixData[globalIndex]);
            });
        });
    }

    injectFilteredMenuNodes(tableMenuMatrixData);

    // 3. LIGHTBOX MODAL EVENT MATRIX CONFIGURATIONS
    const overlayModalShell = document.getElementById("menu-modal-overlay");
    const modalImageNode = document.getElementById("modal-target-image");
    const modalTagNode = document.getElementById("modal-target-tag");
    const modalTitleNode = document.getElementById("modal-target-title");
    const modalDescNode = document.getElementById("modal-target-desc");
    const modalCloseButton = document.getElementById("modal-close-trigger");

    function triggerModalWindow(dishObject) {
        modalImageNode.src = dishObject.img;
        modalImageNode.alt = dishObject.name;
        modalTagNode.innerText = `${dishObject.category} kitchen blueprint`;
        modalTitleNode.innerText = dishObject.name;
        modalDescNode.innerText = dishObject.desc;
        
        overlayModalShell.classList.add("active-window");
        lenis.stop(); // Freeze background scrolling step threads
    }

    function deactivateModalWindow() {
        overlayModalShell.classList.remove("active-window");
        lenis.start(); // Release background scroll mechanics
    }

    modalCloseButton.addEventListener("click", deactivateModalWindow);
    overlayModalShell.addEventListener("click", (e) => {
        if(e.target === overlayModalShell) deactivateModalWindow();
    });

    // 4. SEARCH AND FILTERS CORE CONTROLLER
    const interfaceSearchBox = document.getElementById("menu-matrix-search");
    const subNavCategoryNodes = document.querySelectorAll(".selector-node");
    let globallySelectedCuisineTag = "all";

    function computeActiveFilterActions() {
        const structuralSearchPhrase = interfaceSearchBox.value.toLowerCase().trim();
        const outputResultArray = tableMenuMatrixData.filter(dish => {
            const fitsCategoryType = (globallySelectedCuisineTag === "all" || dish.category === globallySelectedCuisineTag);
            const fitsSearchInput = dish.name.toLowerCase().includes(structuralSearchPhrase) || dish.desc.toLowerCase().includes(structuralSearchPhrase);
            return fitsCategoryType && fitsSearchInput;
        });
        injectFilteredMenuNodes(outputResultArray);
    }

    interfaceSearchBox.addEventListener("input", computeActiveFilterActions);
    subNavCategoryNodes.forEach(buttonNode => {
        buttonNode.addEventListener("click", (e) => {
            subNavCategoryNodes.forEach(btn => btn.classList.remove("active"));
            e.target.classList.add("active");
            globallySelectedCuisineTag = e.target.getAttribute("data-cuisine-filter");
            computeActiveFilterActions();
        });
    });

    // 5. RESPONSIVE HAMBURGER NAVIGATION TOGGLE CONTROLLER
    const mobileToggleTrigger = document.querySelector(".mobile-hamburger-trigger");
    const linkMatrixContainer = document.querySelector(".desktop-link-matrix");

    mobileToggleTrigger.addEventListener("click", () => {
        mobileToggleTrigger.classList.toggle("open-state");
        linkMatrixContainer.classList.toggle("hamburger-active");
    });

    // Close menu when links are clicked
    document.querySelectorAll(".matrix-link").forEach(link => {
        link.addEventListener("click", () => {
            mobileToggleTrigger.classList.remove("open-state");
            linkMatrixContainer.classList.remove("hamburger-active");
        });
    });

    // 6. GRAPHIC MOUSE TARGET AXIS TRACKING
    const primaryCursorPod = document.querySelector(".custom-cursor-element");
    document.addEventListener("mousemove", (event) => {
        gsap.to(primaryCursorPod, { x: event.clientX, y: event.clientY, duration: 0.1 });
    });

    document.querySelectorAll("a, button, .product-magnetic-card, .selector-node, .menu-item-structural-node").forEach(anchorNode => {
        anchorNode.addEventListener("mouseenter", () => primaryCursorPod.classList.add("expand-state"));
        anchorNode.addEventListener("mouseleave", () => primaryCursorPod.classList.remove("expand-state"));
    });

    // 7. CONFINED HIGH-DENSITY PARTICLE CONVERGENCE HERO SYSTEM
    const canvasContainer = document.getElementById("threejs-table-viewport");
    const containerWidth = canvasContainer.clientWidth;
    const containerHeight = canvasContainer.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, containerWidth / containerHeight, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(containerWidth, containerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    canvasContainer.appendChild(renderer.domElement);

    camera.position.z = 5;

    const particleCount = 1200;
    const initialPositions = new Float32Array(particleCount * 3);
    const targetPlatePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const colorSpectrum = [
        new THREE.Color('#D96B43'), new THREE.Color('#E68358'),
        new THREE.Color('#556B2F'), new THREE.Color('#C85A17')
    ];

    for (let i = 0; i < particleCount; i++) {
        initialPositions[i * 3] = (Math.random() - 0.5) * 10;
        initialPositions[i * 3 + 1] = (Math.random() - 0.5) * 6;
        initialPositions[i * 3 + 2] = (Math.random() - 0.5) * 4;

        const radiusDistribution = Math.pow(Math.random(), 0.6) * 1.8;
        const angularTheta = Math.random() * Math.PI * 2;
        
        targetPlatePositions[i * 3] = Math.cos(angularTheta) * radiusDistribution + 1.5;
        targetPlatePositions[i * 3 + 1] = Math.sin(angularTheta) * radiusDistribution;
        targetPlatePositions[i * 3 + 2] = (Math.random() - 0.5) * 0.1;

        const randomColor = colorSpectrum[Math.floor(Math.random() * colorSpectrum.length)];
        particleColors[i * 3] = randomColor.r;
        particleColors[i * 3 + 1] = randomColor.g;
        particleColors[i * 3 + 2] = randomColor.b;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(initialPositions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const canvasMaterialTexture = () => {
        const matCanvas = document.createElement('canvas');
        matCanvas.width = 16; matCanvas.height = 16;
        const context = matCanvas.getContext('2d');
        const gradientSource = context.createRadialGradient(8, 8, 0, 8, 8, 8);
        gradientSource.addColorStop(0, 'rgba(255,255,255,1)');
        gradientSource.addColorStop(1, 'rgba(255,255,255,0)');
        context.fillStyle = gradientSource;
        context.fillRect(0, 0, 16, 16);
        return new THREE.CanvasTexture(matCanvas);
    };

    const particleMaterial = new THREE.PointsMaterial({
        size: 0.06,
        map: canvasMaterialTexture(),
        transparent: true,
        vertexColors: true,
        blending: THREE.NormalBlending,
        depthWrite: false
    });

    const primaryParticleSystemField = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(primaryParticleSystemField);

    let mouseX = 0, mouseY = 0;
    window.addEventListener("mousemove", (e) => {
        mouseX = (e.clientX / window.innerWidth) - 0.5;
        mouseY = (e.clientY / window.innerHeight) - 0.5;
    });

    const particlePositionsAttr = particleGeometry.attributes.position;
    const animationTimelineProxy = { interpolationProgress: 0 };

    gsap.to(animationTimelineProxy, {
        interpolationProgress: 1,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero-gathering-section",
            start: "top top",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true
        },
        onUpdate: () => {
            const progressRatio = animationTimelineProxy.interpolationProgress;
            for (let i = 0; i < particleCount; i++) {
                const indexX = i * 3;
                const indexY = i * 3 + 1;
                const indexZ = i * 3 + 2;

                particlePositionsAttr.array[indexX] = THREE.MathUtils.lerp(initialPositions[indexX], targetPlatePositions[indexX], progressRatio);
                particlePositionsAttr.array[indexY] = THREE.MathUtils.lerp(initialPositions[indexY], targetPlatePositions[indexY], progressRatio);
                particlePositionsAttr.array[indexZ] = THREE.MathUtils.lerp(initialPositions[indexZ], targetPlatePositions[indexZ], progressRatio);
            }
            particlePositionsAttr.needsUpdate = true;
        }
    });

    gsap.to(".hero-editorial-grid", {
        opacity: 0,
        y: -40,
        scrollTrigger: {
            trigger: ".hero-gathering-section",
            start: "top top",
            end: "bottom mid",
            scrub: true
        }
    });

    gsap.fromTo(".magazine-parallax-image", 
        { yPercent: -10 },
        {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
                trigger: ".story-narrative-section",
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        }
    );

    function animateSystemTick() {
        requestAnimationFrame(animateSystemTick);
        primaryParticleSystemField.rotation.y += 0.0015;
        primaryParticleSystemField.position.x += (mouseX * 0.4 - primaryParticleSystemField.position.x) * 0.05;
        primaryParticleSystemField.position.y += (-mouseY * 0.4 - primaryParticleSystemField.position.y) * 0.05;
        renderer.render(scene, camera);
    }
    animateSystemTick();

    window.addEventListener("resize", () => {
        const dynamicWidth = canvasContainer.clientWidth;
        const dynamicHeight = canvasContainer.clientHeight;
        camera.aspect = dynamicWidth / dynamicHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(dynamicWidth, dynamicHeight);
    });
});