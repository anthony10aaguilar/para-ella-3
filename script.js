const btnNo = document.getElementById('btn-no');
const btnSi = document.getElementById('btn-si');
const container = document.getElementById('main-card');

// Función para que el botón "No" se mueva al pasar el mouse
btnNo.addEventListener('mouseover', () => {
    // Calculamos posiciones aleatorias dentro de la pantalla
    const x = Math.random() * (window.innerWidth - btnNo.offsetWidth);
    const y = Math.random() * (window.innerHeight - btnNo.offsetHeight);
    
    btnNo.style.position = 'absolute';
    btnNo.style.left = x + 'px';
    btnNo.style.top = y + 'px';
});

// Mensaje final al dar clic en "Sí"
btnSi.addEventListener('click', () => {
    container.innerHTML = `
        <img src="nosotros.jpeg" width="200">
        <h1 style="color: #ff4d6d;">¡ ¡Sabía que aceptarías mi amor! 😋😻</h1>
        <p style="font-size: 1.2rem;">Prepárate para la tremenda debanada que te voy a dar😝,chis asi no era para un bonito dia a tu lado😹💜.</p>
    `;
    document.body.style.backgroundColor = '#ffc1cc';
});