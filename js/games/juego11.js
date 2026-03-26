document.addEventListener('DOMContentLoaded', () => {
    let balance = 100;
    let wins = 0;
    let selectedBet = 'banker';
    let roadmapHistory = [];
    
    const playerCardsEl = document.getElementById('player-cards');
    const bankerCardsEl = document.getElementById('banker-cards');
    const playerScoreEl = document.getElementById('player-score');
    const bankerScoreEl = document.getElementById('banker-score');
    const roadmapEl = document.getElementById('roadmap');
    const btnDeal = document.getElementById('btn-deal');

    const cardIcons = ['🂡', '🂢', '🂣', '🂤', '🂥', '🂦', '🂧', '🂨', '🂩', '🂪', '🂫', '🂭', '🂮'];

    function getCardValue(v) {
        if (v >= 10) return 0;
        return v;
    }

    function calculateScore(hand) {
        return hand.reduce((acc, v) => acc + getCardValue(v), 0) % 10;
    }

    function updateRoadmap(winner) {
        roadmapHistory.push(winner);
        const dot = document.createElement('div');
        dot.className = `road-dot dot-${winner}`;
        dot.textContent = winner;
        roadmapEl.appendChild(dot);
        roadmapEl.scrollLeft = roadmapEl.scrollWidth;
    }

    function play(silent = false) {
        if (!silent && balance < 10) return;
        if (!silent) balance -= 10;

        let playerHand = [Math.floor(Math.random() * 13) + 1, Math.floor(Math.random() * 13) + 1];
        let bankerHand = [Math.floor(Math.random() * 13) + 1, Math.floor(Math.random() * 13) + 1];

        let pScore = calculateScore(playerHand);
        let bScore = calculateScore(bankerHand);

        // Simple Natural Rule
        if (pScore < 8 && bScore < 8) {
            if (pScore <= 5) {
                playerHand.push(Math.floor(Math.random() * 13) + 1);
                pScore = calculateScore(playerHand);
            }
            if (bScore <= 5) {
                bankerHand.push(Math.floor(Math.random() * 13) + 1);
                bScore = calculateScore(bankerHand);
            }
        }

        let winner = 'T'; // Tie
        if (pScore > bScore) winner = 'P';
        else if (bScore > pScore) winner = 'B';

        if (!silent) {
            playerCardsEl.innerHTML = playerHand.map(v => cardIcons[v-1] || '🂠').join(' ');
            bankerCardsEl.innerHTML = bankerHand.map(v => cardIcons[v-1] || '🂠').join(' ');
            playerScoreEl.textContent = pScore;
            bankerScoreEl.textContent = bScore;

            if ((selectedBet === 'player' && winner === 'P') || (selectedBet === 'banker' && winner === 'B')) {
                balance += 20;
                wins++;
            }
            UI.updateStat('balance', balance);
            UI.updateStat('wins', wins);
            updateRoadmap(winner);
        }
        
        return winner;
    }

    document.getElementById('bet-player').addEventListener('click', () => {
        selectedBet = 'player';
        document.getElementById('bet-player').classList.add('selected');
        document.getElementById('bet-banker').classList.remove('selected');
    });

    document.getElementById('bet-banker').addEventListener('click', () => {
        selectedBet = 'banker';
        document.getElementById('bet-banker').classList.add('selected');
        document.getElementById('bet-player').classList.remove('selected');
    });

    btnDeal.addEventListener('click', () => play());
    
    document.getElementById('btn-auto-100').addEventListener('click', () => {
        for(let i=0; i<100; i++) play(true);
        // Only update roadmap visually for auto to avoid lag
        roadmapEl.innerHTML = '';
        roadmapHistory.slice(-50).forEach(w => {
            const dot = document.createElement('div');
            dot.className = `road-dot dot-${w}`;
            dot.textContent = w;
            roadmapEl.appendChild(dot);
        });
        UI.updateStat('balance', balance);
    });

    document.getElementById('bet-banker').classList.add('selected');
});
