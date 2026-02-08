function handleYes() {
    const message = document.getElementById('message');
    message.innerHTML = '🎉 Yay! Happy Valentine\'s Day! 💕🌹';
    
    // Create confetti
    for (let i = 0; i < 50; i++) {
        createConfetti();
    }
    
    // Disable buttons
    document.querySelector('.yes-btn').disabled = true;
    document.querySelector('.no-btn').disabled = true;
    document.querySelector('.yes-btn').style.opacity = '0.6';
    document.querySelector('.no-btn').style.opacity = '0.6';
}

function moveButton(button) {
    const randomX = Math.random() * 300 - 150;
    const randomY = Math.random() * 300 - 150;
    
    button.style.transform = `translate(${randomX}px, ${randomY}px)`;
    button.style.transition = 'transform 0.3s ease-out';
}

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    
    const emojis = ['❤️', '💕', '💖', '💗', '🌹', '🌺', '🌸', '🌼', '💐'];
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
    
    confetti.textContent = randomEmoji;
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.top = '-50px';
    confetti.style.fontSize = Math.random() * 20 + 20 + 'px';
    confetti.style.animation = `confetti-fall ${Math.random() * 2 + 2}s linear forwards`;
    
    document.body.appendChild(confetti);
    
    setTimeout(() => confetti.remove(), 4000);
}
