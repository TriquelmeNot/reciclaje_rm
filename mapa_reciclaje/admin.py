from django.contrib import admin
from .models import TipoMaterial, PuntoReciclaje
from .models import Reporte

@admin.register(TipoMaterial)
class TipoMaterialAdmin(admin.ModelAdmin):
    list_display = ['nombre', 'color']

@admin.register(PuntoReciclaje)
class PuntoReciclajeAdmin(admin.ModelAdmin):
    list_display = ['nombre', 'direccion', 'activo']
    list_filter = ['activo', 'materiales']
    filter_horizontal = ['materiales']


@admin.register(Reporte)
class ReporteAdmin(admin.ModelAdmin):
    list_display = ['id', 'punto', 'usuario', 'estado', 'creado_en']
    list_filter = ['estado']
    search_fields = ['punto__nombre', 'usuario__username', 'descripcion']