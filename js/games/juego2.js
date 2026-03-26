document.addEventListener('DOMContentLoaded', () => {
    let balance = 100;
    let wins = 0;
    let losses = 0;
    let spinning = false;

    const reds = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
    const wheelEl = document.getElementById('roulette-wheel');
    const numberEl = document.getElementById('number-display');
    const logEl = document.getElementById('roulette-log');

    function updateUI() {
        UI.updateStat('balance', balance);
        UI.updateStat('wins', wins);
        UI.updateStat('losses', losses);
    }

    function getResultColor(n) {
        if (n === 0) return 'green';
        return reds.includes(n) ? 'red' : 'black';
    }

    function spin(betType) {
        if (spinning) return;
        spinning = true;
        
        const rotation = 360 * 5 + Math.floor(Math.random() * 360);
        wheelEl.style.transform = `rotate(${rotation}deg)`;
        numberEl.textContent = '?';

        setTimeout(() => {
            const result = Math.floor(Math.random() * 37);
            const color = getResultColor(result);
            numberEl.textContent = result;
            numberEl.style.color = color === 'red' ? '#ff4444' : (color === 'green' ? '#44ff44' : '#ffffff');
            
            let won = false;
            if (betType === 'red' && color === 'red') won = true;
            if (betType === 'black' && color === 'black') won = true;
            if (betType === 'zero' && result === 0) won = true;

            if (won) {
                const prize = (betType === 'zero' ? 350 : 10);
                balance += prize;
                wins++;
                logEl.innerHTML = `<div style="color:#44ff44">¡Ganaste! Salió ${result} (${color}). +${prize} fichas</div>` + logEl.innerHTML;
            } else {
                balance -= 10;
                losses++;
                logEl.innerHTML = `<div style="color:#ff4444">Perdiste. Salió ${result} (${color}). -10 fichas</div>` + logEl.innerHTML;
            }

            updateUI();
            spinning = false;
        }, 2000);
    }

    function simulate(count) {
        let simBalance = balance;
        let simWins = 0;
        let simLosses = 0;

        for (let i = 0; i < count; i++) {
            const result = Math.floor(Math.random() * 37);
            const color = getResultColor(result);
            if (color === 'red') {
                simBalance += 1;
                simWins++;
            } else {
                simBalance -= 1;
                simLosses++;
            }
        }
        
        balance = simBalance;
        wins += simWins;
        losses += simLosses;
        updateUI();
        logEl.innerHTML = `<div style="color:var(--neon-blue)">Simulados ${count} giros apostando al rojo (1 ficha cada uno).<br>Resultado: Balance final ${balance}.</div>` + logEl.innerHTML;
    }

    document.getElementById('bet-red').addEventListener('click', () => spin('red'));
    document.getElementById('bet-black').addEventListener('click', () => spin('black'));
    document.getElementById('bet-zero').addEventListener('click', () => spin('zero'));
    document.getElementById('sim-1000').addEventListener('click', () => simulate(1000));
});
