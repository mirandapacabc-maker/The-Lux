document.addEventListener('DOMContentLoaded', () => {
    let spent = 0;
    let opened = 0;
    let legendaries = 0;
    let isOpening = false;

    const boxVisual = document.getElementById('box-visual');
    const resultArea = document.getElementById('item-result');
    const itemName = document.getElementById('item-name');
    const itemIcon = document.getElementById('item-icon');
    const logEl = document.getElementById('gacha-log');

    const rarities = [
        { name: 'Común', prob: 0.8, color: 'rarity-common', icon: 'fa-sword' },
        { name: 'Raro', prob: 0.15, color: 'rarity-rare', icon: 'fa-wand-magic' },
        { name: 'Épico', prob: 0.04, color: 'rarity-epic', icon: 'fa-shield-halved' },
        { name: '¡LEGENDARIO!', prob: 0.01, color: 'rarity-legendary', icon: 'fa-dragon' }
    ];

    function updateStats() {
        UI.updateStat('spent', '$' + spent);
        UI.updateStat('opened', opened);
        UI.updateStat('legendary-count', legendaries);
    }

    function getResult() {
        const r = Math.random();
        let cumulative = 0;
        for (const rarity of rarities) {
            cumulative += rarity.prob;
            if (r < cumulative) return rarity;
        }
        return rarities[0];
    }

    function openBox(silent = false) {
        if (isOpening && !silent) return;
        
        spent += 10;
        opened++;
        const result = getResult();
        if (result.name === '¡LEGENDARIO!') legendaries++;

        if (!silent) {
            isOpening = true;
            boxVisual.style.display = 'block';
            resultArea.style.display = 'none';
            boxVisual.classList.add('opening');

            setTimeout(() => {
                boxVisual.classList.remove('opening');
                boxVisual.style.display = 'none';
                resultArea.style.display = 'block';
                
                itemName.textContent = result.name;
                itemName.className = result.color;
                itemIcon.innerHTML = `<i class="fas ${result.icon} ${result.color}"></i>`;
                
                logEl.innerHTML = `<div class="${result.color}">Obtenido: ${result.name}</div>` + logEl.innerHTML;
                updateStats();
                isOpening = false;
            }, 1000);
        } else {
            logEl.innerHTML = `<div class="${result.color}">Obtenido: ${result.name}</div>` + logEl.innerHTML;
            updateStats();
        }
    }

    document.getElementById('btn-open').addEventListener('click', () => openBox());
    document.getElementById('btn-open-10').addEventListener('click', () => {
        for (let i = 0; i < 10; i++) openBox(true);
        boxVisual.style.display = 'none';
        resultArea.style.display = 'block';
        itemName.textContent = '¡10 Cofres Abiertos!';
        itemName.className = '';
        itemIcon.innerHTML = '<i class="fas fa-boxes-stacked" style="color:var(--gold)"></i>';
    });

    document.getElementById('btn-reset').addEventListener('click', () => {
        spent = 0; opened = 0; legendaries = 0;
        updateStats();
        boxVisual.style.display = 'block';
        resultArea.style.display = 'none';
        logEl.innerHTML = 'Historial reiniciado.';
    });
});
