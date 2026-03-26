document.addEventListener('DOMContentLoaded', () => {
    let rollCount = 0;
    let distribution = Array(13).fill(0); // Index 2 to 12
    const diceVisual = document.getElementById('dice-visual');
    const chart = document.getElementById('dist-chart');

    function createDieUI(val) {
        const die = document.createElement('div');
        die.className = 'die';
        const dotsPos = {
            1: [4],
            2: [0, 8],
            3: [0, 4, 8],
            4: [0, 2, 6, 8],
            5: [0, 2, 4, 6, 8],
            6: [0, 2, 3, 5, 6, 8]
        };
        for (let i = 0; i < 9; i++) {
            const dot = document.createElement('div');
            if (dotsPos[val].includes(i)) dot.className = 'dot';
            die.appendChild(dot);
        }
        return die;
    }

    function updateChart() {
        chart.innerHTML = '';
        const max = Math.max(...distribution) || 1;
        for (let i = 2; i <= 12; i++) {
            const bar = document.createElement('div');
            bar.className = 'chart-bar';
            const height = (distribution[i] / max) * 100;
            bar.style.height = height + '%';
            bar.setAttribute('data-val', distribution[i]);
            if (i === 7) bar.style.background = 'var(--neon-pink-bright)';
            chart.appendChild(bar);
        }
    }

    function roll() {
        const d1 = Math.floor(Math.random() * 6) + 1;
        const d2 = Math.floor(Math.random() * 6) + 1;
        const sum = d1 + d2;
        
        diceVisual.innerHTML = '';
        diceVisual.appendChild(createDieUI(d1));
        diceVisual.appendChild(createDieUI(d2));

        distribution[sum]++;
        rollCount++;
        
        UI.updateStat('roll-count', rollCount);
        UI.updateStat('current-sum', sum);
        updateChart();
    }

    function multiRoll(n) {
        for (let i = 0; i < n; i++) {
            const d1 = Math.floor(Math.random() * 6) + 1;
            const d2 = Math.floor(Math.random() * 6) + 1;
            distribution[d1 + d2]++;
            rollCount++;
        }
        updateChart();
        UI.updateStat('roll-count', rollCount);
    }

    document.getElementById('btn-roll').addEventListener('click', roll);
    document.getElementById('btn-roll-100').addEventListener('click', () => multiRoll(100));
    document.getElementById('btn-reset').addEventListener('click', () => {
        rollCount = 0;
        distribution = Array(13).fill(0);
        diceVisual.innerHTML = '';
        UI.updateStat('roll-count', 0);
        UI.updateStat('current-sum', '?');
        updateChart();
    });

    updateChart();
});
