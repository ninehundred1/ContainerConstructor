from django.urls import path
from . import views

urlpatterns = [
    path('', views.home_view, name='home'),
    path('about/', views.about_view, name='about'),
    path('configurator/', views.configurator_view, name='configurator'),
    path('your-builds/', views.your_builds_view, name='your_builds'),
    path('admin-submissions/', views.admin_submissions_view, name='admin_submissions'),
    path('admin-models/', views.admin_models_view, name='admin_models'),
    path('signup/', views.signup_view, name='signup'),
]
