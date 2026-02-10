const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

yesBtn.addEventListener('click', () => {
    window.location.href = 'yes.html';
});

function moveNoButton() {
    const padding = 20;
    const maxX = window.innerWidth - noBtn.offsetWidth - padding;
    const maxY = window.innerHeight - noBtn.offsetHeight - padding;

    const buttonRect = noBtn.getBoundingClientRect();
    const currentX = buttonRect.left;
    const currentY = buttonRect.top;

    // Calculate a new position that's different from current
    let randomX, randomY;
    do {
        randomX = Math.max(padding, Math.min(maxX, Math.random() * maxX));
        randomY = Math.max(padding, Math.min(maxY, Math.random() * maxY));
    } while (Math.abs(randomX - currentX) < 50 && Math.abs(randomY - currentY) < 50);

    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.zIndex = '1000';
    noBtn.style.transition = 'left 0.2s ease, top 0.2s ease';
}

// Desktop: move on hover
noBtn.addEventListener('mouseenter', (e) => {
    moveNoButton();
});

// Mobile: move on touch and prevent the click
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});
