// app.js - navegación básica y comportamiento de UI
console.log('app.js cargado');

document.addEventListener('DOMContentLoaded', function(){
    // app.js: minimal UI helpers now that auth is server-side
    // Botón reportar desde detalle de punto
    const reportBtn = document.getElementById('reportar-btn');
    if (reportBtn) {
        reportBtn.addEventListener('click', function(){
            // navegar a la página de reporte (ruta relativa)
            window.location.href = '/reporte/';
        });
    }

    // NOTE: Login/register/report forms are handled server-side now.
    // We avoid intercepting form submissions here so Django views can process them.

    // Role button quick-login on login page
    const btnAdmin = document.getElementById('btn-admin');
    const btnSoporte = document.getElementById('btn-soporte');
    const btnUsuario = document.getElementById('btn-usuario');
    if (btnAdmin) btnAdmin.addEventListener('click', function(){
        // pre-fill form and submit
        const u = document.querySelector('input[name="username"]');
        const p = document.querySelector('input[name="password"]');
        if (u && p) { u.value = 'administrador'; p.value = 'administrador'; loginForm.dispatchEvent(new Event('submit')); }
    });
    if (btnSoporte) btnSoporte.addEventListener('click', function(){
        const u = document.querySelector('input[name="username"]');
        const p = document.querySelector('input[name="password"]');
        if (u && p) { u.value = 'soporte'; p.value = 'soporte'; loginForm.dispatchEvent(new Event('submit')); }
    });
    if (btnUsuario) btnUsuario.addEventListener('click', function(){
        const u = document.querySelector('input[name="username"]');
        const p = document.querySelector('input[name="password"]');
        if (u && p) { u.value = ''; p.value = ''; u.focus(); }
    });

    // Register form is processed by the server. Do not intercept.

    // Report form submits to server-side view; no interception here.

    // Tipo form handled server-side if implemented.

    // Botón filtros
    const btnFiltros = document.getElementById('btn-filtros');
    if (btnFiltros) {
        btnFiltros.addEventListener('click', function(){
            alert('Abrir filtros (placeholder)');
        });
    }

    // Prevent clicking role links if disabled
    document.querySelectorAll('.role-link').forEach(link => {
        link.addEventListener('click', function(e){
            if (link.classList.contains('disabled')) {
                e.preventDefault();
                alert('No tienes permiso para acceder a este panel');
            }
        });
    });
    // Profile form behavior in panel_usuario is handled server-side.
});
// Note: removed client-side localStorage auth helpers. Authentication is server-side.