// Mock Database of Formulation Library
const formulationDb = [
    {
        id: 1,
        name: "Triphala Churna",
        tradName: "त्रिफला चूर्ण",
        system: "Ayurveda",
        category: "Churna",
        verified: "Pharmacopoeia",
        indications: "Digestion, Constipation, Eye Health, Detoxification",
        ingredients: [
            { name: "Amla", link: "Amla" },
            { name: "Haritaki", link: "Haritaki" },
            { name: "Bibhitaki", link: "Bibhitaki" }
        ],
        dosage: { adult: "3-6g with warm water/honey at bedtime", child: "1-2g with warm water/honey" },
        reference: "Bhavaprakasha, Haritakyadi Varga / API Part-1 Vol-1",
        warning: "Avoid during severe diarrhea or dysentery. Pregnancy: Consult doctor."
    },
    {
        id: 2,
        name: "Dashamoola Kwatha",
        tradName: "दशमूल क्वाथ",
        system: "Ayurveda",
        category: "Kwath",
        verified: "AYUSH Ministry",
        indications: "Asthma, Body ache, Post-delivery weakness, Fever",
        ingredients: [
            { name: "Agnimantha", link: "Agnimantha" },
            { name: "Gokshura", link: "Gokshura" },
            { name: "Brihati", link: "Brihati" },
            { name: "Bilva", link: "Bilva" },
            { name: "+ 6 more roots", link: null }
        ],
        dosage: { adult: "40-50ml empty stomach", child: "10-20ml diluted" },
        reference: "Charaka Samhita: Sutrasthana 4/38",
        warning: null
    },
    {
        id: 3,
        name: "Amrutharishtam",
        tradName: "अमृतारिष्ट",
        system: "Ayurveda",
        category: "Asava",
        verified: "Research study",
        indications: "Chronic Fever, Immunity, Joint Pain, Malaria recovery",
        ingredients: [
            { name: "Guduchi (Amrutha)", link: "Guduchi" },
            { name: "Dashamoola", link: "Dashamoola" },
            { name: "Jaggery", link: null }
        ],
        dosage: { adult: "15-30ml with equal water after meals", child: "5-10ml with equal water" },
        reference: "Bhaishajya Ratnavali, Jvara Rogadhikara 679-681",
        warning: "Contains self-generated alcohol (≤9%). Avoid in acute gastritis."
    },
    {
        id: 4,
        name: "Khamira Gawzaban",
        tradName: "خمیرہ گاؤزبان",
        system: "Unani",
        category: "Asava",
        verified: "Pharmacopoeia",
        indications: "Palpitation, Mental Exhaustion, Memory, Weak heart",
        ingredients: [
            { name: "Gawzaban", link: "Borage" },
            { name: "Kishneez (Coriander)", link: "Coriander" },
            { name: "Abresham", link: "Silk Cocoon" }
        ],
        dosage: { adult: "5-10g with milk/water", child: "1-3g with milk" },
        reference: "National Formulary of Unani Medicine",
        warning: "Can be heavy on digestion if overdosed."
    },
    {
        id: 5,
        name: "Nilavembu Kudineer",
        tradName: "நிலவேம்பு குடிநீர்",
        system: "Siddha",
        category: "Kwath",
        verified: "Research study",
        indications: "Dengue fever, Chikungunya, Viral Fever, Body Ache",
        ingredients: [
            { name: "Nilavembu", link: "Andrographis" },
            { name: "Vettiver", link: "Vetiver" },
            { name: "Chukku", link: "Dry Ginger" },
            { name: "+ 6 herbs", link: null }
        ],
        dosage: { adult: "60ml freshly prepared decoction twice daily", child: "15-30ml twice daily" },
        reference: "Siddha Formulary of India (SFI)",
        warning: "Very bitter. Contraindicated in severe gastroesophageal reflux."
    },
    {
        id: 6,
        name: "Arnica Montana 30C",
        tradName: "Arnica",
        system: "Homeo",
        category: "Homeo",
        verified: "AYUSH Ministry",
        indications: "Physical trauma, Muscle soreness, Bruising, Post-surgery recovery",
        ingredients: [
            { name: "Arnica (Leopard's Bane)", link: "Arnica" }
        ],
        dosage: { adult: "4 pills 3x daily", child: "2 pills 3x daily" },
        reference: "Homoeopathic Pharmacopoeia of India",
        warning: "Do not apply external oil to broken skin. Pills safe internally."
    }
];

document.addEventListener('DOMContentLoaded', () => {
    
    const listEl = document.getElementById('formulationList');
    const resCount = document.getElementById('resCount');
    
    const conditionInput = document.getElementById('conditionSearch');
    const ingredientInput = document.getElementById('ingredientSearch');
    const catTabs = document.querySelectorAll('.cat-tab');
    const verPills = document.querySelectorAll('.ver-pill');

    let currentCat = "All";
    let activeVerifications = new Set();

    const renderList = () => {
        const condQuery = conditionInput.value.toLowerCase();
        const ingQuery = ingredientInput.value.toLowerCase();
        
        // Filter logic
        const filtered = formulationDb.filter(f => {
            // Category match
            if(currentCat !== "All" && f.category !== currentCat) return false;
            
            // Condition search
            if(condQuery && !f.indications.toLowerCase().includes(condQuery) && !f.name.toLowerCase().includes(condQuery)) return false;
            
            // Ingredient search
            if(ingQuery) {
                const hasIng = f.ingredients.some(i => i.name.toLowerCase().includes(ingQuery));
                if(!hasIng) return false;
            }
            
            // Verification toggle
            if(activeVerifications.size > 0 && !activeVerifications.has(f.verified)) {
                return false;
            }
            
            return true;
        });

        // Update count
        resCount.textContent = `Showing ${filtered.length} formulations`;

        if(filtered.length === 0) {
            listEl.innerHTML = `<div style="text-align:center; padding:40px 20px; color:#888;">No formulations match your precise criteria. Try broadening your filters.</div>`;
            return;
        }

        // Generate Cards
        listEl.innerHTML = filtered.map(f => {
            
            // Format Ingredients
            const ingHtml = f.ingredients.map(i => {
                if(i.link) return `<a href="plant.html?name=${encodeURIComponent(i.link)}">${i.name}</a>`;
                return `<span>${i.name}</span>`;
            }).join(', ');
            
            // Warning logic
            const warnHtml = f.warning ? `
                <div class="fc-warn">
                    <span class="material-icons-round">warning_amber</span>
                    <span>${f.warning}</span>
                </div>
            ` : '';

            // Verification HTML
            const verHtml = f.verified ? `
                <div class="fc-verified">
                    <span class="material-icons-round">verified</span> ${f.verified}
                </div>
            ` : '';

            return `
            <div class="form-card">
                <div class="fc-top">
                    <div class="fc-title-col">
                        <h3>${f.name}</h3>
                        <span class="trad">${f.tradName}</span>
                        ${verHtml}
                    </div>
                    <div class="fc-badge">${f.system}</div>
                </div>
                
                <div class="fc-ind">
                    <span class="fc-label">Treats:</span> ${f.indications}
                </div>
                
                <div class="fc-ing">
                    <span class="fc-label">Key Ingredients:</span> ${ingHtml}
                </div>
                
                <div class="fc-dos-box">
                    <div class="dos-part">
                        <span>Adult</span>
                        <span>${f.dosage.adult}</span>
                    </div>
                    <div class="dos-part">
                        <span>Child</span>
                        <span>${f.dosage.child}</span>
                    </div>
                </div>
                
                ${warnHtml}
                
                <div class="fc-ref">
                    <span class="material-icons-round">menu_book</span>
                    <span>${f.reference}</span>
                </div>
            </div>
            `;
        }).join('');
    };

    // Event Listeners
    conditionInput.addEventListener('input', renderList);
    ingredientInput.addEventListener('input', renderList);

    catTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            catTabs.forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            e.target.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            currentCat = e.target.getAttribute('data-cat');
            renderList();
        });
    });

    verPills.forEach(pill => {
        pill.addEventListener('click', (e) => {
            const ver = e.target.getAttribute('data-ver');
            if(activeVerifications.has(ver)) {
                activeVerifications.delete(ver);
                e.target.classList.remove('active');
            } else {
                activeVerifications.add(ver);
                e.target.classList.add('active');
            }
            renderList();
        });
    });

    // Initial render
    renderList();
});
