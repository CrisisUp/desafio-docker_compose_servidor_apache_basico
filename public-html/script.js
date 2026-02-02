document.getElementById('btn-refresh').addEventListener('click', function() {
    const statuses = ['Online', 'Offline', 'Manutenção'];
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        const span = card.querySelector('.status');
        // Gera um status aleatório para simular monitoramento
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        
        span.textContent = randomStatus;
        
        // Remove classes antigas e adiciona a nova conforme o status
        span.className = 'status';
        if (randomStatus === 'Online') span.classList.add('online');
        else if (randomStatus === 'Offline') span.classList.add('offline');
        else span.style.color = '#fbbf24'; // Cor para manutenção
    });

    console.log("Status da rede atualizado!");
});