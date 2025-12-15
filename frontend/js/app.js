// app.js - navegación básica y comportamiento de UI
console.log('app.js cargado');

document.addEventListener('DOMContentLoaded', function(){
    // Botón reportar desde detalle de punto
    const reportBtn = document.getElementById('reportar-btn');
    if (reportBtn) {
        reportBtn.addEventListener('click', function(){
            window.location.href = 'reporte_problema.html';
        });
    }

    // Form handlers (placeholders)
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e){
            e.preventDefault();
            alert('Login placeholder');
            window.location.href = 'panel_usuario.html';
        });
    }

    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e){
            e.preventDefault();
            alert('Registro placeholder');
            window.location.href = 'panel_usuario.html';
        });
    }

    const reportForm = document.getElementById('report-form');
    if (reportForm) {
        reportForm.addEventListener('submit', function(e){
            e.preventDefault();
            alert('Reporte enviado (placeholder)');
            window.location.href = 'panel_usuario.html';
        });
    }

    const tipoForm = document.getElementById('tipo-form');
    if (tipoForm) {
        tipoForm.addEventListener('submit', function(e){
            e.preventDefault();
            alert('Tipo guardado (placeholder)');
        });
    }

    // Botón filtros
    const btnFiltros = document.getElementById('btn-filtros');
    if (btnFiltros) {
        btnFiltros.addEventListener('click', function(){
            alert('Abrir filtros (placeholder)');
        });
    }
});