document.addEventListener('DOMContentLoaded', () => {
    let heads = 0;
    let tails = 0;
    let total = 0;
    let history = [];

    const coinEl = document.getElementById('coin');
    const btnFlip = document.getElementById('btn-flip');
    const btnMultiFlip = document.getElementById('btn-multi-flip');
    const btnReset = document.getElementById('btn-reset');
    const historyLog = document.getElementById('history-log');

    function updateStats() {
        UI.updateStat('total-flips', total);
        UI.updateStat('heads-count', heads);
        UI.updateStat('tails-count', tails);
        const percent = total === 0 ? 0 : Math.round((heads / total) * 100);
        UI.updateStat('heads-percent', percent + '%');
        
        historyLog.innerHTML = '<strong>Historial (últimos 30):</strong> ' + 
            history.slice(-30).map(r => r === 'H' ? '<span style="color:var(--neon-yellow)">C</span>' : '<span style="color:var(--neon-cyan-glow)">X</span>').join(' ');
    }

    function flip() {
        return Math.random() < 0.5 ? 'H' : 'T';
    }

    function playSingleFlip() {
        btnFlip.disabled = true;
        coinEl.classList.add('flipping');
        coinEl.textContent = '?';

        setTimeout(() => {
            const result = flip();
            coinEl.classList.remove('flipping');
            coinEl.textContent = result === 'H' ? 'C' : 'X';
            coinEl.style.backgroundColor = result === 'H' ? 'var(--neon-yellow)' : 'var(--gray-neon)';
            coinEl.style.boxShadow = result === 'H' ? '0 0 30px var(--gold-glow)' : '0 0 20px var(--white-glow)';
            
            if (result === 'H') heads++; else tails++;
            total++;
            history.push(result);
            
            updateStats();
            btnFlip.disabled = false;
        }, 600);
    }

    function multiFlip(count) {
        for (let i = 0; i < count; i++) {
            const result = flip();
            if (result === 'H') heads++; else tails++;
            total++;
            history.push(result);
        }
        updateStats();
        coinEl.textContent = history[history.length - 1] === 'H' ? 'C' : 'X';
    }

    btnFlip.addEventListener('click', playSingleFlip);
    btnMultiFlip.addEventListener('click', () => multiFlip(100));
    btnReset.addEventListener('click', () => {
        heads = 0; tails = 0; total = 0; history = [];
        coinEl.textContent = '?';
        coinEl.style.backgroundColor = 'var(--gold)';
        updateStats();
    });
});
