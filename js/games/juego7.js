document.addEventListener('DOMContentLoaded', () => {
    let hits = 0;
    let misses = 0;
    const btnContainer = document.getElementById('number-buttons');
    const targetDisplay = document.getElementById('target-number');

    function createButtons() {
        for (let i = 1; i <= 10; i++) {
            const btn = document.createElement('button');
            btn.className = 'btn-casino';
            btn.textContent = i;
            btn.style.minWidth = '50px';
            btn.addEventListener('click', () => play(i));
            btnContainer.appendChild(btn);
        }
    }

    function updateStats() {
        UI.updateStat('hits', hits);
        UI.updateStat('misses', misses);
        const total = hits + misses;
        const rate = total === 0 ? 0 : Math.round((hits / total) * 100);
        UI.updateStat('success-rate', rate + '%');
    }

    function play(userGuess) {
        const result = Math.floor(Math.random() * 10) + 1;
        targetDisplay.textContent = result;
        
        if (userGuess === result) {
            hits++;
            targetDisplay.style.color = '#4caf50';
        } else {
            misses++;
            targetDisplay.style.color = 'var(--gold)';
        }
        updateStats();
    }

    createButtons();
});
