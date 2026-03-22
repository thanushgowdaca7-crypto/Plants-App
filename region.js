const zonesData = {
    "zone-himalaya": {
        name: "Himalayan Region",
        climate: "Sub-alpine & Tundra • High Altitude",
        color: "#4a7c59",
        count: 125, endemic: 48,
        flora: [
            { name: "Kutki", sci: "Picrorhiza kurroa", img: "https://images.unsplash.com/photo-1596728036151-24ff4334f590?w=100" },
            { name: "Jatamansi", sci: "Nardostachys jatamansi", img: "https://images.unsplash.com/photo-1593972410141-862ad0abf195?w=100" },
            { name: "Pashanbheda", sci: "Bergenia ligulata", img: "https://images.unsplash.com/photo-1610488059868-8de1b31526de?w=100" }
        ]
    },
    "zone-thar": {
        name: "Thar Desert",
        climate: "Arid & Semi-Arid • High Heat",
        color: "#e9c46a",
        count: 85, endemic: 14,
        flora: [
            { name: "Aloe Vera", sci: "Aloe barbadensis", img: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=100" },
            { name: "Guggul", sci: "Commiphora wightii", img: "https://images.unsplash.com/photo-1611100511877-bb8db86df314?w=100" }
        ]
    },
    "zone-northeast": {
        name: "North-East Forests",
        climate: "Tropical Rainforest • High Humidity",
        color: "#2d4a22",
        count: 210, endemic: 95,
        flora: [
            { name: "Agarwood", sci: "Aquilaria malaccensis", img: "https://images.unsplash.com/photo-1629731637788-cb94daba359d?w=100" },
            { name: "Sarpagandha", sci: "Rauvolfia serpentina", img: "https://images.unsplash.com/photo-1574512534575-b924ea11dd4f?w=100" }
        ]
    },
    "zone-deccan": {
        name: "Deccan Plateau",
        climate: "Semi-Arid & Tropical Savannah",
        color: "#d4a373",
        count: 160, endemic: 32,
        flora: [
            { name: "Neem", sci: "Azadirachta indica", img: "https://images.unsplash.com/photo-1596728036151-24ff4334f590?w=100" },
            { name: "Ashwagandha", sci: "Withania somnifera", img: "images/ashwagandha-1.png" }
        ]
    },
    "zone-ghats": {
        name: "Western Ghats",
        climate: "Tropical Monsoon • Biodiversity Hotspot",
        color: "#1b4332",
        count: 340, endemic: 185,
        flora: [
            { name: "Black Pepper", sci: "Piper nigrum", img: "https://images.unsplash.com/photo-1620593441584-3b246ce073fb?w=100" },
            { name: "Cardamom", sci: "Elettaria cardamomum", img: "https://images.unsplash.com/photo-1596484552834-6a58f0132b85?w=100" }
        ]
    },
    "zone-coastal": {
        name: "Coastal & Mangroves",
        climate: "Tropical Wet • Saline Soils",
        color: "#2a9d8f",
        count: 90, endemic: 10,
        flora: [
            { name: "Brahmi", sci: "Bacopa monnieri", img: "https://images.unsplash.com/photo-1593972410141-862ad0abf195?w=100" },
            { name: "Keezhanelli", sci: "Phyllanthus niruri", img: "https://images.unsplash.com/photo-1611100511877-bb8db86df314?w=100" }
        ]
    },
    "zone-andaman": {
        name: "Andaman & Nicobar",
        climate: "Tropical Rainforest • Isolated",
        color: "#e76f51",
        count: 145, endemic: 65,
        flora: [
            { name: "Noni", sci: "Morinda citrifolia", img: "https://images.unsplash.com/photo-1610488059868-8de1b31526de?w=100" }
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {

    const zones = document.querySelectorAll('.map-zone');
    const panel = document.getElementById('zonePanel');
    const mapHint = document.getElementById('mapHint');
    
    // Panel Elements
    const pTitle = document.getElementById('pTitle');
    const pClimate = document.getElementById('pClimate');
    const pCount = document.getElementById('pCount');
    const pEndemic = document.getElementById('pEndemic');
    const floraList = document.getElementById('floraList');
    const pBtnName = document.getElementById('pBtnName');
    const btnExploreZone = document.getElementById('btnExploreZone');
    const btnClosePanel = document.getElementById('btnClosePanel');

    // Pan constraints variables
    let currentActive = null;

    // Handle Zone Clicking
    zones.forEach(zone => {
        zone.addEventListener('click', (e) => {
            // Remove active from all
            zones.forEach(z => z.classList.remove('active'));
            
            // Add active to clicked
            zone.classList.add('active');
            mapHint.style.opacity = '0'; // Hide hint

            const data = zonesData[zone.id];
            if(data) {
                // Populate Panel
                pTitle.textContent = data.name;
                pClimate.textContent = data.climate;
                pCount.textContent = data.count + '+';
                pEndemic.textContent = data.endemic;
                pBtnName.textContent = data.name.split(' ')[0]; // short name
                
                // Populate List
                floraList.innerHTML = data.flora.map(f => `
                    <li class="flora-item">
                        <div class="flora-img" style="background-image: url('${f.img}')"></div>
                        <div class="flora-info">
                            <h5>${f.name}</h5>
                            <p>${f.sci}</p>
                        </div>
                    </li>
                `).join('');

                // Slide up/in
                panel.classList.add('open');
            }
        });
    });

    // Close Panel
    btnClosePanel.addEventListener('click', () => {
        panel.classList.remove('open');
        zones.forEach(z => z.classList.remove('active'));
        mapHint.style.opacity = '1';
    });

    // Handle Toggles & Filters
    const seasonBtns = document.querySelectorAll('.season-btn');
    seasonBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            seasonBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            // Trigger visual feedback
            panel.classList.remove('open');
            zones.forEach(z => z.classList.remove('active'));
        });
    });

    const endemismToggle = document.getElementById('endemismToggle');
    endemismToggle.addEventListener('change', () => {
        // Just standard UI feedback
        document.getElementById('globalPlantCount').textContent = endemismToggle.checked 
            ? "Viewing 200+ exclusive endemic species"
            : "Viewing 500+ medicinal plants across 7 zones";
    });

    // Navigation
    btnExploreZone.addEventListener('click', () => {
        window.location.href = "explore.html?filter=" + encodeURIComponent(pBtnName.textContent);
    });
});
