from django.urls import path
from .views import register_view, logout_view

urlpatterns = [
    path('auth/register/', register_view, name='register'),
    path('auth/logout/', logout_view, name='logout'),
]
