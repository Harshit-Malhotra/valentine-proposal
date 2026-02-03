const noBtn = document.querySelector('.btn-no');
const yesBtn = document.querySelector('.btn-yes');
const questionContainer = document.querySelector('.question-content');
const successContainer = document.querySelector('.success-content');

// Evasion Logic for "No" Button
// Evasion Logic for "No" Button
// Evasion Logic for "No" Button
const moveNoButton = () => {
    // Get current visual dimensions and position
    const btnRect = noBtn.getBoundingClientRect();
    const cardRect = document.querySelector('.card').getBoundingClientRect();

    // If it's static/relative (not yet fixed), lock it to its current screen position
    // This prevents it from "teleporting" to 0,0 when we switch to fixed.
    if (getComputedStyle(noBtn).position !== 'fixed') {
        noBtn.style.left = btnRect.left + 'px';
        noBtn.style.top = btnRect.top + 'px';
        noBtn.style.position = 'fixed';
        noBtn.style.zIndex = '1000'; // Keep it on top
    }

    // safe padding to ensure it doesn't hit the very edge
    const padding = 30;

    // Get viewport dimensions
    const maxX = window.innerWidth - btnRect.width - padding;
    const maxY = window.innerHeight - btnRect.height - padding;

    // Minimum coordinates
    const minX = padding;
    const minY = padding;

    let randomX, randomY;
    let attempts = 0;

    // Loop to find a position that DOES NOT overlap with the card
    do {
        attempts++;
        randomX = Math.floor(Math.random() * (maxX - minX)) + minX;
        randomY = Math.floor(Math.random() * (maxY - minY)) + minY;

        // Define new button projected area
        const btnLeft = randomX;
        const btnRight = randomX + btnRect.width;
        const btnTop = randomY;
        const btnBottom = randomY + btnRect.height;

        // Check overlap with Card (adding some margin around card for extra safety)
        const cardMargin = 20;
        const isOverlapping = !(
            btnRight < (cardRect.left - cardMargin) ||
            btnLeft > (cardRect.right + cardMargin) ||
            btnBottom < (cardRect.top - cardMargin) ||
            btnTop > (cardRect.bottom + cardMargin)
        );

        // If no overlap, stop trying
        if (!isOverlapping) break;

    } while (attempts < 50);

    // Apply new position (browser will animate this transition)
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
};

// Trigger move on hover (desktop) or touch (mobile)
noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Prevent click
    moveNoButton();
});
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton();
});

// Celebration Logic for "Yes" Button
yesBtn.addEventListener('click', () => {
    // Allow hiding the question and showing success
    questionContainer.style.display = 'none';
    successContainer.style.display = 'flex';

    // Trigger Confetti
    triggerConfetti();

    // Optional: Infinite confetti bursts
    setInterval(() => {
        triggerConfetti();
    }, 2000);
});

// Confetti Configuration
function triggerConfetti() {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 999 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}

// Create floating hearts dynamically
function createHearts() {
    const body = document.querySelector('body');
    const heartCount = 15;

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.classList.add('bg-heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 5 + 5 + 's'; // 5s to 10s
        heart.style.fontSize = Math.random() * 20 + 20 + 'px';
        body.appendChild(heart);
    }
}

// Initialize hearts on load
createHearts();
