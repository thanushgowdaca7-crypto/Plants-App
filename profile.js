// User Settings Logic
document.addEventListener('DOMContentLoaded', () => {

    // Language changing logic mock
    const langPref = document.getElementById('langPref');
    langPref.addEventListener('change', (e) => {
        alert(`Language changed to ${e.target.options[e.target.selectedIndex].text}`);
        // In real app, we would load i18n JSON resource and replace DOM elements
    });

    // Preferred AYUSH System override mock
    const sysPref = document.getElementById('sysPref');
    sysPref.addEventListener('change', (e) => {
        const val = e.target.value;
        const name = e.target.options[e.target.selectedIndex].text;
        alert(`Your dashboard will now prioritize ${name} plants and methodologies.`);
        // In real app: Store in localstorage and read on home.js
        window.localStorage.setItem('vana_sys_pref', val);
    });
    
    // Read persisted preference to reflect in dropdown
    const savedSys = window.localStorage.getItem('vana_sys_pref');
    if(savedSys) {
        sysPref.value = savedSys;
    }

    // Sign out interaction
    document.getElementById('btnSignout').addEventListener('click', () => {
        if(confirm("Are you sure you want to sign out of VanaVaidya?")) {
            // Usually redirect to Onboarding/Login page
            alert("Signed out successfully. Returning to Intro...");
            // window.location.href = "index.html"; 
        }
    });

    // Edit Profile Logic
    const btnEditProfile = document.getElementById('btnEditProfile');
    const editSheetOverlay = document.getElementById('editSheetOverlay');
    const editSheet = document.getElementById('editSheet');
    const btnCloseEditSheet = document.getElementById('btnCloseEditSheet');
    const btnSaveProfile = document.getElementById('btnSaveProfile');
    const displayName = document.getElementById('displayName');
    const displayBio = document.getElementById('displayBio');
    const displayInitial = document.getElementById('displayInitial');
    const editNameInput = document.getElementById('editNameInput');
    const editBioInput = document.getElementById('editBioInput');

    const openEditSheet = () => {
        editNameInput.value = displayName.textContent;
        editBioInput.value = displayBio.textContent;
        editSheetOverlay.classList.add('show');
        editSheet.classList.add('open');
    };
    const closeEditSheet = () => {
        editSheetOverlay.classList.remove('show');
        editSheet.classList.remove('open');
    };

    btnEditProfile.addEventListener('click', openEditSheet);
    btnCloseEditSheet.addEventListener('click', closeEditSheet);
    editSheetOverlay.addEventListener('click', closeEditSheet);

    btnSaveProfile.addEventListener('click', () => {
        const newName = editNameInput.value.trim() || 'User';
        displayName.textContent = newName;
        displayBio.textContent = editBioInput.value.trim() || 'Explorer';
        displayInitial.textContent = newName.charAt(0).toUpperCase();
        
        // Update global localstorage memory mock
        window.localStorage.setItem('vana_user_name', newName);
        window.localStorage.setItem('vana_user_bio', displayBio.textContent);
        
        closeEditSheet();
    });

    // Hydrate Mock DB on mount
    const savedName = window.localStorage.getItem('vana_user_name');
    const savedBio = window.localStorage.getItem('vana_user_bio');
    if(savedName) {
        displayName.textContent = savedName;
        displayInitial.textContent = savedName.charAt(0).toUpperCase();
    }
    if(savedBio) {
        displayBio.textContent = savedBio;
    }
});
