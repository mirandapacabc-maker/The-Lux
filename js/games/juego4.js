document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('simulation-canvas');
    const ctx = canvas.getContext('2d');
    const probRange = document.getElementById('prob-range');
    const probVal = document.getElementById('prob-val');
    
    let particles = [];
    let infectionProb = 0.1;
    let running = false;
    let animationId;
    let day = 0;

    class Particle {
        constructor(infected = false) {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 4;
            this.vy = (Math.random() - 0.5) * 4;
            this.radius = 5;
            this.infected = infected;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.infected ? '#f44336' : '#4caf50';
            ctx.fill();
            ctx.closePath();
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
    }

    function init() {
        particles = [];
        for (let i = 0; i < 99; i++) particles.push(new Particle(false));
        particles.push(new Particle(true)); // The patient zero
        day = 0;
        updateStats();
        draw();
    }

    function updateStats() {
        const infected = particles.filter(p => p.infected).length;
        UI.updateStat('healthy-count', particles.length - infected);
        UI.updateStat('infected-count', infected);
        UI.updateStat('day-count', Math.floor(day / 60));
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });

        // Check collisions
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const p1 = particles[i];
                const p2 = particles[j];
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < p1.radius + p2.radius) {
                    if (p1.infected && !p2.infected && Math.random() < infectionProb) p2.infected = true;
                    if (p2.infected && !p1.infected && Math.random() < infectionProb) p1.infected = true;
                }
            }
        }

        if (running) {
            day++;
            updateStats();
            animationId = requestAnimationFrame(draw);
        }
    }

    probRange.addEventListener('input', (e) => {
        infectionProb = e.target.value / 100;
        probVal.textContent = e.target.value + '%';
    });

    document.getElementById('start-sim').addEventListener('click', () => {
        if (!running) {
            running = true;
            draw();
        }
    });

    document.getElementById('reset-sim').addEventListener('click', () => {
        running = false;
        cancelAnimationFrame(animationId);
        init();
    });

    init();
});
