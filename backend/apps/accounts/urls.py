from django.urls import path
from .views import register_view

urlpatterns = [
    path('auth/register/', register_view, name='register'),
]
