const UI = {
    updateStat: (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    },
    
    showResult: (message, isSuccess) => {
        // Podríamos añadir un toast o notificación visual aquí
        console.log(message);
    }
};
