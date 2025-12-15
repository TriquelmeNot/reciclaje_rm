# ReciclaFacil - Informe de producto y prototipo

## Perfiles de usuario

1. Usuario general
   - Acceso: registro/login
   - Acciones: Ver mapa, buscar puntos, ver detalle de punto, reportar problemas

2. Usuario soporte
   - Acceso: login (rol soporte)
   - Acciones: Ver y gestionar reportes, cambiar estado de reportes, ver detalles de puntos

3. Administrador
   - Acceso: login (rol admin)
   - Acciones: Gestionar tipos de material, ver reportes, gestionar usuarios

---

## Funcionalidades

Must Have:
- Visualizar mapa con puntos de reciclaje (Home/Mapa)
- Filtrar por tipo de material
- Buscar por nombre/dirección
- Ver detalle de cada punto (materiales, horario, dirección)
- Reportar problemas en un punto
- Paneles para soporte y admin básicos
- Autenticación básica (login/registro)

Should Have:
- Gestión de reportes por soporte (estadísticas básicas)
- Edición/creación de puntos desde admin
- Colores y leyenda por tipo de material
- Clustering de marcadores en el mapa

Could Have:
- Geocodificación avanzada (autocomplete de direcciones)
- Importación masiva de puntos
- Notificaciones para soporte/administrador
- Mapas offline / caché

---

## Pantallas y jerarquía de información

Nivel 1 (principal):
- Home (index.html) — Mapa + búsqueda + filtros

Nivel 2 (secundarias):
- Detalle del punto (detalle_punto.html)
- Filtros (modal o panel)

Nivel 3 (soporte/admin):
- Paneles: `panel_usuario.html`, `panel_soporte.html`, `panel_admin.html`

Información más relevante por pantalla:
- Home: Mapa, búsqueda, botón filtros
- Detalle: nombre, dirección, materiales aceptados, horario, botón reportar
- Reporte: formulario con punto y descripción
- Paneles: tablas con reportes, formularios de administración

---

## Mapa del sitio (Mermaid)

```mermaid
flowchart TD
    Home[index.html\nHome / Mapa]
    Detalle[detalle_punto.html\nDetalle del Punto]
    Reporte[reporte_problema.html\nReportar Problema]
    Login[login.html\nLogin]
    Register[register.html\nRegistro]
    PanelUsuario[panel_usuario.html\nPanel Usuario]
    PanelSoporte[panel_soporte.html\nPanel Soporte]
    PanelAdmin[panel_admin.html\nPanel Admin]

    Home --> Detalle
    Detalle --> Reporte
    Home --> Login
    Home --> Register
    Login --> PanelUsuario
    Login --> PanelSoporte
    Login --> PanelAdmin
    PanelAdmin --> PanelSoporte
    PanelSoporte --> PanelAdmin
    PanelUsuario --> Home
    PanelSoporte --> Home
    PanelAdmin --> Home
```

---

## Prototipo y especificaciones visuales

- Todos los HTML creados como placeholders en `frontend/` con enlaces entre ellos.
- CSS global `css/styles.css` con variables y estilos base.
- `js/map.js` placeholder para inicializar mapa.
- `js/app.js` con navegación y formularios placeholder.

---

## Visual Studio / Desarrollo

Archivos creados (en `frontend/`):
- index.html — Home + mapa placeholder
- login.html
- register.html
- detalle_punto.html
- reporte_problema.html
- panel_usuario.html
- panel_soporte.html
- panel_admin.html
- css/styles.css
- js/map.js
- js/app.js
- REPORT.md — este informe

---

## Notas finales

- No se han modificado los archivos backend existentes.
- Todos los cambios son front-end y sirven como prototipo estático; la integración con Django se puede hacer sirviendo estos archivos desde plantillas o incluyendo su contenido en la estructura `mapa_reciclaje/templates/`.
- Si quieres que mueva estos archivos dentro de la app Django (por ejemplo, a `mapa_reciclaje/templates/...` y `static/...`), lo hago a continuación.
- Nota: La plantilla antigua `mapa.html` fue «migrada» a `index.html`. `mapa.html` ahora contiene una redirección a la raíz y la versión antigua se guarda en `mapa.html.deprecated`.
 - Autenticación de prototipo: el registro e inicio de sesión ahora se guardan y validan en el navegador usando LocalStorage (clave `reciclaje_rm_users` y `reciclaje_rm_current_user`). Esto permite probar flujos de registro/login/cierre de sesión de forma local sin backend de autenticación.
 - Usuarios de pruebas (seeded): para facilitar pruebas, se incluyen dos cuentas pre-creadas en LocalStorage: `admin`/`admin` (rol admin) y `soporte`/`soporte` (rol soporte). El registro a través de UI crea usuarios con rol 'usuario' únicamente.
 - Interfaz 'Reciclar': reemplazamos las múltiples botones de filtro por un botón dropdown 'Reciclar' (menu) que lista: Todos, Latas de Aluminio, Cartón, Vidrio, Plástico y Papel. Preservamos la funcionalidad: seleccionar una opción filtra el mapa usando `/api/puntos/?tipo=...`.
 - Sobre Nosotros: añadimos una página `sobre_nosotros.html` con texto comercial (Reciclaje_RM, ayuda a la ciudadanía, estudiantes de Instituto Inacap) y un placeholder de imagen; link en el footer.
 - UI y roles: añadimos un menú de roles visible tras login, con enlaces a `panel/usuario`, `panel/soporte` y `panel/admin`. Las cuentas registradas mediante la UI tienen rol 'usuario' y no pueden crear admin/soporte; admin/soporte están seeded para pruebas.
 - Reducción del mapa: el mapa se ha reducido a 420px de alto para mejor encuadre.
 - Título centrado: el título "Puntos de Reciclaje - Región Metropolitana de Chile" se muestra centrado en pantalla.
