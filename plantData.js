const plantsDb = {
    "Ashwagandha": {
        title: "Ashwagandha",
        ayushName: "अश्वगंधा (Ayur) · அமுக்கரா (Siddha)",
        scientificName: "Withania somnifera",
        system: "Ayurveda",
        family: "Solanaceae",
        iucn: "Least Concern",
        overview: {
            desc: "A small woody shrub or herb that grows about 35-75 cm tall. It has elliptical green leaves and small, bell-shaped green flowers that turn into orange-red berries. The roots are the primary medicinal part, possessing a characteristic 'horse-like' smell.",
            habitat: "Native to dry regions of India, the Middle East, and parts of Africa. Widely cultivated in Madhya Pradesh, Punjab, Gujarat, and Rajasthan in well-drained, sandy loam soils.",
            parts: ["Root (Primary)", "Leaves", "Berries"]
        },
        medicinal: {
            properties: "Rasa: Bitter, astringent, sweet | Virya: Hot (Ushna) | Dosha: Balances Vata & Kapha",
            uses: [
                { icon: "psychology", condition: "Stress & Anxiety", desc: "An adaptogen that reduces cortisol levels, mitigating chronic stress and anxiety." },
                { icon: "bolt", condition: "Vitality & Stamina", desc: "Improves energy, muscle strength, and cardiovascular endurance." },
                { icon: "nightlight", condition: "Sleep Disorders", desc: "The 'somnifera' part of its name translates to 'sleep-inducing'. Helps improve sleep quality." },
                { icon: "self_improvement", condition: "Joint Health", desc: "Anti-inflammatory properties help soothe arthritis and joint pains." }
            ],
            shloka: "Listed as an elite Rasayana (rejuvenating tonic).",
            reference: "Charaka Samhita, Chikitsa Sthana",
            warning: "May cause drowsiness. Should be used with caution during pregnancy and by those with hyperthyroidism."
        },
        preparations: [
            { icon: "spa", name: "Ashwagandha Churna", desc: "Root powder traditionally taken with warm milk and honey.", dosage: "3-6 grams per day." },
            { icon: "medication_liquid", name: "Ashwagandharishta", desc: "Fermented liquid preparation targeting neurological and digestive issues.", dosage: "15-30 ml mixed with equal water after meals." }
        ],
        science: [
            { compound: "Withanolides", action: "Main active steroidal lactones responsible for anti-stress and anti-inflammatory activity." },
            { compound: "Withaferin A", action: "Shows potent anti-tumor and antioxidant properties in lab studies." }
        ],
        trials: [
            { title: "Efficacy in reducing stress and anxiety", source: "Indian Journal of Psychological Medicine (2012)" },
            { title: "Effects on muscle mass and strength", source: "Journal of the International Society of Sports Nutrition (2015)" }
        ],
        gallery: [
            { url: "images/ashwagandha-1.png", caption: "Fresh Leaves & Berries" },
            { url: "images/ashwagandha-2.png", caption: "Dried Roots & Powder" },
            { url: "images/ashwagandha-3.jpg", caption: "Plant in Nature" },
            { url: "images/ashwagandha-4.png", caption: "Zinga Vita Capsules" }
        ]
    },
    "Brahmi": {
        title: "Brahmi",
        ayushName: "ब्राह्मी (Ayur) · நீர்பிரமி (Siddha)",
        scientificName: "Bacopa monnieri",
        system: "Ayurveda",
        family: "Plantaginaceae",
        iucn: "Least Concern",
        overview: {
            desc: "A succulent creeping herb that forms mats in muddy substrates. It features small (8–12 mm) oblong leaves arranged alternately on creeping stems, and small white or pale purple flowers with 5 petals that bloom year-round in wet conditions.",
            habitat: "Native to the wetlands of UP, Bihar, Punjab, Kerala, and pantropical regions globally. It thrives in marshy land, stream banks, and shallow ponds.",
            parts: ["Whole aerial herb"]
        },
        medicinal: {
            properties: "Rasa: Bitter, astringent, sweet | Virya: Cold (Sheeta) | Dosha: Balances Vata & Pitta",
            uses: [
                { icon: "psychology", condition: "Memory & Learning", desc: "Enhances memory consolidation and recall speed; studied in ADHD and age-related cognitive decline." },
                { icon: "self_improvement", condition: "Anxiety & Stress", desc: "Reduces anxiety without sedation; lowers salivary cortisol; comparable to lorazepam in animal models." },
                { icon: "health_and_safety", condition: "Neuroprotection", desc: "Reduces beta-amyloid deposition; protects neurons from oxidative damage in Alzheimer's models." },
                { icon: "bolt", condition: "Epilepsy", desc: "Anticonvulsant; used adjunctively in childhood epilepsy to reduce seizure frequency." }
            ],
            shloka: "Listed as Medhya Rasayana (intellect promoter).",
            reference: "Charaka Samhita, Chikitsa Sthana Ch.10",
            warning: "Take with food — causes nausea and cramping on empty stomach. May slow heart rate; avoid in bradycardia."
        },
        preparations: [
            { icon: "blender", name: "Brahmi Ghrita", desc: "Medicated ghee; primary formulation for epilepsy, insanity, mental disorders.", dosage: "As prescribed by physician." },
            { icon: "medication_liquid", name: "Saraswatarishta", desc: "Fermented herbal tonic; cognitive support, anxiety, speech development in children.", dosage: "15-20 ml twice daily." },
            { icon: "spa", name: "Brahmi Churna / Extract", desc: "Classical memory tonic.", dosage: "500 mg–1 g Churna with warm milk at bedtime, or 300 mg Standardised Extract." },
            { icon: "water_drop", name: "Brahmi Oil", desc: "Scalp application for hair growth, stress relief, and improved sleep.", dosage: "Topical application." }
        ],
        science: [
            { compound: "Bacoside A & B", action: "Primary nootropic compounds; enhance synaptic plasticity and ACh signalling." },
            { compound: "Bacosaponins A–E", action: "Anti-anxiety, anti-epileptic, antioxidant." },
            { compound: "Betulinic acid", action: "Anti-tumour, anti-inflammatory, anti-HIV." },
            { compound: "Luteolin", action: "Flavonoid; neuroprotective and anti-inflammatory." }
        ],
        trials: [
            { title: "Improved memory in healthy adults over 12 weeks", source: "Neuropsychopharmacology (2002) - Double-blind RCT" },
            { title: "Bacosides and acetylcholinesterase inhibition review", source: "Journal of Ethnopharmacology (2014)" }
        ],
        gallery: [
            { url: "images/brahmi-1.jpg", caption: "Live Plant (Creeping)" },
            { url: "images/brahmi-2.png", caption: "Live Plant (Potted)" },
            { url: "images/brahmi-3.png", caption: "Dried Forms" },
            { url: "images/brahmi-4.jpg", caption: "Standardised Extract (Churna)" }
        ]
    },
    "Aloe Vera": {
        title: "Aloe Vera",
        ayushName: "घृतकुमारी (Ayur) · கற்றாழை (Siddha)",
        scientificName: "Aloe barbadensis",
        system: "Yoga & Naturopathy",
        family: "Asphodelaceae",
        iucn: "Least Concern",
        overview: {
            desc: "Stemless succulent perennial forming a rosette. Leaves are fleshy, lance-shaped with serrated margins, containing clear mucilaginous inner pulp and a yellow bitter latex layer beneath the skin.",
            habitat: "Native to Arabian Peninsula, naturalized worldwide. Thrives in dry, semi-arid zones like Rajasthan and Gujarat in sandy, well-drained soils.",
            parts: ["Inner Leaf Gel", "Outer Leaf Latex (Caution)"]
        },
        medicinal: {
            properties: "Rasa: Bitter, sweet | Virya: Cold (Sheeta) | Dosha: Tridoshahara (Balances all doshas, especially Pitta)",
            uses: [
                { icon: "healing", condition: "Wound & Burn Healing", desc: "Accelerates epidermal repair; reduces healing time in 1st & 2nd degree burns by ~9 days." },
                { icon: "face", condition: "Skin Conditions", desc: "Treats eczema, psoriasis, acne; reduces SCORAD index." },
                { icon: "local_dining", condition: "Digestive & Detox", desc: "Gel soothes gastric ulcers and IBS. Supports liver enzymatic detox." },
                { icon: "water_drop", condition: "Diabetes", desc: "Lowers fasting blood glucose and HbA1c in type-2 diabetes." }
            ],
            shloka: "Ghritkumari listed as Rasayana and Pittahara.",
            reference: "Ashtanga Hridayam, Sutrasthana Ch.6",
            warning: "Latex (yellow layer) is a potent stimulant laxative — avoid in pregnancy, IBD, kidney disease. Inner gel is generally safe."
        },
        preparations: [
            { icon: "spa", name: "Fresh Gel (Topical)", desc: "Direct application for burns, wounds, acne, sunburn; most potent form.", dosage: "Apply liberally as needed." },
            { icon: "local_drink", name: "Aloe Juice (Internal)", desc: "Fresh inner gel juice; gut healing, detox.", dosage: "30–60 ml before meals." },
            { icon: "medication_liquid", name: "Kumaryasava", desc: "Classical fermented tonic; liver disorders, gynaecological conditions.", dosage: "15-20 ml twice a day." }
        ],
        science: [
            { compound: "Acemannan", action: "Primary immunomodulating polysaccharide; antiviral, wound healing." },
            { compound: "Aloin (Barbaloin)", action: "Anthraquinone; strong laxative found in latex only." },
            { compound: "Aloesin", action: "Inhibits melanin synthesis; skin lightening." }
        ],
        trials: [
            { title: "Meta-analysis: Aloe vera vs silver sulfadiazine in burns", source: "Burns Journal (2007) - Elsevier" },
            { title: "Aloe vera in type-2 diabetes management", source: "Journal of Research in Medical Sciences (2013)" }
        ],
        gallery: [
            { url: "images/aloe-1.jpg", caption: "Live Plant" },
            { url: "images/aloe-2.jpg", caption: "Aloe Vera Illustration" },
            { url: "images/aloe-3.png", caption: "Fresh Inner Gel" },
            { url: "images/aloe-4.jpg", caption: "Prepared Juice" }
        ]
    },
    "Saffron": {
        title: "Saffron",
        ayushName: "कुंकुम (Ayur) · زعفران (Unani)",
        scientificName: "Crocus sativus",
        system: "Unani",
        family: "Iridaceae",
        iucn: "Cultivated Only",
        overview: {
            desc: "Perennial corm-forming herb that produces lilac flowers before leaves. The vivid crimson stigmas (3 per flower) are harvested by hand at dawn. It takes ~150 flowers to yield 1 gram of the dried spice.",
            habitat: "Requires Mediterranean climate, cool winters, and well-drained calcareous soil. Primarily sourced from Kashmir, Iran, and Spain.",
            parts: ["Dried Stigmas (Threads)"]
        },
        medicinal: {
            properties: "Rasa: Bitter, pungent | Virya: Hot (Ushna) | Balances Vata & Kapha",
            uses: [
                { icon: "mood", condition: "Antidepressant", desc: "Comparable to fluoxetine (Prozac) in mild-moderate depression across RCTs." },
                { icon: "spa", condition: "PMS & Dysmenorrhoea", desc: "Reduces PMS severity by ~50%; lowers cortisol; improves pain and mood." },
                { icon: "face", condition: "Skin Glow & Tone", desc: "Inhibits tyrosinase; reduces hyperpigmentation and melasma." },
                { icon: "visibility", condition: "Vision Protection", desc: "Crocin improves retinal function in age-related macular degeneration (AMD)." }
            ],
            shloka: "Classified as Mufarreh (cardiac tonic) and Muqawwi-e-Dimagh (brain tonic).",
            reference: "Makhzan-al-Adwiya (Unani Materia Medica)",
            warning: "Doses >5 g/day can be toxic. Avoid in pregnancy at therapeutic doses (abortifacient)."
        },
        preparations: [
            { icon: "local_cafe", name: "Kesar Milk / Zafrani Chai", desc: "Daily tonic for mood, skin, sleep, and respiratory support.", dosage: "2–4 strands (approx 30mg) in warm milk or tea." },
            { icon: "water_drop", name: "Kumkumadi Taila", desc: "Ayurvedic facial oil with saffron base; skin brightening.", dosage: "Topical application." },
            { icon: "medication", name: "Itrifal Zafrani", desc: "Classical Unani compound; brain and cardiac tonic.", dosage: "As prescribed." }
        ],
        science: [
            { compound: "Crocin", action: "Carotenoid glycoside; antidepressant, neuroprotective, anti-tumour." },
            { compound: "Safranal", action: "Volatile aromatic compound giving scent; anxiolytic, anticonvulsant." },
            { compound: "Picrocrocin", action: "Bitter glycoside; antioxidant, cytotoxic to cancer cells." }
        ],
        trials: [
            { title: "Saffron vs fluoxetine in major depression", source: "Human Psychopharmacology (2005) - RCT" },
            { title: "Saffron in Alzheimer's disease: 22-week trial", source: "Journal of Psychopharmacology (2014)" }
        ],
        gallery: [
            { url: "images/saffron-1.jpg", caption: "Crocus sativus Flowers" },
            { url: "images/saffron-2.png", caption: "Saffron Threads in Spoon" },
            { url: "images/saffron-3.jpg", caption: "Dried Threads" },
            { url: "images/saffron-4.png", caption: "Prepared Extract / Kesar Milk" }
        ]
    },
    "Keezhanelli": {
        title: "Keezhanelli",
        ayushName: "கீழாநெல்லி (Siddha) · भूम्यामलकी (Ayur)",
        scientificName: "Phyllanthus niruri",
        system: "Siddha",
        family: "Phyllanthaceae",
        iucn: "Least Concern",
        overview: {
            desc: "Small annual herb (30–60 cm) with delicate feathery branches. The tiny spherical fruit capsules are uniquely positioned underneath the leaves, giving it the name 'Keezhanelli' (below-fruit).",
            habitat: "Widespread pantropical weed found extensively in Tamil Nadu, Kerala, and across moist tropical regions and disturbed soils.",
            parts: ["Whole plant (Leaves, Roots, Stem, Seeds)"]
        },
        medicinal: {
            properties: "Rasa: Bitter, astringent | Virya: Cold (Sheeta) | Pacifies Pitta & Kapha",
            uses: [
                { icon: "health_and_safety", condition: "Hepatoprotective (Liver)", desc: "Reduces ALT/AST liver enzymes; protects against damage; widely used in Hepatitis B & C." },
                { icon: "water_drop", condition: "Kidney Stones", desc: "Breaks down calcium oxalate crystals; relaxes ureteral smooth muscle; acts as a diuretic, famously named 'Stonebreaker'." },
                { icon: "monitor_weight", condition: "Antidiabetic", desc: "Inhibits alpha-glucosidase; lowers postprandial glucose spikes." },
                { icon: "coronavirus", condition: "Antiviral & Antimalarial", desc: "Active against HBV, HIV, HSV; inhibits viral replication enzymes." }
            ],
            shloka: "Classified under Pittaham (liver disorder) remedies.",
            reference: "Siddha Materia Medica",
            warning: "Avoid in pregnancy (uterine stimulant). May cause hypoglycemia with diabetic meds. Use with caution in severe kidney impairment."
        },
        preparations: [
            { icon: "emoji_food_beverage", name: "Keezhanelli Kwath", desc: "Whole plant decoction; primary Siddha liver tonic.", dosage: "30–50 ml twice daily." },
            { icon: "spa", name: "Fresh Plant Juice / Churna", desc: "For kidney stones, liver detox, and jaundice.", dosage: "10-20 ml juice or 3-5g powder." },
            { icon: "medication", name: "Phyllanthus Extract Caps", desc: "Standardised extract for Hepatitis B viral load reduction.", dosage: "250–500 mg three times daily for 3 months." }
        ],
        science: [
            { compound: "Phyllanthin", action: "Primary hepatoprotective lignan; anti-HBV, antioxidant." },
            { compound: "Geraniin", action: "Ellagitannin; antiviral, potent antioxidant." },
            { compound: "Niranthin", action: "Antimalarial, anti-HIV lignan." }
        ],
        trials: [
            { title: "P. niruri clears HBsAg in chronic HBV carriers", source: "Lancet (1988) - Pilot study" },
            { title: "Phyllanthus niruri in urolithiasis (kidney stones)", source: "Journal of Urology (2010)" }
        ],
        gallery: [
            { url: "images/keezhanelli-1.jpg", caption: "Live Herb (Leaves & Seeds)" },
            { url: "images/keezhanelli-2.png", caption: "Dried Stems and Roots" },
            { url: "images/keezhanelli-3.png", caption: "Keezhanelli Powder" },
            { url: "images/keezhanelli-4.jpg", caption: "Plant Macro Shot" }
        ]
    },
    "Arnica": {
        title: "Arnica",
        ayushName: "अर्निका (Hindi) · Arnica montana (Homoeo)",
        scientificName: "Arnica montana",
        system: "Homeopathy",
        family: "Asteraceae",
        iucn: "Vulnerable",
        overview: {
            desc: "Perennial herb with bright golden-yellow daisy-like flower heads (6-8cm). It forms a basal rosette of hairy leaves. The root rhizome is primarily used for homeopathic mother tinctures.",
            habitat: "Native to the European Alps and Carpathians in sub-alpine meadows and acidic soils. Cultivated in Himachal Pradesh for homeopathic supply.",
            parts: ["Flower heads", "Roots (Homeopathic only)"]
        },
        medicinal: {
            properties: "Potency: 6C, 30C, 200C | Miasm: Psoric | Primary Action: Trauma, shock",
            uses: [
                { icon: "personal_injury", condition: "Bruising & Trauma", desc: "Reduces bruise resolution time; effective for post-surgical bruising and swelling." },
                { icon: "fitness_center", condition: "Muscle Soreness", desc: "Reduces delayed onset muscle soreness (DOMS) in athletes." },
                { icon: "psychology", condition: "Concussion & Shock", desc: "Homeopathic first-aid for head trauma, shock, fear, and psychological aftermath." },
                { icon: "accessibility_new", condition: "Joint Pain", desc: "Effective in knee osteoarthritis pain; comparable to ibuprofen gel in trials." }
            ],
            shloka: "Keynote Symptom: 'Everything feels bruised; bed feels too hard; patient says nothing is wrong'.",
            reference: "Homeopathic Pharmacopoeia of India (HPI)",
            warning: "NEVER ingest undiluted herbal arnica (highly toxic). Topical use on unbroken skin only. Homeopathic potencies (30C+) are safe internally."
        },
        preparations: [
            { icon: "medication", name: "Arnica 30C / 200C", desc: "Homeopathic pellets for internal use targeting trauma, shock, soreness.", dosage: "2-3 pellets sublingually, up to 3x/day." },
            { icon: "healing", name: "Arnica Gel / Cream", desc: "Extract for bruises and sprains.", dosage: "Apply 3-4 times daily to unbroken skin only." },
            { icon: "water_drop", name: "Arnica Oil", desc: "Massage therapy for arthritis and sore muscles.", dosage: "Topical massage." }
        ],
        science: [
            { compound: "Helenalin", action: "Sesquiterpene lactone; anti-inflammatory (NF-κB inhibitor); highly toxic internally." },
            { compound: "Thymol", action: "Essential oil component; antiseptic, antifungal." },
            { compound: "Isoquercitrin", action: "Flavonoid; antioxidant, antiplatelet." }
        ],
        trials: [
            { title: "Arnica gel vs ibuprofen gel in knee osteoarthritis", source: "Rheumatology (2002) - RCT" },
            { title: "Topical arnica for bruise resolution", source: "British Journal of Dermatology (2007) - Double-blind trial" }
        ],
        gallery: [
            { url: "images/arnica-1.jpg", caption: "Flowering Plant" },
            { url: "images/arnica-2.jpg", caption: "Flower Heads" },
            { url: "images/arnica-3.png", caption: "Roots & Rhizomes" },
            { url: "images/arnica-4.png", caption: "Homeopathic Tablets" }
        ]
    },
    "Neem": {
        title: "Neem",
        ayushName: "निम्ब (Ayur) · வேம்பு (Siddha)",
        scientificName: "Azadirachta indica",
        system: "Ayurveda",
        family: "Meliaceae",
        iucn: "Least Concern",
        overview: {
            desc: "Fast-growing evergreen tree with a broad crown, reaching up to 20 meters. Features deeply furrowed, intensely bitter bark and small white fragrant flowers. The olive-like fruit seeds yield potent neem oil.",
            habitat: "Native to the Indian subcontinent and highly drought-resistant. Thrives in dry tropical/subtropical zones and poor soils.",
            parts: ["Leaves", "Bark", "Seeds", "Oil", "Flowers"]
        },
        medicinal: {
            properties: "Rasa: Bitter (Tikta) | Virya: Cold (Sheeta) | Dosha: Pacifies Kapha & Pitta",
            uses: [
                { icon: "coronavirus", condition: "Broad-Spectrum Antimicrobial", desc: "Active against 40+ bacteria including MRSA. Potent antifungal and antiviral." },
                { icon: "face", condition: "Skin & Blood Purification", desc: "Classical Rakta-shodhaka. Treats acne, eczema, psoriasis, scabies, ringworm, lice." },
                { icon: "emoji_nature", condition: "Natural Pesticide", desc: "Azadirachtin disrupts insect moulting hormones; leading safe biopesticide." },
                { icon: "medication", condition: "Diabetes & Dental", desc: "Twig datun prevents plaque. Lowers blood glucose and enhances insulin receptor sensitivity." }
            ],
            shloka: "Listed in Krimighna mahakashaya (anti-parasitic group).",
            reference: "Charaka Samhita, Sutrasthana Ch.4",
            warning: "Neem SEED OIL is highly toxic if ingested—never consume internally. Avoid in pregnancy (abortifacient). Prolonged internal use >12 weeks not recommended without supervision."
        },
        preparations: [
            { icon: "local_drink", name: "Neem Kwath / Churna", desc: "Decoction or powder for skin diseases, fever, liver support, purification.", dosage: "30-50 ml decoction or 1-3g powder." },
            { icon: "water_drop", name: "Neem Oil (Topical)", desc: "Cold-pressed seed oil for scabies, fungal infections, lice.", dosage: "Topical application only." },
            { icon: "face", name: "Nimbarishta", desc: "Fermented tonic for skin diseases and liver disorders.", dosage: "15-20 ml twice daily." }
        ],
        science: [
            { compound: "Azadirachtin", action: "Primary limonoid; potent insect antifeedant and endocrine disruptor." },
            { compound: "Nimbidin", action: "Most abundant bitter compound; antibacterial, anti-ulcer, anti-arthritic." },
            { compound: "Nimbin", action: "Anti-inflammatory, antipyretic, antifungal, spermicidal." }
        ],
        trials: [
            { title: "Neem vs MRSA: MIC and bactericidal activity", source: "Journal of Ethnopharmacology (2018)" },
            { title: "WHO Monographs on Selected Medicinal Plants", source: "Vol.4 — Folium Azadirachtae" }
        ],
        gallery: [
            { url: "images/neem-1.png", caption: "Neem Tree" },
            { url: "images/neem-2.jpg", caption: "Leaves & Flowers" },
            { url: "images/neem-3.png", caption: "Leaves & Bark" },
            { url: "images/neem-4.jpg", caption: "Neem Oil" }
        ]
    }
};
