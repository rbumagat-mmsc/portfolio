
        let clickCount = 0;
        let isAnimating = false;

        function refuel() {
            if (isAnimating) return; // Locks input during sipping action
            isAnimating = true;
            clickCount++;

            const statusCard = document.getElementById('status-card');
            const battery = document.getElementById('battery');
            const statusText = document.getElementById('status-text');
            const eyeL = document.getElementById('eye-l');
            const eyeR = document.getElementById('eye-r');
            const mug = document.getElementById('mug');
            const catOverlord = new Image();
            catOverlord.src = 'overactimve.gif'

            // 1. Fire up the drinking animation
            statusCard.classList.add('drinking');
            mug.classList.add('visible');

            // 2. Wait for animation lifecycle to complete (1.2 seconds)
            setTimeout(() => {
                statusCard.classList.remove('drinking');
                mug.classList.remove('visible');
                isAnimating = false;

                // 3. Process the new state updates
                if (clickCount === 1) {
                    statusCard.classList.add('full');
                    battery.innerHTML = "🔋";
                    statusText.innerHTML = "Fully optimized. Let's code!";
                    eyeL.className = 'eye left'; // Resets to normal circular eyes
                    eyeR.className = 'eye right';
                } else if (clickCount === 2) {
                    statusCard.classList.remove('full');
                    statusCard.classList.add('hyper');
                    battery.innerHTML = "⚡";
                    statusText.innerHTML = "OVERCLOCKED. EXTREME PRODUCTIVITY!";
                    eyeL.className = 'eye left hyper';
                    eyeR.className = 'eye right hyper';
                } else {
                    statusCard.classList.remove('hyper'); // Resets to tired loop
                    battery.innerHTML = "🪫";
                    statusText.innerHTML = "Low fuel... send coffee.";
                    eyeL.className = 'eye left tired';
                    eyeR.className = 'eye right tired';
                    clickCount = 0;
                }
            }, 1200);
        }