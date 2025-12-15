from django.shortcuts import render
from django.http import JsonResponse
from django.db.models import Q
from .models import PuntoReciclaje, TipoMaterial, Reporte
from django.shortcuts import redirect
from django.views.decorators.http import require_http_methods

from django.contrib.auth import authenticate, login, logout
from django.views.decorators.http import require_POST
from django.contrib.auth.models import User
from django.views.decorators.csrf import ensure_csrf_cookie


@ensure_csrf_cookie
def mapa_view(request):
    tipos_material = TipoMaterial.objects.all()
    return render(request, 'mapa_reciclaje/index.html', {
        'tipos_material': tipos_material
    })

def puntos_api(request):
    tipo_filtro = request.GET.get('tipo')
    q = request.GET.get('q')
    puntos = PuntoReciclaje.objects.filter(activo=True)
    
    if tipo_filtro:
        puntos = puntos.filter(materiales__nombre=tipo_filtro)
    if q:
        puntos = puntos.filter(Q(nombre__icontains=q) | Q(direccion__icontains=q))
    
    data = []
    for punto in puntos:
        materiales = [{'nombre': m.nombre, 'nombre_display': m.get_nombre_display(), 'color': m.color} for m in punto.materiales.all()]
        data.append({
            'id': punto.id,
            'nombre': punto.nombre,
            'direccion': punto.direccion,
            'lat': float(punto.latitud),
            'lng': float(punto.longitud),
            'materiales': materiales
        })
    
    return JsonResponse(data, safe=False)


def whoami_api(request):
    """Return JSON with authentication status and username (if logged in)."""
    user = request.user
    return JsonResponse({
        'authenticated': bool(user and user.is_authenticated),
        'username': user.username if user and user.is_authenticated else ''
    })


# Placeholder views for auth and panels (minimal, non-destructive)
@ensure_csrf_cookie
def login_view(request):
    # Server-side authentication using Django auth
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')
        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)
            return redirect('mapa')
        else:
            return render(request, 'mapa_reciclaje/login.html', {'error': 'Usuario o contraseña inválidos'})
    return render(request, 'mapa_reciclaje/login.html')


@ensure_csrf_cookie
def register_view(request):
    if request.method == 'POST':
        name = request.POST.get('name')
        email = request.POST.get('email')
        password = request.POST.get('password')
        if not name or not email or not password:
            return render(request, 'mapa_reciclaje/register.html', {'error': 'Completa todos los campos'})
        # Create user (username = name)
        if User.objects.filter(username=name).exists() or User.objects.filter(email=email).exists():
            return render(request, 'mapa_reciclaje/register.html', {'error': 'El usuario o email ya existe'})
        user = User.objects.create_user(username=name, email=email, password=password)
        login(request, user)
        return redirect('mapa')
    return render(request, 'mapa_reciclaje/register.html')


@require_POST
def logout_view(request):
    logout(request)
    return redirect('mapa')


@require_http_methods(['GET', 'POST'])
def reporte_problema_view(request):
    if request.method == 'POST':
        punto_id = request.POST.get('punto') or request.POST.get('punto_id')
        descripcion = request.POST.get('descripcion', '').strip()
        if not punto_id or not descripcion:
            puntos = PuntoReciclaje.objects.filter(activo=True)
            return render(request, 'mapa_reciclaje/reporte_problema.html', {'puntos': puntos, 'error': 'Selecciona un punto y escribe la descripción'})
        try:
            punto = PuntoReciclaje.objects.get(pk=int(punto_id), activo=True)
        except (PuntoReciclaje.DoesNotExist, ValueError):
            puntos = PuntoReciclaje.objects.filter(activo=True)
            return render(request, 'mapa_reciclaje/reporte_problema.html', {'puntos': puntos, 'error': 'Punto inválido'})
        user = request.user if request.user.is_authenticated else None
        Reporte.objects.create(usuario=user, punto=punto, descripcion=descripcion)
        return redirect('panel_usuario')
    puntos = PuntoReciclaje.objects.filter(activo=True)
    return render(request, 'mapa_reciclaje/reporte_problema.html', {'puntos': puntos})


def panel_usuario_view(request):
    return render(request, 'mapa_reciclaje/panel_usuario.html')


def panel_soporte_view(request):
    # List reportes for soporte
    reportes = Reporte.objects.all().order_by('-creado_en')[:200]
    return render(request, 'mapa_reciclaje/panel_soporte.html', {'reportes': reportes})


def panel_admin_view(request):
    reportes = Reporte.objects.all().order_by('-creado_en')[:200]
    return render(request, 'mapa_reciclaje/panel_admin.html', {'reportes': reportes})


@require_http_methods(['POST'])
def crear_tipo_view(request):
    # Placeholder: do not modify existing TipoMaterial choices; just redirect
    return redirect('panel_admin')


def punto_detalle_view(request, pk):
    try:
        punto = PuntoReciclaje.objects.get(pk=pk, activo=True)
    except PuntoReciclaje.DoesNotExist:
        return render(request, 'mapa_reciclaje/panel_usuario.html')
    return render(request, 'mapa_reciclaje/detalle_punto.html', {'punto': punto})


def sobre_nosotros_view(request):
    return render(request, 'mapa_reciclaje/sobre_nosotros.html')