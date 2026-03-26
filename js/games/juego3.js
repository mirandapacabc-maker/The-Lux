document.addEventListener('DOMContentLoaded', () => {
    let selectedCard = null;
    let totalDraws = 0;
    let frequencies = Array(20).fill(0);
    const gridEl = document.getElementById('card-grid');

    const cardRoles = [
        { icon: 'fa-crown', color: '#FFD700', name: 'Rey' },
        { icon: 'fa-gem', color: '#00E5FF', name: 'Diamante' },
        { icon: 'fa-ghost', color: '#FF4FD8', name: 'Espectro' },
        { icon: 'fa-fire', color: '#FF3C3C', name: 'Fuego' },
        { icon: 'fa-bolt', color: '#FFD700', name: 'Rayo' },
        { icon: 'fa-skull', color: '#FFFFFF', name: 'Calavera' },
        { icon: 'fa-star', color: '#FFD700', name: 'Estrella' },
        { icon: 'fa-heart', color: '#FF3C3C', name: 'Corazón' },
        { icon: 'fa-moon', color: '#3993CD', name: 'Luna' },
        { icon: 'fa-sun', color: '#FFD700', name: 'Sol' },
        { icon: 'fa-clover', color: '#00FF66', name: 'Trébol' },
        { icon: 'fa-dragon', color: '#95AE0C', name: 'Dragón' },
        { icon: 'fa-anchor', color: '#3993CD', name: 'Ancla' },
        { icon: 'fa-eye', color: '#D055CA', name: 'Ojo' },
        { icon: 'fa-key', color: '#FFD700', name: 'Llave' },
        { icon: 'fa-mask', color: '#FF4FD8', name: 'Máscara' },
        { icon: 'fa-shield-halved', color: '#3993CD', name: 'Escudo' },
        { icon: 'fa-wand-magic-sparkles', color: '#00E5FF', name: 'Varita' },
        { icon: 'fa-flask', color: '#00FF66', name: 'Poción' },
        { icon: 'fa-dice', color: '#FF3C3C', name: 'Dado' }
    ];

    function createCards() {
        gridEl.innerHTML = '';
        for (let i = 0; i < 20; i++) {
            const role = cardRoles[i];
            const card = document.createElement('div');
            card.className = 'card-item';
            if (selectedCard === i) card.classList.add('selected');
            
            card.style.backgroundColor = 'var(--bg-black-blue)';
            card.style.border = `2px solid ${selectedCard === i ? 'var(--neon-pink-bright)' : '#222'}`;
            
            card.innerHTML = `
                <i class="fas ${role.icon}" style="color: ${role.color}; font-size: 1.5rem; margin-bottom: 5px;"></i>
                <span style="font-size: 0.6rem; color: #aaa;">${role.name}</span>
                <div class="card-freq" style="color: var(--neon-cyan-glow); font-weight: bold;">${frequencies[i]}</div>
            `;
            card.addEventListener('click', () => selectCard(i));
            gridEl.appendChild(card);
        }
    }

    function selectCard(index) {
        selectedCard = index;
        const role = cardRoles[index];
        UI.updateStat('your-card', role.name);
        createCards();
    }

    function draw(count) {
        for (let i = 0; i < count; i++) {
            const result = Math.floor(Math.random() * 20);
            frequencies[result]++;
            totalDraws++;
        }
        UI.updateStat('total-draws', totalDraws);
        if (selectedCard !== null) {
            UI.updateStat('card-hits', frequencies[selectedCard]);
        }
        createCards();
    }

    document.getElementById('draw-one').addEventListener('click', () => draw(1));
    document.getElementById('draw-100').addEventListener('click', () => draw(100));
    document.getElementById('reset').addEventListener('click', () => {
        selectedCard = null;
        totalDraws = 0;
        frequencies = Array(20).fill(0);
        UI.updateStat('your-card', '-');
        UI.updateStat('total-draws', 0);
        UI.updateStat('card-hits', 0);
        createCards();
    });

    createCards();
});
