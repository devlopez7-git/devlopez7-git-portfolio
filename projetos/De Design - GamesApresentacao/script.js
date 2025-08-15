document.addEventListener('DOMContentLoaded', function () {
    const track = document.getElementById('carousel-track');
    const slides = Array.from(track.getElementsByClassName('carousel-slide'));
    const nextButton = document.getElementById('next-btn');
    const prevButton = document.getElementById('prev-btn');
    const indicatorsContainer = document.getElementById('carousel-indicators');

    let currentIndex = 0;
    const slideWidth = 100; // 100%

    // Create indicators
    slides.forEach((_, index) => {
        const indicator = document.createElement('div');
        indicator.classList.add('indicator');
        if (index === 0) indicator.classList.add('active');
        indicator.addEventListener('click', () => {
            goToSlide(index);
        });
        indicatorsContainer.appendChild(indicator);
    });

    const indicators = Array.from(indicatorsContainer.getElementsByClassName('indicator'));

    // Set initial position
    updateCarousel();

    // Event listeners
    nextButton.addEventListener('click', () => {
        if (currentIndex < slides.length - 1) {
            currentIndex++;
        } else {
            currentIndex = 0; // Loop back to first slide
        }
        updateCarousel();
        playButtonAnimation(nextButton);
    });

    prevButton.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = slides.length - 1; // Loop to last slide
        }
        updateCarousel();
        playButtonAnimation(prevButton);
    });

    // Touch events for mobile swipe
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        if (touchEndX < touchStartX - swipeThreshold) {
            // Swipe left (next)
            nextButton.click();
        } else if (touchEndX > touchStartX + swipeThreshold) {
            // Swipe right (prev)
            prevButton.click();
        }
    }

    // Auto play carousel
    let autoplayInterval = setInterval(() => {
        nextButton.click();
    }, 6000);

    // Pause autoplay on hover
    track.addEventListener('mouseenter', () => {
        clearInterval(autoplayInterval);
    });

    track.addEventListener('mouseleave', () => {
        autoplayInterval = setInterval(() => {
            nextButton.click();
        }, 6000);
    });

    // Functions
    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
    }

    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * slideWidth}%)`;

        // Update indicators
        indicators.forEach((indicator, index) => {
            if (index === currentIndex) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });

        // Add bounce animation to current slide
        slides.forEach((slide, index) => {
            if (index === currentIndex) {
                slide.style.animation = 'slide-bounce 0.5s ease';
                setTimeout(() => {
                    slide.style.animation = '';
                }, 500);
            }
        });
    }

    function playButtonAnimation(button) {
        button.style.animation = 'button-pop 0.3s ease';
        setTimeout(() => {
            button.style.animation = '';
        }, 300);
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            nextButton.click();
        } else if (e.key === 'ArrowLeft') {
            prevButton.click();
        }
    });

    // Create placeholder images for the games
    createPlaceholderImages();

    // Add confetti effect to buttons
    const playButtons = document.querySelectorAll('.btn-play');
    playButtons.forEach(button => {
        button.addEventListener('mouseenter', createConfetti);
    });
});

function createConfetti(e) {
    const button = e.target.closest('.btn-play');
    const buttonRect = button.getBoundingClientRect();

    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';

        // Random color
        const colors = ['#d99f00', '#00a3cc', '#28b8cc', '#FF61A6', '#A177FF', '#4CD964', '#FFD600'];
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

        // Position at button
        confetti.style.left = `${buttonRect.left + buttonRect.width / 2}px`;
        confetti.style.top = `${buttonRect.top + buttonRect.height / 2}px`;

        // Random animation
        const angle = Math.random() * Math.PI * 2;
        const distance = 50 + Math.random() * 50;
        const duration = 500 + Math.random() * 1000;

        confetti.animate([
            { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
            {
                transform: `translate(
            calc(-50% + ${Math.cos(angle) * distance}px), 
            calc(-50% + ${Math.sin(angle) * distance}px)
          ) scale(1)`,
                opacity: 0
            }
        ], {
            duration: duration,
            easing: 'cubic-bezier(0.1, 0.8, 0.2, 1)'
        });

        document.body.appendChild(confetti);

        // Remove after animation
        setTimeout(() => {
            document.body.removeChild(confetti);
        }, duration);
    }
}

function createPlaceholderImages() {
    // This function creates colorful, child-friendly placeholder images for the games

    const gameImages = {
        'jogo-forca': {
            color: '#FFD600',
            icon: '🎮',
            pattern: 'circles'
        },
        'caca-palavras': {
            color: '#00a3cc',
            icon: '🔍',
            pattern: 'dots'
        },
        'clique-arraste': {
            color: '#FF61A6',
            icon: '👆',
            pattern: 'zigzag'
        },
        'jogo-memoria': {
            color: '#4CD964',
            icon: '🧠',
            pattern: 'squares'
        },
        'palavras-cruzadas': {
            color: '#A177FF',
            icon: '📝',
            pattern: 'crosses'
        },
        'qual-mensagem': {
            color: '#FF9500',
            icon: '💬',
            pattern: 'waves'
        },
        'labirinto': {
            color: '#546fd9',
            icon: '🧩',
            pattern: 'maze'
        }
    };

    // Create a directory for images if it doesn't exist
    const imageElements = document.querySelectorAll('.game-image img');

    imageElements.forEach((img) => {
        const imgSrc = img.getAttribute('src');
        const gameName = imgSrc.split('/').pop().split('.')[0];
        const gameInfo = gameImages[gameName];

        if (gameInfo) {
            // Create canvas for placeholder image
            const canvas = document.createElement('canvas');
            canvas.width = 600;
            canvas.height = 400;
            const ctx = canvas.getContext('2d');

            // Fill background
            ctx.fillStyle = gameInfo.color;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Add pattern based on game type
            ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';

            switch (gameInfo.pattern) {
                case 'circles':
                    for (let i = 0; i < 10; i++) {
                        for (let j = 0; j < 8; j++) {
                            ctx.beginPath();
                            ctx.arc(i * 70 + 35, j * 60 + 30, 20, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    }
                    break;
                case 'dots':
                    for (let i = 0; i < 30; i++) {
                        for (let j = 0; j < 20; j++) {
                            ctx.beginPath();
                            ctx.arc(i * 25 + 10, j * 25 + 10, 5, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    }
                    break;
                case 'zigzag':
                    ctx.beginPath();
                    for (let i = 0; i < canvas.width; i += 40) {
                        for (let j = 0; j < canvas.height; j += 40) {
                            ctx.moveTo(i, j);
                            ctx.lineTo(i + 20, j + 20);
                            ctx.lineTo(i, j + 40);
                        }
                    }
                    ctx.lineWidth = 5;
                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
                    ctx.stroke();
                    break;
                case 'squares':
                    for (let i = 0; i < 12; i++) {
                        for (let j = 0; j < 8; j++) {
                            ctx.fillRect(i * 55 + 10, j * 55 + 10, 35, 35);
                        }
                    }
                    break;
                case 'crosses':
                    for (let i = 0; i < 15; i++) {
                        for (let j = 0; j < 10; j++) {
                            const x = i * 45 + 20;
                            const y = j * 45 + 20;
                            ctx.fillRect(x - 5, y - 15, 10, 30);
                            ctx.fillRect(x - 15, y - 5, 30, 10);
                        }
                    }
                    break;
                case 'waves':
                    ctx.beginPath();
                    for (let j = 0; j < canvas.height; j += 40) {
                        for (let i = 0; i < canvas.width; i += 5) {
                            const y = j + Math.sin(i * 0.05) * 10;
                            if (i === 0) {
                                ctx.moveTo(i, y);
                            } else {
                                ctx.lineTo(i, y);
                            }
                        }
                    }
                    ctx.lineWidth = 5;
                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
                    ctx.stroke();
                    break;
                case 'maze':
                    // Desenhar um padrão de labirinto simples
                    ctx.lineWidth = 5;
                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';

                    // Linhas horizontais
                    for (let j = 0; j < 8; j++) {
                        ctx.beginPath();
                        const y = j * 50 + 25;
                        const startX = j % 2 === 0 ? 0 : 100;
                        const endX = j % 2 === 0 ? canvas.width - 100 : canvas.width;
                        ctx.moveTo(startX, y);
                        ctx.lineTo(endX, y);
                        ctx.stroke();
                    }

                    // Linhas verticais
                    for (let i = 0; i < 12; i++) {
                        ctx.beginPath();
                        const x = i * 50 + 25;
                        const startY = i % 2 === 0 ? 0 : 50;
                        const endY = i % 2 === 0 ? canvas.height - 50 : canvas.height;
                        ctx.moveTo(x, startY);
                        ctx.lineTo(x, endY);
                        ctx.stroke();
                    }
                    break;
            }

            // Add game name with fun style
            ctx.fillStyle = 'white';
            ctx.font = 'bold 40px "Comic Sans MS", cursive';
            ctx.textAlign = 'center';
            ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
            ctx.shadowBlur = 5;
            ctx.shadowOffsetX = 3;
            ctx.shadowOffsetY = 3;
            ctx.fillText(formatGameName(gameName), canvas.width / 2, canvas.height / 2 - 30);

            // Add icon
            ctx.font = '80px Arial';
            ctx.fillText(gameInfo.icon, canvas.width / 2, canvas.height / 2 + 60);

            // Add fun decorations
            for (let i = 0; i < 10; i++) {
                const x = Math.random() * canvas.width;
                const y = Math.random() * canvas.height;
                const size = 10 + Math.random() * 20;

                ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';

                // Random shapes
                const shape = Math.floor(Math.random() * 3);
                if (shape === 0) {
                    // Star
                    drawStar(ctx, x, y, 5, size / 2, size / 4);
                } else if (shape === 1) {
                    // Circle
                    ctx.beginPath();
                    ctx.arc(x, y, size / 2, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    // Heart
                    drawHeart(ctx, x, y, size);
                }
            }

            // Set the image source to the canvas data URL
            img.src = canvas.toDataURL('image/png');
        }
    });
}

function drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
    let rot = Math.PI / 2 * 3;
    let x = cx;
    let y = cy;
    let step = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);

    for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        ctx.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        ctx.lineTo(x, y);
        rot += step;
    }

    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();
    ctx.fill();
}

function drawHeart(ctx, x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y - size / 4);
    ctx.bezierCurveTo(
        x, y - size / 2,
        x - size / 2, y - size / 2,
        x - size / 2, y - size / 4
    );
    ctx.bezierCurveTo(
        x - size / 2, y,
        x, y,
        x, y + size / 4
    );
    ctx.bezierCurveTo(
        x, y,
        x + size / 2, y,
        x + size / 2, y - size / 4
    );
    ctx.bezierCurveTo(
        x + size / 2, y - size / 2,
        x, y - size / 2,
        x, y - size / 4
    );
    ctx.fill();
}

function formatGameName(name) {
    // Convert kebab-case to Title Case with fun formatting
    return name.split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

// Add keyframes for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slide-bounce {
      0% { transform: scale(0.95); }
      50% { transform: scale(1.02); }
      100% { transform: scale(1); }
    }
    
    @keyframes button-pop {
      0% { transform: scale(1); }
      50% { transform: scale(1.2); }
      100% { transform: scale(1); }
    }
  `;
document.head.appendChild(style);