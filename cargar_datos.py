import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'reciclaje_rm.settings')
django.setup()

from mapa_reciclaje.models import TipoMaterial, PuntoReciclaje

# Crear tipos de materiales
tipos = [
    ('aluminio', '#FF6B6B'),
    ('carton', '#4ECDC4'),
    ('vidrio', '#45B7D1'),
    ('plastico', '#96CEB4'),
    ('papel', '#FFEAA7'),
]

for nombre, color in tipos:
    tipo, created = TipoMaterial.objects.get_or_create(
        nombre=nombre,
        defaults={'color': color}
    )
    if created:
        print(f"Creado tipo: {tipo}")

# Puntos de reciclaje de ejemplo en Santiago
puntos_ejemplo = [
    {
        'nombre': 'Punto Verde Las Condes',
        'direccion': 'Av. Apoquindo 4501, Las Condes',
        'latitud': -33.4172,
        'longitud': -70.5476,
        'materiales': ['aluminio', 'vidrio', 'plastico']
    },
    {
        'nombre': 'Centro de Reciclaje Providencia',
        'direccion': 'Av. Providencia 1208, Providencia',
        'latitud': -33.4378,
        'longitud': -70.6344,
        'materiales': ['carton', 'papel', 'plastico']
    },
    {
        'nombre': 'Punto Limpio Ñuñoa',
        'direccion': 'Av. Grecia 8500, Ñuñoa',
        'latitud': -33.4569,
        'longitud': -70.5969,
        'materiales': ['aluminio', 'carton', 'vidrio']
    },
    {
        'nombre': 'EcoPunto Maipú',
        'direccion': 'Av. Pajaritos 1783, Maipú',
        'latitud': -33.5089,
        'longitud': -70.7394,
        'materiales': ['vidrio', 'plastico', 'papel']
    },
    {
        'nombre': 'Reciclaje San Miguel',
        'direccion': 'Gran Avenida 4201, San Miguel',
        'latitud': -33.4967,
        'longitud': -70.6394,
        'materiales': ['aluminio', 'carton']
    }
]

for punto_data in puntos_ejemplo:
    materiales = punto_data.pop('materiales')
    punto, created = PuntoReciclaje.objects.get_or_create(
        nombre=punto_data['nombre'],
        defaults=punto_data
    )
    
    if created:
        for material_nombre in materiales:
            material = TipoMaterial.objects.get(nombre=material_nombre)
            punto.materiales.add(material)
        print(f"Creado punto: {punto.nombre}")

print("Datos cargados exitosamente!")