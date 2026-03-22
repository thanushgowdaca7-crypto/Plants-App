document.addEventListener('DOMContentLoaded', () => {

    const cameraFeed = document.getElementById('cameraFeed');
    const cameraFallback = document.getElementById('cameraFallback');
    const cameraLayer = document.getElementById('cameraLayer');
    const focusRing = document.getElementById('focusRing');
    
    const scannerFrame = document.getElementById('scannerFrame');
    const scanLine = document.getElementById('scanLine');
    const analyzingOverlay = document.getElementById('analyzingOverlay');
    const statusBadge = document.getElementById('statusBadge');
    const statusText = document.getElementById('statusText');
    
    const shutterBtn = document.getElementById('shutterBtn');
    const resultSheet = document.getElementById('resultSheet');
    const sheetBackdrop = document.getElementById('sheetBackdrop');
    
    const matchState = document.getElementById('matchState');
    const nomatchState = document.getElementById('nomatchState');
    const btnTryAgain = document.getElementById('btnTryAgain');

    // --- 1. Camera Initialization ---
    // Attempt to request access to the rear webcam
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } } })
            .then(function(stream) {
                cameraFeed.srcObject = stream;
                cameraFeed.play().catch(e => console.warn(e));
            })
            .catch(function(err) {
                console.warn("Camera access denied or not available. Using artistic fallback. Error: ", err);
                // Hide video tag, show fallback background image
                cameraFeed.style.display = 'none';
                cameraFallback.classList.add('visible');
            });
    } else {
        cameraFeed.style.display = 'none';
        cameraFallback.classList.add('visible');
    }

    // --- 2. Tap to Focus Logic ---
    cameraLayer.addEventListener('click', (e) => {
        // Only allow manual focus when idle
        if (scannerFrame.classList.contains('active')) return;

        // Position ring
        const rect = cameraLayer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        focusRing.style.left = `${x}px`;
        focusRing.style.top = `${y}px`;
        
        // Remove and re-add class to trigger animation instantly
        focusRing.classList.remove('active');
        void focusRing.offsetWidth; // Trigger reflow
        focusRing.classList.add('active');
    });

    // --- 3. Scanning Simulation Flow ---
    
    // Allows us to randomly present a success or a failed scan layout
    let mockResultSuccess = true;

    const startScan = () => {
        // UI transitions to Detecting state
        scannerFrame.classList.add('active');
        scanLine.classList.remove('hidden');
        statusBadge.classList.add('scanning');
        statusText.textContent = "Analyzing structure...";

        // After 1.5 seconds, show analyzing spinner
        setTimeout(() => {
            scanLine.classList.add('hidden');
            analyzingOverlay.classList.remove('hidden');
            statusText.textContent = "Searching AYUSH database...";
        }, 1500);

        // After another 1.5 seconds, show result sheet
        setTimeout(() => {
            finishScan();
        }, 3000);
    };

    const finishScan = () => {
        // Reset scanner states naturally
        scannerFrame.classList.remove('active');
        analyzingOverlay.classList.add('hidden');
        statusBadge.classList.remove('scanning');
        statusText.textContent = "Point at a leaf or flower";
        
        // Populate the correct result card view
        if (mockResultSuccess) {
            matchState.classList.remove('hidden');
            nomatchState.classList.add('hidden');
        } else {
            matchState.classList.add('hidden');
            nomatchState.classList.remove('hidden');
        }
        
        // Flip the boolean for the next time to demonstrate both states
        mockResultSuccess = !mockResultSuccess;

        // Open Bottom Sheet sliding menu
        sheetBackdrop.classList.add('visible');
        resultSheet.classList.add('open');
    };

    // Users can click the shutter button explicitly
    shutterBtn.addEventListener('click', () => {
        // Simulate a flash
        const flash = document.createElement('div');
        flash.style.position = 'absolute';
        flash.style.inset = '0';
        flash.style.backgroundColor = '#fff';
        flash.style.zIndex = '999';
        flash.style.opacity = '1';
        flash.style.transition = 'opacity 0.2s';
        cameraLayer.appendChild(flash);
        setTimeout(() => flash.style.opacity = '0', 50);
        setTimeout(() => flash.remove(), 250);

        startScan();
    });

    // --- 4. Bottom Sheet Interactions ---
    const closeSheet = () => {
        sheetBackdrop.classList.remove('visible');
        resultSheet.classList.remove('open');
        
        // Wait for CSS slide down to complete before hiding internal containers
        setTimeout(() => {
            matchState.classList.add('hidden');
            nomatchState.classList.add('hidden');
        }, 400); 
    };

    sheetBackdrop.addEventListener('click', closeSheet);
    btnTryAgain.addEventListener('click', closeSheet);

    // Support swipe-down to dismiss (touch events)
    let startY = 0;
    
    resultSheet.addEventListener('touchstart', (e) => {
        startY = e.touches[0].clientY;
        resultSheet.style.transition = 'none';
    });

    resultSheet.addEventListener('touchmove', (e) => {
        const currentY = e.touches[0].clientY;
        const diffY = currentY - startY;
        
        // Only allow swiping downwards
        if (diffY > 0) {
            resultSheet.style.transform = `translateY(${diffY}px)`;
        }
    });

    resultSheet.addEventListener('touchend', (e) => {
        const endY = e.changedTouches[0].clientY;
        resultSheet.style.transition = 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)';
        
        if (endY - startY > 100) {
            // Threshold met, close sheet
            closeSheet();
            // Reset transform for next time via CSS rules implicitly after closeSheet
            setTimeout(() => { resultSheet.style.transform = ''; }, 400);
        } else {
            // Snap back up
            resultSheet.style.transform = 'translateY(0)';
        }
    });

});
