from django.urls import path
from . import views

urlpatterns = [
    path('', views.home_view, name='home'),
    path('about/', views.about_view, name='about'),
    path('configurator/', views.configurator_view, name='configurator'),
    path('signup/', views.signup_view, name='signup'),
]
