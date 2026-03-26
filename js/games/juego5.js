document.addEventListener('DOMContentLoaded', () => {
    let currentAttempt = 0;
    let totalWins = 0;
    let historyAttempts = [];
    const resultBox = document.getElementById('result-box');

    function updateStats() {
        UI.updateStat('current-attempt', currentAttempt);
        UI.updateStat('win-count', totalWins);
        const avg = historyAttempts.length === 0 ? 0 : (historyAttempts.reduce((a,b) => a+b, 0) / historyAttempts.length).toFixed(1);
        UI.updateStat('avg-attempts', avg);
    }

    function tryLuck() {
        currentAttempt++;
        const win = Math.random() < 0.05;
        
        if (win) {
            resultBox.textContent = 'WIN!';
            resultBox.style.color = '#4caf50';
            historyAttempts.push(currentAttempt);
            totalWins++;
            currentAttempt = 0;
        } else {
            resultBox.textContent = '...';
            resultBox.style.color = '#ff5252';
        }
        updateStats();
        return win;
    }

    function autoPlay() {
        const btnAuto = document.getElementById('btn-auto');
        btnAuto.disabled = true;
        const interval = setInterval(() => {
            if (tryLuck()) {
                clearInterval(interval);
                btnAuto.disabled = false;
            }
        }, 50);
    }

    document.getElementById('btn-try').addEventListener('click', tryLuck);
    document.getElementById('btn-auto').addEventListener('click', autoPlay);
    document.getElementById('btn-reset').addEventListener('click', () => {
        currentAttempt = 0;
        totalWins = 0;
        historyAttempts = [];
        resultBox.textContent = '?';
        resultBox.style.color = 'white';
        updateStats();
    });
});
