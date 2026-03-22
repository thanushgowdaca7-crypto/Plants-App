let journalEntries = [
    {
        id: 101,
        date: "2024-03-15",
        plantName: "Tulsi",
        sciName: "Ocimum tenuiflorum",
        system: "Ayurveda",
        img: "https://images.unsplash.com/photo-1610488059868-8de1b31526de?w=200",
        note: "Added fresh leaves to my morning tea. Really helps clear up my congestion and breathing.",
        tags: ["Immunity", "Energy"]
    },
    {
        id: 102,
        date: "2024-03-18",
        plantName: "Keezhanelli",
        sciName: "Phyllanthus niruri",
        system: "Siddha",
        img: "https://images.unsplash.com/photo-1593972410141-862ad0abf195?w=200",
        note: "Preparing the kwath (decoction) as a liver tonic. Tastes bitter but feeling cleansed.",
        tags: ["Detox"]
    },
    {
        id: 103,
        date: "2024-03-20",
        plantName: "Saffron",
        sciName: "Crocus sativus",
        system: "Unani",
        img: "https://images.unsplash.com/photo-1620593441584-3b246ce073fb?w=200",
        note: "Used 3 strands in warm milk tonight. Instantly elevated mood and promoted very deep sleep.",
        tags: ["Calm", "Relief"]
    }
];

document.addEventListener('DOMContentLoaded', () => {

    const entryList = document.getElementById('entryList');
    const entryCountLabel = document.getElementById('entryCountLabel');
    const emptyState = document.getElementById('emptyState');
    
    // UI Elements
    const btnFilterMenu = document.getElementById('btnFilterMenu');
    const filterPills = document.getElementById('filterPills');
    const fabAdd = document.getElementById('fabAdd');
    const addSheet = document.getElementById('addSheet');
    const sheetOverlay = document.getElementById('sheetOverlay');
    const btnCloseSheet = document.getElementById('btnCloseSheet');
    const btnSaveEntry = document.getElementById('btnSaveEntry');
    const wTags = document.querySelectorAll('.w-tag');

    // Render Timeline
    const renderEntries = () => {
        if(journalEntries.length === 0) {
            entryList.innerHTML = '';
            emptyState.classList.remove('hidden');
            entryCountLabel.textContent = `0 Entries`;
            return;
        }
        
        emptyState.classList.add('hidden');
        entryCountLabel.textContent = `${journalEntries.length} Entries`;
        
        entryList.innerHTML = journalEntries.map(e => `
            <div class="entry-card-wrapper" data-id="${e.id}">
                <div class="delete-action-bg">
                    <span class="material-icons-round">delete_outline</span> Delete
                </div>
                <div class="entry-card" draggable="true">
                    <div class="e-head">
                        <div class="e-date"><span class="material-icons-round">calendar_today</span> ${e.date}</div>
                        <span class="sys-tag">${e.system}</span>
                    </div>
                    <div class="e-body">
                        <div class="e-thumb" style="background-image: url('${e.img}')"></div>
                        <div class="e-content">
                            <h4>${e.name || e.plantName}</h4>
                            <p>${e.note}</p>
                            ${e.tags.map(t => `<span class="wellness-tag-small">${t}</span>`).join(' ')}
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        attachSwipeLogic();
        attachDragAndDropLogic();
    };

    // Swipe to Delete Mobile Hook Polyfill
    const attachSwipeLogic = () => {
        const cards = document.querySelectorAll('.entry-card');
        cards.forEach(card => {
            let startX = 0, currentX = 0;
            card.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, {passive: true});
            card.addEventListener('touchmove', e => {
                currentX = e.touches[0].clientX - startX;
                if(currentX < 0 && currentX > -120) {
                    card.style.transform = `translateX(${currentX}px)`;
                }
            }, {passive: true});
            card.addEventListener('touchend', () => {
                if(currentX < -80) {
                    // Swiped far enough
                    card.style.transform = `translateX(-100%)`;
                    setTimeout(() => {
                        const id = parseInt(card.parentElement.getAttribute('data-id'));
                        journalEntries = journalEntries.filter(i => i.id !== id);
                        renderEntries();
                    }, 300);
                } else {
                    // Snap back
                    card.style.transform = `translateX(0)`;
                }
            });
        });
    };

    // HTML5 Drag and Drop into Collections 
    const attachDragAndDropLogic = () => {
        const cards = document.querySelectorAll('.entry-card');
        const folders = document.querySelectorAll('.folder-card:not(.add-folder)');

        cards.forEach(card => {
            card.addEventListener('dragstart', (e) => {
                card.classList.add('dragging');
                // Standard data transfer
                e.dataTransfer.setData('text/plain', card.parentElement.getAttribute('data-id'));
            });
            card.addEventListener('dragend', () => {
                card.classList.remove('dragging');
            });
        });

        folders.forEach(folder => {
            folder.addEventListener('dragover', (e) => {
                e.preventDefault(); // Allows dropping
                folder.classList.add('drag-over');
            });
            folder.addEventListener('dragleave', () => {
                folder.classList.remove('drag-over');
            });
            folder.addEventListener('drop', (e) => {
                e.preventDefault();
                folder.classList.remove('drag-over');
                const dragId = e.dataTransfer.getData('text/plain');
                console.log(`Moved item ${dragId} to folder ${folder.getAttribute('data-folder')}`);
                alert("Moved to collection!");
                // In production, update record array and API
            });
        });
    };

    // Filter Menu Toggle
    btnFilterMenu.addEventListener('click', () => {
        filterPills.classList.toggle('show');
    });

    // Wellness Tags Toggling
    wTags.forEach(t => {
        t.addEventListener('click', () => t.classList.toggle('active'));
    });

    // Open Add Sheet
    const openSheet = () => {
        sheetOverlay.classList.add('show');
        addSheet.classList.add('open');
    };
    
    const closeSheet = () => {
        sheetOverlay.classList.remove('show');
        addSheet.classList.remove('open');
    };

    fabAdd.addEventListener('click', openSheet);
    btnCloseSheet.addEventListener('click', closeSheet);
    sheetOverlay.addEventListener('click', closeSheet);

    // Save Entry Mock
    btnSaveEntry.addEventListener('click', () => {
        const text = document.querySelector('textarea').value || "No note added";
        const newId = Date.now();
        const activeTags = Array.from(document.querySelectorAll('.w-tag.active')).map(t => t.textContent);
        
        journalEntries.unshift({
            id: newId,
            date: new Date().toISOString().split('T')[0],
            plantName: document.getElementById('plantSelectInput').value || "Unknown Plant",
            sciName: "Custom",
            system: "Custom",
            img: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e736?w=200",
            note: text,
            tags: activeTags
        });
        
        renderEntries();
        closeSheet();
        document.querySelector('textarea').value = '';
    });

    // Initial render
    renderEntries();
});
