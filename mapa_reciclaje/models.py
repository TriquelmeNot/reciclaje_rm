from django.db import models
from django.contrib.auth import get_user_model

class TipoMaterial(models.Model):
    TIPOS = [
        ('aluminio', 'Latas de Aluminio'),
        ('carton', 'Cartón'),
        ('vidrio', 'Vidrio'),
        ('plastico', 'Plástico'),
        ('papel', 'Papel'),
    ]
    
    nombre = models.CharField(max_length=20, choices=TIPOS, unique=True)
    color = models.CharField(max_length=7, default='#007bff')  # Color hex para el mapa
    
    def __str__(self):
        return dict(self.TIPOS)[self.nombre]

class PuntoReciclaje(models.Model):
    nombre = models.CharField(max_length=200)
    direccion = models.CharField(max_length=300)
    latitud = models.DecimalField(max_digits=10, decimal_places=8)
    longitud = models.DecimalField(max_digits=11, decimal_places=8)
    materiales = models.ManyToManyField(TipoMaterial)
    activo = models.BooleanField(default=True)
    
    def __str__(self):
        return self.nombre
    
    class Meta:
        verbose_name_plural = "Puntos de Reciclaje"


class Reporte(models.Model):
    ESTADOS = [
        ('nuevo', 'Nuevo'),
        ('en_proceso', 'En proceso'),
        ('resuelto', 'Resuelto'),
    ]

    usuario = models.ForeignKey(get_user_model(), null=True, blank=True, on_delete=models.SET_NULL)
    punto = models.ForeignKey(PuntoReciclaje, on_delete=models.CASCADE)
    descripcion = models.TextField()
    estado = models.CharField(max_length=20, choices=ESTADOS, default='nuevo')
    creado_en = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Reporte #{self.id} - {self.punto.nombre} - {self.estado}"