// map.js - inicialización del mapa con Leaflet y filtrado
console.log('map.js cargado');

let map = null;
let markersLayer = null;
let currentFiltro = '';

function initMap(){
    const el = document.getElementById('map');
    if (!el) return;

    map = L.map('map').setView([-33.4489, -70.6693], 11);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    markersLayer = L.layerGroup().addTo(map);
    cargarPuntos();
    setupFilters();
    setupSearch();
    // set default dropdown text and active
    const defaultItem = document.querySelector('.material-item[data-tipo=""]');
    const dbtn = document.getElementById('reciclar-btn');
    if (defaultItem) {
        defaultItem.classList.add('activo');
        if (dbtn) dbtn.innerText = 'Reciclar: Todos ▾';
    }
}

function cargarPuntos(tipoFiltro = '', searchTerm = ''){
    let url = '/api/puntos/';
    const params = new URLSearchParams();
    if (tipoFiltro) params.set('tipo', tipoFiltro);
    if (searchTerm) params.set('q', searchTerm);
    const q = params.toString();
    if (q) url += '?' + q;

    fetch(url)
        .then(r => r.json())
        .then(data => {
            markersLayer.clearLayers();
            // render list if present
            const listEl = document.getElementById('puntos-list');
            if (listEl) listEl.innerHTML = '';
            data.forEach(punto => {
                const materiales = punto.materiales.map(m => m.nombre_display || m.nombre).join(', ');
                const popupHtml = `<b>${punto.nombre}</b><br>${punto.direccion}<br><small>Materiales: ${materiales}</small><br><a href="/punto/${punto.id}/">Ver detalle</a>`;
                L.marker([punto.lat, punto.lng])
                    .bindPopup(popupHtml)
                    .addTo(markersLayer);

                if (listEl) {
                    const li = document.createElement('li');
                    li.innerHTML = `<h4>${punto.nombre}</h4><p>${punto.direccion}</p><p style="font-size:12px;color:#666">${materiales}</p>`;
                    li.addEventListener('click', () => {
                        map.setView([punto.lat, punto.lng], 14);
                        L.popup().setLatLng([punto.lat, punto.lng]).setContent(popupHtml).openOn(map);
                    });
                    listEl.appendChild(li);
                }
            });
        })
        .catch(err => console.error('Error al cargar puntos:', err));
}

function filtrarPuntos(tipo){
    currentFiltro = tipo || '';
    document.querySelectorAll('.material-item').forEach(btn => btn.classList.remove('activo'));
    // Find the material item and set active
    const sel = Array.from(document.querySelectorAll('.material-item')).find(b => (b.dataset.tipo||'') === (tipo||''));
    if (sel) {
        sel.classList.add('activo');
        const dbtn = document.getElementById('reciclar-btn');
        if (dbtn) dbtn.innerText = 'Reciclar: ' + (sel.innerText || 'Todos') + ' ▾';
    }
    cargarPuntos(currentFiltro, document.getElementById('search')?.value || '');
}

function setupFilters(){
    // Material dropdown items
    document.querySelectorAll('.material-item').forEach(btn => {
        btn.addEventListener('click', () => {
            // close menu
            const menu = document.getElementById('reciclar-menu');
            if (menu) menu.style.display = 'none';
            // set active class
            document.querySelectorAll('.material-item').forEach(b => b.classList.remove('activo'));
            btn.classList.add('activo');
            // update the reciclar button text
            const dbtn = document.getElementById('reciclar-btn');
            if (dbtn){
                const label = btn.innerText || 'Reciclar';
                dbtn.innerText = 'Reciclar: ' + label + ' ▾';
            }
            filtrarPuntos(btn.dataset.tipo || '');
        });
    });
    // Toggle dropdown visibility
    const dbtn = document.getElementById('reciclar-btn');
    const menu = document.getElementById('reciclar-menu');
    if (dbtn && menu) {
        dbtn.addEventListener('click', () => {
            menu.style.display = (menu.style.display === 'none' || !menu.style.display) ? 'block' : 'none';
        });
        // hide when clicking outside
        document.addEventListener('click', (e) => {
            if (!dbtn.contains(e.target) && !menu.contains(e.target)) {
                menu.style.display = 'none';
            }
        });
    }
}

function setupSearch(){
    const search = document.getElementById('search');
    if (!search) return;
    let timeout = null;
    search.addEventListener('input', (e) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => cargarPuntos(currentFiltro, e.target.value.trim()), 300);
    });
}

document.addEventListener('DOMContentLoaded', initMap);