from django.urls import path
from . import views

app_name = 'admindashboard'

urlpatterns = [
    path('', views.dashboard_view, name='dashboard'),
    path('login/', views.dashboard_login_view, name='login'),
    path('logout/', views.dashboard_logout_view, name='logout'),
]
