from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    ItemCategoryViewSet,
    ContainerTypeViewSet,
    PropItemViewSet,
    ColorOptionViewSet,
    InteriorStyleViewSet,
    EnvironmentViewSet
)

router = DefaultRouter()
router.register(r'categories', ItemCategoryViewSet, basename='category')
router.register(r'container-types', ContainerTypeViewSet, basename='containertype')
router.register(r'props', PropItemViewSet, basename='propitem')
router.register(r'colors', ColorOptionViewSet, basename='coloroption')
router.register(r'interiors', InteriorStyleViewSet, basename='interiorstyle')
router.register(r'environments', EnvironmentViewSet, basename='environment')

urlpatterns = [
    path('', include(router.urls)),
]
