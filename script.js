// Esperar a que el DOM esté cargado
document.addEventListener('DOMContentLoaded', () => {

    // 1. Evento Click: Alerta simple
    document.getElementById('card1').addEventListener('click', () => {
        alert('Has activado el evento Click en la Tarjeta 1');
    });

    // 2. Evento Double Click: Escalar elemento
    const card2 = document.getElementById('card2');
    card2.addEventListener('dblclick', () => {
        card2.style.transform = card2.style.transform === 'scale(1.1)' ? 'scale(1)' : 'scale(1.1)';
    });

    // 3. Evento MouseOver: Cambio de brillo
    document.getElementById('card3').addEventListener('mouseover', (e) => {
        e.target.style.filter = 'brightness(1.3)';
    });

    // 4. Evento MouseOut: Cambio de bordes
    document.getElementById('card4').addEventListener('mouseout', (e) => {
        e.target.style.borderRadius = '50px';
    });

    // 5. Evento Keydown: Cambio de color al escribir
    const inputField = document.getElementById('inputKey');
    inputField.addEventListener('keydown', () => {
        document.getElementById('card5').style.backgroundColor = '#ffffff';
    });

    // 6. Evento ContextMenu: Bloqueo de menú derecho
    document.getElementById('card6').addEventListener('contextmenu', (e) => {
        e.preventDefault();
        alert('El menú contextual ha sido bloqueado en este espacio.');
    });

    // 7. Evento Copy: Alerta al copiar texto
    document.getElementById('card7').addEventListener('copy', () => {
        alert('¡Contenido copiado al portapapeles!');
    });

    // 8. Evento Wheel: Color aleatorio al usar la rueda del mouse
    document.getElementById('card8').addEventListener('wheel', (e) => {
        const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
        e.target.style.backgroundColor = randomColor;
    });
});