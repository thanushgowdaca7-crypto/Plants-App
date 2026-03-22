document.addEventListener('DOMContentLoaded', () => {

    // --- Dynamic Content Injection from URL & Database ---
    const urlParams = new URLSearchParams(window.location.search);
    const plantName = urlParams.get('name');

    window.currentPlantImageUrl = null;
    if (plantName && typeof plantsDb !== 'undefined' && plantsDb[plantName]) {
        const p = plantsDb[plantName];
        if (p.gallery && p.gallery.length > 0) window.currentPlantImageUrl = p.gallery[0].url;
        
        // 1. Hero Update
        document.title = `${p.title} - VanaVaidya`;
        document.querySelector('.titles h1').textContent = p.title;
        document.querySelector('.ayush-name').textContent = p.ayushName;
        document.querySelector('.scientific-name').textContent = p.scientificName;
        document.querySelector('.badge-family').textContent = p.family || "Various";
        document.querySelector('.badge-iucn').textContent = "IUCN: " + (p.iucn || "Unrated");
        window.plantHueShift = p.title.length * 20;

        // 2. Overview Update
        const tabOverview = document.getElementById('tab-overview');
        let tagsHtml = p.overview.parts.map(pt => `<span class="tag tag-primary">${pt}</span>`).join('');
        tabOverview.innerHTML = `
            <div class="section-block">
                <h4>Botanical Description</h4>
                <p>${p.overview.desc}</p>
            </div>
            <div class="section-block">
                <h4>Native Region & Habitat</h4>
                <p>${p.overview.habitat}</p>
            </div>
            <div class="section-block parts-used">
                <h4>Primary Parts Used</h4>
                <div class="tags">${tagsHtml}</div>
            </div>
            <div class="section-block">
                <h4>System Properties</h4>
                <p style="font-size: 0.95rem; font-weight: 500; color: var(--clr-primary); line-height: 1.6;">${p.medicinal.properties}</p>
            </div>
        `;

        // 3. Medicinal Tab Update
        const tabMed = document.getElementById('tab-medicinal');
        let usesHtml = p.medicinal.uses.map(u => `
            <li>
                <div class="b-icon"><span class="material-icons-round">${u.icon}</span></div>
                <div class="b-text">
                    <strong>${u.condition}</strong>
                    <span>${u.desc}</span>
                </div>
            </li>
        `).join('');
        
        const safetyBanner = document.getElementById('safetyBanner');
        if (safetyBanner && p.medicinal.warning) {
            safetyBanner.style.display = 'flex';
            safetyBanner.querySelector('p').innerHTML = `<strong>Warning:</strong> ${p.medicinal.warning}`;
        } else if (safetyBanner) {
            safetyBanner.style.display = 'none';
        }

        tabMed.innerHTML = `
            <div class="section-block">
                <h4>Conditions Treated</h4>
                <ul class="benefit-list">${usesHtml}</ul>
            </div>
            <div class="section-block classical-ref">
                <h4>Classical References</h4>
                <blockquote class="shloka">
                    ${p.medicinal.shloka}
                    <br><br>
                    <cite>— ${p.medicinal.reference}</cite>
                </blockquote>
            </div>
        `;

        // 4. Preparations Tab Update
        const tabPrep = document.getElementById('tab-prep');
        let prepHtml = p.preparations.map(pr => `
            <div class="prep-card">
                <div class="card-header">
                    <span class="material-icons-round">${pr.icon}</span>
                    <h5>${pr.name}</h5>
                </div>
                <p>${pr.desc}</p>
                <div class="dosage-box">
                    <strong>Dosage:</strong> ${pr.dosage}
                </div>
            </div>
        `).join('');
        tabPrep.innerHTML = `<div class="prep-cards">${prepHtml}</div>`;

        // 5. Science Tab Update
        const tabSci = document.getElementById('tab-science');
        let sciHtml = p.science.map(s => `
            <tr>
                <td><strong>${s.compound}</strong><br><span class="sci-sub">Extracted</span></td>
                <td>${s.action}</td>
            </tr>
        `).join('');
        
        let trialsHtml = p.trials.map(t => `
            <a href="#" class="trial-link">
                <div class="tl-content">
                    <strong>${t.title}</strong>
                    <span>${t.source}</span>
                </div>
                <span class="material-icons-round">open_in_new</span>
            </a>
        `).join('');

        tabSci.innerHTML = `
            <div class="section-block">
                <h4>Active Phytochemicals</h4>
                <table class="science-table">
                    <thead><tr><th>Compound</th><th>Primary Action</th></tr></thead>
                    <tbody>${sciHtml}</tbody>
                </table>
            </div>
            <div class="section-block clinical-trials">
                <h4>Clinical Trials & Research</h4>
                ${trialsHtml}
            </div>
        `;

        // 6. Gallery Tab Update
        const galleryGrid = document.getElementById('galleryGrid');
        if (galleryGrid && p.gallery) {
            let galleryHtml = p.gallery.map((img, index) => {
                let className = 'photo';
                if (index === 0) className += ' photo-large';
                else if (index === 3) className += ' photo-wide';
                return `
                    <div class="${className}" style="background-image: url('${img.url}'); background-size: cover; background-position: center;">
                        <span class="photo-cap">${img.caption}</span>
                    </div>
                `;
            }).join('');
            galleryGrid.innerHTML = galleryHtml;
        }

    } else if (plantName) {
        // Fallback for plants not explicitly in DB (like the generic initial Ashwagandha dummy data)
        document.querySelector('.titles h1').textContent = plantName;
        document.title = `${plantName} - VanaVaidya`;
        window.plantHueShift = plantName.length * 20; 

        if (plantName.toLowerCase() === 'ashwagandha') {
            window.currentPlantImageUrl = 'images/ashwagandha-1.png';
            const galleryGrid = document.getElementById('galleryGrid');
            if (galleryGrid) {
                const ashwagandhaGallery = [
                    { url: 'images/ashwagandha-1.png', caption: 'Fresh Leaves & Berries' },
                    { url: 'images/ashwagandha-2.png', caption: 'Dried Roots & Powder' },
                    { url: 'images/ashwagandha-3.jpg', caption: 'Plant in Nature' },
                    { url: 'images/ashwagandha-4.png', caption: 'Zinga Vita Capsules' }
                ];
                let galleryHtml = ashwagandhaGallery.map((img, index) => {
                    let className = 'photo';
                    if (index === 0) className += ' photo-large';
                    else if (index === 3) className += ' photo-wide';
                    return `
                        <div class="${className}" style="background-image: url('${img.url}'); background-size: cover; background-position: center;">
                            <span class="photo-cap">${img.caption}</span>
                        </div>
                    `;
                }).join('');
                galleryGrid.innerHTML = galleryHtml;
            }
        } else if (plantName.toLowerCase() === 'tulsi' || plantName.toLowerCase() === 'holy basil (tulsi)' || plantName.toLowerCase() === 'holy basil') {
            window.currentPlantImageUrl = 'images/tulsi-1.jpg';
            const galleryGrid = document.getElementById('galleryGrid');
            if (galleryGrid) {
                const tulsiGallery = [
                    { url: 'images/tulsi-1.jpg', caption: 'Potted Tulsi Plant' },
                    { url: 'images/tulsi-2.jpg', caption: 'Flowering Tulsi Stems' },
                    { url: 'images/tulsi-3.jpg', caption: 'Fresh Leaves Close-Up' },
                    { url: 'images/tulsi-4.png', caption: 'Tulsi Essential Oil' }
                ];
                let galleryHtml = tulsiGallery.map((img, index) => {
                    let className = 'photo';
                    if (index === 0) className += ' photo-large';
                    else if (index === 3) className += ' photo-wide';
                    return `
                        <div class="${className}" style="background-image: url('${img.url}'); background-size: cover; background-position: center;">
                            <span class="photo-cap">${img.caption}</span>
                        </div>
                    `;
                }).join('');
                galleryGrid.innerHTML = galleryHtml;
            }
        }
    }

    // --- Tab Switching Logic ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active status
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active status
            btn.classList.add('active');
            const targetId = `tab-${btn.getAttribute('data-tab')}`;
            document.getElementById(targetId).classList.add('active');
            
            // Adjust scroll slightly to ensure sticky tab stays in view properly
            const offset = document.getElementById('tabNav').offsetTop;
            if (window.scrollY > offset) {
                window.scrollTo({ top: offset, behavior: 'smooth' });
            }
        });
    });

    // --- Bookmark Button Toggle ---
    const saveBtn = document.getElementById('saveBtn');
    let isSaved = false;
    saveBtn.addEventListener('click', () => {
        isSaved = !isSaved;
        const icon = saveBtn.querySelector('.material-icons-round');
        if (isSaved) {
            icon.textContent = 'bookmark';
            saveBtn.classList.add('saved');
        } else {
            icon.textContent = 'bookmark_border';
            saveBtn.classList.remove('saved');
        }
    });

    // --- Three.js 3D Viewer Initializer (Placeholder for Plant) ---
    // If you plan to add a real 3D model, replace the mesh below with a GLTFLoader
    const init3DViewer = () => {
        const container = document.getElementById('canvas-container');
        if (!container || typeof THREE === 'undefined') return;

        // Scene setup
        const scene = new THREE.Scene();
        // Transparent background so the beautiful CSS gradient shows behind
        scene.background = null; 

        // Camera setup
        const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
        camera.position.z = 5;
        camera.position.y = 1;

        // Renderer setup
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        container.appendChild(renderer.domElement);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 10, 5);
        scene.add(directionalLight);

        const backLight = new THREE.DirectionalLight(0xffffff, 0.4);
        backLight.position.set(-5, -10, -5);
        scene.add(backLight);

        let geometry, material;

        if (window.currentPlantImageUrl) {
            // Spinning 3D Card for plants with an image
            geometry = new THREE.BoxGeometry(2.5, 2.5, 0.1);
            const textureLoader = new THREE.TextureLoader();
            const texture = textureLoader.load(window.currentPlantImageUrl);
            material = new THREE.MeshStandardMaterial({ 
                map: texture,
                roughness: 0.5,
                metalness: 0.1,
            });
        } else {
            // Creates an artistic abstracted placeholder fallback
            geometry = new THREE.IcosahedronGeometry(1.5, 1);
            
            material = new THREE.MeshStandardMaterial({ 
                color: 0x527945,    // Leaf Green
                emissive: 0x2d4a22, // Dark Forest shadow
                emissiveIntensity: 0.2,
                roughness: 0.6,
                metalness: 0.1,
                wireframe: false,
                flatShading: true
            });
        }
        
        const plantMesh = new THREE.Mesh(geometry, material);
        scene.add(plantMesh);

        // Floating particles (Spores/Pollen simulation)
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 50;
        const posArray = new Float32Array(particlesCount * 3);
        
        for(let i=0; i<particlesCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 6; // Spread within -3 to 3
        }
        
        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.05,
            color: 0xe9c46a,
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending
        });
        const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particlesMesh);

        // Controls (Manual Implementation for simple drag rotation without importing OrbitControls)
        let isDragging = false;
        let previousMousePosition = { x: 0, y: 0 };

        const startDrag = (e) => {
            isDragging = true;
            const event = e.touches ? e.touches[0] : e;
            previousMousePosition = { x: event.clientX, y: event.clientY };
            
            // Hide gesture hint when user interacts
            const hint = document.querySelector('.gesture-hint');
            if (hint) hint.style.opacity = '0';
        };

        const onDrag = (e) => {
            if (!isDragging) return;
            const event = e.touches ? e.touches[0] : e;
            
            const deltaMove = {
                x: event.clientX - previousMousePosition.x,
                y: event.clientY - previousMousePosition.y
            };

            const rotationSpeed = 0.005;
            
            plantMesh.rotation.y += deltaMove.x * rotationSpeed;
            plantMesh.rotation.x += deltaMove.y * rotationSpeed;

            previousMousePosition = { x: event.clientX, y: event.clientY };
        };

        const endDrag = () => {
            isDragging = false;
        };

        container.addEventListener('mousedown', startDrag);
        window.addEventListener('mousemove', onDrag);
        window.addEventListener('mouseup', endDrag);

        container.addEventListener('touchstart', startDrag, {passive: true});
        window.addEventListener('touchmove', onDrag, {passive: true});
        window.addEventListener('touchend', endDrag);

        // Animation Loop
        const clock = new THREE.Clock();
        const animate = () => {
            requestAnimationFrame(animate);
            
            const elapsedTime = clock.getElapsedTime();

            // Auto subtle rotation if not dragging
            if (!isDragging) {
                plantMesh.rotation.y += 0.002;
                plantMesh.rotation.x = Math.sin(elapsedTime * 0.5) * 0.1;
            }

            // Animate particles slowly
            particlesMesh.rotation.y = elapsedTime * 0.05;
            particlesMesh.rotation.x = elapsedTime * 0.02;

            renderer.render(scene, camera);
        };

        animate();

        // Handle Resize
        window.addEventListener('resize', () => {
            if (!container) return;
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        });
    };

    // Initialize 3D when resources load
    init3DViewer();
});
