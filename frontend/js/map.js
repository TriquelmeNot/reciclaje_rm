// map.js - placeholder para la lógica del mapa
console.log('map.js cargado - placeholder');

// Función para inicializar el mapa cuando se integre Leaflet
function initMapPlaceholder() {
    const el = document.getElementById('map-placeholder');
    if (el) {
        el.innerText = '[Mapa cargado - reemplazar con Leaflet]';
    }
}

// Auto init
document.addEventListener('DOMContentLoaded', initMapPlaceholder);