from django.urls import path
from . import views

urlpatterns = [
    path('', views.mapa_view, name='mapa'),
    path('api/puntos/', views.puntos_api, name='puntos_api'),
    path('api/whoami/', views.whoami_api, name='whoami_api'),
    path('login/', views.login_view, name='login'),
    path('register/', views.register_view, name='register'),
    path('logout/', views.logout_view, name='logout'),
    path('reporte/', views.reporte_problema_view, name='reporte_problema'),
    path('panel/usuario/', views.panel_usuario_view, name='panel_usuario'),
    path('panel/soporte/', views.panel_soporte_view, name='panel_soporte'),
    path('panel/admin/', views.panel_admin_view, name='panel_admin'),
    path('crear_tipo/', views.crear_tipo_view, name='crear_tipo'),
    path('punto/<int:pk>/', views.punto_detalle_view, name='punto_detalle'),
    path('sobre/', views.sobre_nosotros_view, name='sobre'),
]