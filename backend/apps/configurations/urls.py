from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ConfigurationViewSet, ConfigurationPresetViewSet

router = DefaultRouter()
router.register(r'configurations', ConfigurationViewSet, basename='configuration')
router.register(r'presets', ConfigurationPresetViewSet, basename='preset')

urlpatterns = [
    path('', include(router.urls)),
]
