from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ConfigurationViewSet

router = DefaultRouter()
router.register(r'configurations', ConfigurationViewSet, basename='configuration')

urlpatterns = [
    path('', include(router.urls)),
]
