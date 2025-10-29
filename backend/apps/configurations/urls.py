from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ConfigurationViewSet, ConfigurationPresetViewSet, SubmissionViewSet

router = DefaultRouter()
router.register(r'configurations', ConfigurationViewSet, basename='configuration')
router.register(r'presets', ConfigurationPresetViewSet, basename='preset')
router.register(r'admin/submissions', SubmissionViewSet, basename='submission')

urlpatterns = [
    path('', include(router.urls)),
]
