   let attempts = 0;
        let noButtonClickAttempts = 0;
        
        const funnyMessages = [
            "Coba lagi deh... 👀",
            "Yakin mau klik No? 🤨",
            "Kamu pasti salah klik kan? 😅",
            "Tombolnya kabur loh! 😏",
            "Udah deh, pilih YES aja! 💕",
            "Aku tau kamu sayang sama aku kok 🥺",
            "Come on, say YES! 💖",
            "Jangan keras kepala dong 😤",
            "Aku tunggu sampe kamu bilang YES! ⏰",
            "Tombol NO sudah tidak berlaku! ❌",
            "Ayo dong sayanggg 🥰",
            "Plis banget deh 🙏",
            "Aku janji bakal baik sama kamu 💕",
            "Kamu gabisa klik No kok 😎",
            "Udah pasrah aja deh, pilih YES! 😆"
        ];

        // Create floating hearts
        function createFloatingHeart() {
            const heart = document.createElement('div');
            heart.className = 'heart-float';
            heart.innerHTML = ['❤️', '💕', '💖', '💗', '💝'][Math.floor(Math.random() * 5)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
            heart.style.animationDelay = Math.random() * 5 + 's';
            heart.style.animationDuration = (Math.random() * 5 + 8) + 's';
            
            document.getElementById('heartsContainer').appendChild(heart);
            
            setTimeout(() => heart.remove(), 13000);
        }

        // Run away function for NO button
        function runAway() {
            const btnNo = document.getElementById('btnNo');
            const container = document.getElementById('buttonsContainer');
            const containerRect = container.getBoundingClientRect();
            
            attempts++;
            document.getElementById('attemptCounter').textContent = `Percobaan kabur: ${attempts}`;
            
            // Update funny message
            const messageIndex = Math.min(attempts - 1, funnyMessages.length - 1);
            document.getElementById('funnyMessage').textContent = funnyMessages[messageIndex];
            
            // Random position within container
            const maxX = containerRect.width - btnNo.offsetWidth;
            const maxY = containerRect.height - btnNo.offsetHeight;
            
            const randomX = Math.random() * maxX;
            const randomY = Math.random() * maxY;
            
            btnNo.style.left = randomX + 'px';
            btnNo.style.top = randomY + 'px';
            
            // Make YES button bigger after some attempts
            const btnYes = document.querySelector('.btn-yes');
            if (attempts > 3) {
                const scale = 1 + (attempts - 3) * 0.1;
                btnYes.style.transform = `scale(${Math.min(scale, 1.8)})`;
            }
            
            // After many attempts, make NO button smaller and harder to click
            if (attempts > 5) {
                const shrink = Math.max(0.4, 1 - (attempts - 5) * 0.1);
                btnNo.style.transform = `scale(${shrink})`;
            }
            
            // Change character expression
            const character = document.querySelector('.character');
            if (attempts > 8) {
                character.textContent = '😢';
            } else if (attempts > 5) {
                character.textContent = '😟';
            } else if (attempts > 2) {
                character.textContent = '🥺';
            }
        }

        // Click NO button (should be very hard to click)
        document.getElementById('btnNo').addEventListener('click', function() {
            noButtonClickAttempts++;
            if (noButtonClickAttempts >= 3) {
                // After 3 successful clicks, force to YES
                document.getElementById('funnyMessage').textContent = "Udah! Aku paksa kamu bilang YES! 💕";
                setTimeout(sayYes, 1000);
            } else {
                alert("Kamu berhasil klik! Tapi... aku gak terima jawaban NO! 😤");
                runAway();
            }
        });

        // Say YES function
        function sayYes() {
            // Hide question screen
            document.getElementById('questionScreen').style.display = 'none';
            
            // Show success screen
            document.getElementById('successScreen').style.display = 'block';
            
            // Create confetti
            createConfetti();
            
            // Play celebration
            celebrate();
        }

        // Create confetti
        function createConfetti() {
            const colors = ['#ff6b9d', '#f50057', '#ffd700', '#ff1744', '#ffb3d1'];
            
            for (let i = 0; i < 100; i++) {
                setTimeout(() => {
                    const confetti = document.createElement('div');
                    confetti.className = 'confetti';
                    confetti.style.left = Math.random() * 100 + '%';
                    confetti.style.top = -10 + 'px';
                    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                    confetti.style.width = (Math.random() * 10 + 5) + 'px';
                    confetti.style.height = (Math.random() * 10 + 5) + 'px';
                    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
                    
                    document.body.appendChild(confetti);
                    
                    setTimeout(() => confetti.remove(), 3000);
                }, i * 30);
            }
        }

        // Celebration with more hearts
        function celebrate() {
            for (let i = 0; i < 30; i++) {
                setTimeout(createFloatingHeart, i * 100);
            }
        }

        // Initial floating hearts
        setInterval(createFloatingHeart, 800);
        for (let i = 0; i < 10; i++) {
            setTimeout(createFloatingHeart, i * 300);
        }

        // Make NO button start at random position
        window.addEventListener('load', function() {
            const btnNo = document.getElementById('btnNo');
            btnNo.style.position = 'relative';
            btnNo.style.left = '0';
            btnNo.style.top = '0';
        });