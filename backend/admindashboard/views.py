from django.shortcuts import render, redirect
from django.contrib.auth.decorators import login_required
from django.contrib.auth import authenticate, login, logout


@login_required(login_url='/admin-dashboard/login/')
def dashboard_view(request):
    return render(request, 'admindashboard/dashboard.html')


def dashboard_login_view(request):
    error = ''
    if request.method == 'POST':
        username = request.POST.get('username', '')
        password = request.POST.get('password', '')
        user = authenticate(request, username=username, password=password)
        if user is not None and user.is_staff:
            login(request, user)
            return redirect('/admin-dashboard/')
        else:
            error = 'Invalid credentials or insufficient permissions.'
    return render(request, 'admindashboard/login.html', {'error': error})


@login_required(login_url='/admin-dashboard/login/')
def dashboard_logout_view(request):
    logout(request)
    return redirect('/admin-dashboard/login/')
