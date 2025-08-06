function calcularVolumen() { /* ... */ }
function sphericalToCartesian(r, theta, phi) { /* ... */ }
function dibujarParalelepipedo(ax, ay, az, bx, by, bz, cx, cy, cz, volumen) { /* ... */ }

// Event listeners
document.querySelectorAll('.coord-input, .spherical-input').forEach(input => {
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') calcularVolumen();
    });
});