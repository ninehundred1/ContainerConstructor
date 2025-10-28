from django.shortcuts import render, redirect
from django.contrib.auth import login
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from apps.accounts.models import User


def home_view(request):
    return render(request, 'home.html')


def about_view(request):
    return render(request, 'about.html')


@login_required
def configurator_view(request):
    return render(request, 'configurator.html')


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
