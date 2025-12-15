// prototype.js - comportamiento de prototipo: carga de puntos simulados, filtros y búsqueda

const samplePoints = [
    { id:1, nombre:'Punto Centro', direccion:'Av. Libertador 123', lat:-33.4489, lng:-70.6693, materiales:['papel','carton'] },
    { id:2, nombre:'Punto Plaza', direccion:'Plaza Mayor 45', lat:-33.4500, lng:-70.6705, materiales:['plastico','vidrio'] },
    { id:3, nombre:'Punto Alameda', direccion:'Alameda 200', lat:-33.4420, lng:-70.6500, materiales:['aluminio'] },
    { id:4, nombre:'Punto Norte', direccion:'Calle Norte 10', lat:-33.4300, lng:-70.6800, materiales:['papel','plastico'] }
];

let map, markersLayer, currentFiltro = '';

function initPrototype(){
    const el = document.getElementById('map');
    if (!el) return;
    map = L.map('map').setView([-33.4489, -70.6693], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap contributors'}).addTo(map);
    markersLayer = L.layerGroup().addTo(map);
    renderList(samplePoints);
    addMarkers(samplePoints);
    setupFilters();
    setupSearch();
}

function addMarkers(points){
    markersLayer.clearLayers();
    points.forEach(p => {
        const popup = `<b>${p.nombre}</b><br>${p.direccion}<br><small>Materiales: ${p.materiales.join(', ')}</small>`;
        L.marker([p.lat,p.lng]).bindPopup(popup).addTo(markersLayer);
    });
}

function renderList(points){
    const ul = document.getElementById('puntos-list');
    ul.innerHTML = '';
    points.forEach(p => {
        const li = document.createElement('li');
        li.innerHTML = `<h4>${p.nombre}</h4><p>${p.direccion}</p><p style="font-size:12px;color:#666">${p.materiales.join(', ')}</p>`;
        li.addEventListener('click', ()=>{
            map.setView([p.lat,p.lng],14);
        });
        ul.appendChild(li);
    });
}

function filterPoints(tipo, q){
    q = (q||'').toLowerCase();
    const filtered = samplePoints.filter(p => {
        const matchesTipo = tipo ? p.materiales.includes(tipo) : true;
        const matchesQ = !q || p.nombre.toLowerCase().includes(q) || p.direccion.toLowerCase().includes(q);
        return matchesTipo && matchesQ;
    });
    renderList(filtered);
    addMarkers(filtered);
}

function setupFilters(){
    document.querySelectorAll('.material-item').forEach(btn=>{
        btn.addEventListener('click', ()=>{
            document.querySelectorAll('.material-item').forEach(b=>b.classList.remove('activo'));
            btn.classList.add('activo');
            const menu = document.getElementById('reciclar-menu'); if (menu) menu.style.display='none';
            const tipo = btn.dataset.tipo || '';
            const dbtn = document.getElementById('reciclar-btn'); if (dbtn) dbtn.innerText = 'Reciclar: ' + (btn.innerText || 'Todos') + ' ▾';
            currentFiltro = tipo;
            filterPoints(tipo, document.getElementById('search').value || '');
        });
    });
    const dbtn = document.getElementById('reciclar-btn');
    const menu = document.getElementById('reciclar-menu');
    if (dbtn && menu){
        dbtn.addEventListener('click', ()=>{ menu.style.display = (menu.style.display==='none' || !menu.style.display) ? 'block' : 'none'; });
        document.addEventListener('click', (e)=>{
            if (!dbtn.contains(e.target) && !menu.contains(e.target)) menu.style.display='none';
        });
    }
}

function setupSearch(){
    const search = document.getElementById('search');
    if (!search) return;
    let t = null;
    search.addEventListener('input', (e)=>{
        clearTimeout(t);
        t = setTimeout(()=>{
            filterPoints(currentFiltro, e.target.value.trim());
        }, 250);
    });
}

document.addEventListener('DOMContentLoaded', initPrototype);
