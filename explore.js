document.addEventListener('DOMContentLoaded', () => {

    // --- Mock Data ---
    const plantsData = [
        { id: 1, name: "Ashwagandha", sci: "Withania somnifera", system: "Ayurveda", use: "Vitality & Stress", emoji: "🌿", imageUrl: "images/ashwagandha-1.png", tags: ["Ayurveda", "Root", "Neurological"] },
        { id: 2, name: "Tulsi", sci: "Ocimum tenuiflorum", system: "Ayurveda", use: "Immunity", emoji: "🪴", imageUrl: "images/tulsi-1.jpg", tags: ["Ayurveda", "Leaf", "Respiratory", "Immunity"] },
        { id: 3, name: "Aloe Vera", sci: "Aloe barbadensis", system: "Yoga", use: "Skin Health", emoji: "🌵", imageUrl: "images/aloe-1.jpg", tags: ["Yoga", "Leaf", "Skin", "Digestive"] },
        { id: 4, name: "Saffron", sci: "Crocus sativus", system: "Unani", use: "Mood", emoji: "🌺", imageUrl: "images/saffron-1.jpg", tags: ["Unani", "Flower", "Neurological"] },
        { id: 5, name: "Keezhanelli", sci: "Phyllanthus niruri", system: "Siddha", use: "Liver Support", emoji: "🍀", imageUrl: "images/keezhanelli-1.jpg", tags: ["Siddha", "Leaf", "Digestive"] },
        { id: 6, name: "Arnica", sci: "Arnica montana", system: "Homeopathy", use: "Pain Relief", emoji: "🌼", imageUrl: "images/arnica-1.jpg", tags: ["Homeopathy", "Flower"] },
    ];

    // --- References ---
    const searchInput = document.getElementById('searchInput');
    const searchBox = document.getElementById('searchBox');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    const autocompleteBox = document.getElementById('autocompleteBox');
    
    const filterBtn = document.getElementById('filterBtn');
    const filterPanel = document.getElementById('filterPanel');
    const pageOverlay = document.getElementById('pageOverlay');
    const closeFilterBtn = document.getElementById('applyFilters');
    
    const viewBtns = document.querySelectorAll('.view-btn');
    const resultsContainer = document.getElementById('resultsContainer');
    const emptyState = document.getElementById('emptyState');
    
    let currentViewClass = 'view-grid';

    // --- Render Plant Cards ---
    const renderPlants = (plants) => {
        resultsContainer.innerHTML = '';
        
        if (plants.length === 0) {
            resultsContainer.classList.add('hidden');
            emptyState.classList.remove('hidden');
            return;
        }

        resultsContainer.classList.remove('hidden');
        emptyState.classList.add('hidden');

        plants.forEach(plant => {
            const card = document.createElement('div');
            card.className = 'plant-card';
            card.onclick = () => window.location.href = `plant.html?name=${encodeURIComponent(plant.name)}&sci=${encodeURIComponent(plant.sci)}&sys=${encodeURIComponent(plant.system)}`; // Bind navigation
            
            card.innerHTML = `
                <div class="plant-thumbnail" ${plant.imageUrl ? `style="background-image: url('${plant.imageUrl}'); background-size: cover; background-position: center;"` : ''}>
                    <span class="system-badge">${plant.system}</span>
                    <button class="save-btn" onclick="event.stopPropagation(); this.classList.toggle('saved'); this.querySelector('.material-icons-round').textContent = this.classList.contains('saved') ? 'bookmark' : 'bookmark_border';">
                        <span class="material-icons-round">bookmark_border</span>
                    </button>
                    ${plant.imageUrl ? '' : plant.emoji}
                </div>
                <div class="plant-info">
                    <h4 class="plant-name">${plant.name}</h4>
                    <p class="plant-sci">${plant.sci}</p>
                    <p class="plant-use">
                        <span class="material-icons-round">spa</span> ${plant.use}
                    </p>
                </div>
            `;
            resultsContainer.appendChild(card);
        });
    };

    renderPlants(plantsData);

    // --- View Toggles ---
    viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active style from buttons
            viewBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Swap classes on container
            resultsContainer.classList.remove(currentViewClass);
            currentViewClass = `view-${btn.getAttribute('data-view')}`;
            resultsContainer.classList.add(currentViewClass);
            
            // Small animation
            resultsContainer.style.opacity = '0';
            setTimeout(() => {
                resultsContainer.style.opacity = '1';
                resultsContainer.style.transition = 'opacity 0.3s';
            }, 50);
        });
    });

    // --- Search Logic ---
    searchBox.addEventListener('click', () => {
        searchInput.focus();
    });

    searchInput.addEventListener('focus', () => {
        searchBox.classList.add('focused');
        autocompleteBox.classList.remove('hidden');
    });

    // Close autocomplete when clicking outside
    document.addEventListener('click', (e) => {
        if (!searchBox.contains(e.target) && !autocompleteBox.contains(e.target)) {
            searchBox.classList.remove('focused');
            autocompleteBox.classList.add('hidden');
        }
    });

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        
        if (query.length > 0) {
            clearSearchBtn.classList.remove('hidden');
            autocompleteBox.classList.add('hidden'); // hide suggestions when typing to show actual results
        } else {
            clearSearchBtn.classList.add('hidden');
            autocompleteBox.classList.remove('hidden');
        }
        applyAllFilters();
    });

    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        clearSearchBtn.classList.add('hidden');
        applyAllFilters();
        searchInput.focus();
    });

    const applyAllFilters = () => {
        let filtered = [...plantsData];
        const query = searchInput.value.toLowerCase();
        const activeChips = Array.from(document.querySelectorAll('.chip.selected')).map(chip => chip.textContent.trim());
        
        if (query.length > 0) {
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(query) || 
                p.use.toLowerCase().includes(query)
            );
        }
        
        if (activeChips.length > 0) {
            filtered = filtered.filter(p => {
                return activeChips.some(chipName => p.tags && p.tags.includes(chipName));
            });
        }
        
        renderPlants(filtered);
    };

    // --- Filter Panel Logic ---
    const openFilters = () => {
        filterPanel.classList.add('open');
        pageOverlay.classList.add('active');
    };

    const closeFilters = () => {
        filterPanel.classList.remove('open');
        pageOverlay.classList.remove('active');
    };

    filterBtn.addEventListener('click', openFilters);
    closeFilterBtn.addEventListener('click', () => {
        applyAllFilters();
        closeFilters();
    });
    pageOverlay.addEventListener('click', closeFilters);

    // Filter Chips Selection behavior
    const filterChips = document.querySelectorAll('.chip');
    let selectedChipsCount = 0;
    
    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            chip.classList.toggle('selected');
            
            // Update badge count
            selectedChipsCount = document.querySelectorAll('.chip.selected').length;
            const badge = document.getElementById('filterCount');
            if(selectedChipsCount > 0) {
                badge.textContent = selectedChipsCount;
                badge.classList.remove('hidden');
                filterBtn.style.backgroundColor = 'var(--clr-sage-light)';
            } else {
                badge.classList.add('hidden');
                filterBtn.style.backgroundColor = 'var(--clr-surface)';
            }
        });
    });

    // Clear filters
    document.getElementById('clearFilters').addEventListener('click', () => {
        filterChips.forEach(c => c.classList.remove('selected'));
        document.getElementById('filterCount').classList.add('hidden');
        filterBtn.style.backgroundColor = 'var(--clr-surface)';
        document.getElementById('researchToggle').checked = false;
        document.getElementById('regionSelect').value = 'all';
        applyAllFilters(); // Reset view
    });

    // Try broader filter button from empty state
    document.getElementById('btnResetFilters').addEventListener('click', () => {
        document.getElementById('clearFilters').click();
    });

});
