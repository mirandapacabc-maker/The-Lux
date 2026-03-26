document.addEventListener('DOMContentLoaded', () => {
    let currentHand = [];
    let totalGames = 0;
    const playerHandEl = document.getElementById('player-hand');
    const statusEl = document.getElementById('game-status');
    const btnHit = document.getElementById('btn-hit');
    const btnStand = document.getElementById('btn-stand');
    const btnNext = document.getElementById('btn-next');

    const suits = ['♠', '♥', '♦', '♣'];
    const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

    function getCardValue(v) {
        if (['J', 'Q', 'K'].includes(v)) return 10;
        if (v === 'A') return 11;
        return parseInt(v);
    }

    function createCardUI(v, s) {
        const card = document.createElement('div');
        card.className = 'bj-card' + (['♥', '♦'].includes(s) ? ' red' : '');
        card.innerHTML = `<div>${v} ${s}</div><div style="text-align:right">${v} ${s}</div>`;
        return card;
    }

    function calculateSum(hand) {
        let sum = hand.reduce((acc, c) => acc + getCardValue(c.v), 0);
        let aces = hand.filter(c => c.v === 'A').length;
        while (sum > 21 && aces > 0) {
            sum -= 10;
            aces--;
        }
        return sum;
    }

    function updateBustProb(sum) {
        if (sum > 21) return '100%';
        if (sum <= 11) return '0%';
        const diff = 21 - sum;
        // Cards that cause bust: cards > diff
        // In a standard deck, 4 suits * (13 cards)
        // Values count: 1, 2, 3... 9, 10, 10, 10, 10
        const valuesCount = [1, 1, 1, 1, 1, 1, 1, 1, 1, 4]; // Ace to 10/J/Q/K
        let bustCards = 0;
        for (let i = diff + 1; i <= 10; i++) {
            bustCards += valuesCount[i-1];
        }
        if (diff === 0) bustCards = 13; // Any card busts if at 21
        const prob = Math.round((bustCards / 13) * 100);
        return prob + '%';
    }

    function startHand() {
        totalGames++;
        currentHand = [];
        playerHandEl.innerHTML = '';
        statusEl.textContent = '';
        btnHit.style.display = 'inline-block';
        btnStand.style.display = 'inline-block';
        btnNext.style.display = 'none';

        // Force a total of 16 to show the dilemma
        currentHand.push({ v: '10', s: suits[Math.floor(Math.random()*4)] });
        currentHand.push({ v: '6', s: suits[Math.floor(Math.random()*4)] });
        
        renderHand();
    }

    function renderHand() {
        playerHandEl.innerHTML = '';
        currentHand.forEach(c => playerHandEl.appendChild(createCardUI(c.v, c.s)));
        const sum = calculateSum(currentHand);
        UI.updateStat('hand-sum', sum);
        UI.updateStat('bust-prob', updateBustProb(sum));
        UI.updateStat('games-count', totalGames);
        return sum;
    }

    function hit() {
        const v = values[Math.floor(Math.random()*values.length)];
        const s = suits[Math.floor(Math.random()*4)];
        currentHand.push({ v, s });
        const sum = renderHand();

        if (sum > 21) {
            statusEl.textContent = '¡BUST! TE PASASTE';
            statusEl.style.color = 'var(--neon-red-glow)';
            endGame();
        }
    }

    function endGame() {
        btnHit.style.display = 'none';
        btnStand.style.display = 'none';
        btnNext.style.display = 'inline-block';
    }

    btnHit.addEventListener('click', hit);
    btnStand.addEventListener('click', () => {
        statusEl.textContent = 'TE PLANTASTE CON ' + calculateSum(currentHand);
        statusEl.style.color = 'var(--neon-cyan-glow)';
        endGame();
    });
    btnNext.addEventListener('click', startHand);

    startHand();
});
