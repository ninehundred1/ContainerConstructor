from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    ContainerTypeViewSet,
    ColorOptionViewSet,
    InteriorStyleViewSet,
    EnvironmentViewSet
)

router = DefaultRouter()
router.register(r'container-types', ContainerTypeViewSet, basename='containertype')
router.register(r'colors', ColorOptionViewSet, basename='coloroption')
router.register(r'interiors', InteriorStyleViewSet, basename='interiorstyle')
router.register(r'environments', EnvironmentViewSet, basename='environment')

urlpatterns = [
    path('', include(router.urls)),
]
