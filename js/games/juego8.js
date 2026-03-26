document.addEventListener('DOMContentLoaded', () => {
    const symbols = ['🍒', '🍋', '💎', '7️⃣'];
    let balance = 100;
    let wins = 0;
    let nearMisses = 0;
    let spinning = false;

    const reels = [
        document.getElementById('reel1'),
        document.getElementById('reel2'),
        document.getElementById('reel3')
    ];

    function updateStats() {
        UI.updateStat('balance', balance);
        UI.updateStat('wins', wins);
        UI.updateStat('near-misses', nearMisses);
    }

    function spin() {
        if (spinning || balance < 10) return;
        spinning = true;
        balance -= 10;
        updateStats();

        reels.forEach(r => r.classList.add('spinning'));

        setTimeout(() => {
            let results = [];
            const r = Math.random();

            // Near miss logic (30% chance of "near miss")
            if (r < 0.3) {
                const sym = symbols[Math.floor(Math.random() * symbols.length)];
                const other = symbols.filter(s => s !== sym)[0];
                results = [sym, sym, other];
                nearMisses++;
            } else if (r < 0.35) { // 5% chance of real win
                const sym = symbols[Math.floor(Math.random() * symbols.length)];
                results = [sym, sym, sym];
                wins++;
                balance += 100;
            } else { // 65% total loss
                results = [
                    symbols[Math.floor(Math.random() * symbols.length)],
                    symbols[Math.floor(Math.random() * symbols.length)],
                    symbols[Math.floor(Math.random() * symbols.length)]
                ];
                // Ensure it's not a win by accident
                if (results[0] === results[1] && results[1] === results[2]) {
                    results[2] = symbols[(symbols.indexOf(results[2]) + 1) % symbols.length];
                }
            }

            reels.forEach((reel, i) => {
                reel.classList.remove('spinning');
                reel.textContent = results[i];
            });

            updateStats();
            spinning = false;
        }, 1500);
    }

    document.getElementById('btn-spin').addEventListener('click', spin);
});
