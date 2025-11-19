from django.shortcuts import render, redirect
from django.contrib.auth import login
from django.contrib.auth.decorators import login_required
from django.contrib.admin.views.decorators import staff_member_required
from django.contrib import messages
from django.conf import settings
from apps.accounts.models import User
from apps.configurations.models import Configuration
from apps.containers.models import ContainerType


def home_view(request):
    return render(request, 'home.html')


def about_view(request):
    return render(request, 'about.html')


@login_required
def configurator_view(request):
    return render(request, 'configurator.html', {'frontend_url': settings.FRONTEND_URL})


@login_required
def your_builds_view(request):
    configs = Configuration.objects.filter(user=request.user).order_by('-updated_at')
    
    for config in configs:
        if config.config_data and 'containers' in config.config_data:
            containers = config.config_data['containers']
            containers_sorted = sorted(containers, key=lambda x: x.get('price', 0), reverse=True)
            config.containers_sorted = containers_sorted
            config.daily_price = sum(c.get('price', 0) for c in containers)
            
            # Calculate total price based on rental period
            if config.rental_start and config.rental_end:
                days = (config.rental_end - config.rental_start).days
                config.rental_days = days
                config.total_price = config.daily_price * days
            else:
                config.rental_days = 0
                config.total_price = 0
        else:
            config.containers_sorted = []
            config.daily_price = 0
            config.rental_days = 0
            config.total_price = 0
    
    return render(request, 'your_builds.html', {'configurations': configs})


@staff_member_required
def admin_submissions_view(request):
    submissions = Configuration.objects.filter(is_submitted=True).select_related('user').order_by('-submitted_at')
    
    # Calculate prices for each submission
    for submission in submissions:
        if submission.config_data and 'containers' in submission.config_data:
            containers = submission.config_data['containers']
            submission.daily_price = sum(c.get('price', 0) for c in containers)
            
            # Calculate total price based on rental period
            if submission.rental_start and submission.rental_end:
                days = (submission.rental_end - submission.rental_start).days
                submission.rental_days = days
                submission.total_price = submission.daily_price * days
            else:
                submission.rental_days = 0
                submission.total_price = 0
        else:
            submission.daily_price = 0
            submission.rental_days = 0
            submission.total_price = 0
    
    return render(request, 'admin_submissions.html', {'submissions': submissions})


def admin_models_view(request):
    models = ContainerType.objects.all().order_by('name')
    return render(request, 'admin_models.html', {'models': models})


def signup_view(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        email = request.POST.get('email')
        password = request.POST.get('password')
        password_confirm = request.POST.get('password_confirm')
        first_name = request.POST.get('first_name', '')
        last_name = request.POST.get('last_name', '')
        phone_number = request.POST.get('phone_number', '')
        company_name = request.POST.get('company_name', '')
        
        if password != password_confirm:
            messages.error(request, 'Passwords do not match')
            return render(request, 'registration/signup.html', {
                'form': request.POST
            })
        
        if User.objects.filter(username=username).exists():
            messages.error(request, 'Username already exists')
            return render(request, 'registration/signup.html', {
                'form': request.POST
            })
        
        if User.objects.filter(email=email).exists():
            messages.error(request, 'Email already registered')
            return render(request, 'registration/signup.html', {
                'form': request.POST
            })
        
        user = User.objects.create_user(
            username=username,
            email=email,
            password=password,
            first_name=first_name,
            last_name=last_name,
            phone_number=phone_number,
            company_name=company_name
        )
        
        login(request, user)
        messages.success(request, f'Welcome, {username}!')
        return redirect('configurator')
    
    return render(request, 'registration/signup.html')
