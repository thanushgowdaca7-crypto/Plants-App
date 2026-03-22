document.addEventListener('DOMContentLoaded', () => {
    
    // Greeting logic based on time
    const greetingEl = document.getElementById('greetingTime');
    const hour = new Date().getHours();
    let greeting = 'Good evening,';
    if (hour < 12) greeting = 'Good morning,';
    else if (hour < 18) greeting = 'Good afternoon,';
    greetingEl.textContent = greeting;

    // Sync Profile Name
    const savedName = window.localStorage.getItem('vana_user_name');
    if (savedName) {
        const hName = document.getElementById('homeUserName');
        const hAvatar = document.getElementById('homeUserAvatar');
        if (hName) hName.textContent = savedName.split(' ')[0]; // first name
        if (hAvatar) hAvatar.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(savedName)}&background=2d4a22&color=fff&rounded=true&bold=true`;
    }

    const allPlants = [
        {
            id: 0,
            name: "Ashwagandha",
            botanical: "Withania somnifera",
            system: "Ayurveda",
            color: "var(--clr-ayurveda)",
            use: "Vitality & Stress",
            imageUrl: "images/ashwagandha-1.png"
        },
        {
            id: 1,
            name: "Brahmi",
            botanical: "Bacopa monnieri",
            system: "Ayurveda",
            color: "var(--clr-ayurveda)",
            use: "Memory & Focus",
            imageUrl: "images/brahmi-1.jpg"
        },
        {
            id: 2,
            name: "Aloe Vera",
            botanical: "Aloe barbadensis",
            system: "Yoga",
            color: "var(--clr-yoga)",
            use: "Skin & Detox",
            imageUrl: "images/aloe-1.jpg"
        },
        {
            id: 3,
            name: "Saffron",
            botanical: "Crocus sativus",
            system: "Unani",
            color: "var(--clr-unani)",
            use: "Mood & Glow",
            imageUrl: "images/saffron-1.jpg"
        },
        {
            id: 4,
            name: "Keezhanelli",
            botanical: "Phyllanthus niruri",
            system: "Siddha",
            color: "var(--clr-siddha)",
            use: "Liver Support",
            imageUrl: "images/keezhanelli-1.jpg"
        },
        {
            id: 5,
            name: "Arnica",
            botanical: "Arnica montana",
            system: "Homeopathy",
            color: "var(--clr-homeopathy)",
            use: "Pain Relief",
            imageUrl: "images/arnica-1.jpg"
        },
        {
            id: 6,
            name: "Neem",
            botanical: "Azadirachta indica",
            system: "Ayurveda",
            color: "var(--clr-ayurveda)",
            use: "Purification",
            imageUrl: "images/neem-1.png"
        }
    ];

    // --- Render Featured Plants ---
    const plantsGrid = document.getElementById('plantsGrid');
    
    const renderPlants = (filter) => {
        plantsGrid.innerHTML = '';
        
        const filtered = filter === 'All' 
            ? allPlants 
            : allPlants.filter(p => p.system === filter);
            
        filtered.forEach(plant => {
            const card = document.createElement('div');
            card.className = 'plant-card';
            
            // Navigate to Plant Details
            card.style.cursor = 'pointer';
            card.addEventListener('click', () => {
                window.location.href = `plant.html?name=${encodeURIComponent(plant.name)}&sci=${encodeURIComponent(plant.botanical)}&sys=${encodeURIComponent(plant.system)}`;
            });
            
            card.innerHTML = `
                <div class="plant-img-box">
                    <span class="plant-system-tag" style="color: ${plant.color}">${plant.system}</span>
                    <img src="${plant.imageUrl}" alt="${plant.name}" />
                </div>
                <div class="plant-info">
                    <h4>${plant.name}</h4>
                    <p class="sci-name">${plant.botanical}</p>
                    <p class="primary-use">${plant.use}</p>
                </div>
            `;
            plantsGrid.appendChild(card);
        });
    };

    // Initial render
    renderPlants('All');

    // --- Filter Tabs Logic ---
    const filterTabs = document.querySelectorAll('.filter-tab');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            // Remove active class from all
            filterTabs.forEach(t => t.classList.remove('active'));
            // Add to clicked
            e.target.classList.add('active');
            
            // Scroll tab into view roughly
            e.target.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            
            // Re-render
            const filterValue = e.target.getAttribute('data-filter');
            
            // Add small fade animation effect
            plantsGrid.style.opacity = '0';
            setTimeout(() => {
                renderPlants(filterValue);
                plantsGrid.style.opacity = '1';
                plantsGrid.style.transition = 'opacity 0.3s';
            }, 150);
        });
    });

    // --- Search Overlay Logic ---
    const searchBtn = document.getElementById('searchBtn');
    const closeSearch = document.getElementById('closeSearch');
    const searchOverlay = document.getElementById('searchOverlay');
    const searchInput = document.getElementById('searchInput');
    const searchBarContainer = document.querySelector('.search-bar');
    
    if (searchBarContainer) {
        searchBarContainer.addEventListener('click', () => {
            searchInput.focus();
        });
    }

    searchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        setTimeout(() => searchInput.focus(), 300);
    });

    closeSearch.addEventListener('click', () => {
        searchOverlay.classList.remove('active');
        searchInput.value = '';
    });
    
    // Bottom Nav Interactions
    const navItems = document.querySelectorAll('.nav-item:not(.fab-wrapper)');
    navItems.forEach(nav => {
        nav.addEventListener('click', (e) => {
            const dest = nav.getAttribute('href');
            if (dest && dest !== '#') {
                return; // Let standard navigation happen
            }
            e.preventDefault();
            navItems.forEach(n => n.classList.remove('active'));
            nav.classList.add('active');
        });
    });
});
