from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'services', views.ServiceAdminViewSet, basename='admin-services')
router.register(r'service-features', views.ServiceFeatureAdminViewSet, basename='admin-service-features')
router.register(r'projects', views.ProjectAdminViewSet, basename='admin-projects')
router.register(r'process-steps', views.ProcessStepAdminViewSet, basename='admin-process-steps')
router.register(r'team-members', views.TeamMemberAdminViewSet, basename='admin-team-members')
router.register(r'testimonials', views.TestimonialAdminViewSet, basename='admin-testimonials')
router.register(r'estate-principles', views.EstatePrincipleAdminViewSet, basename='admin-estate-principles')

public_urlpatterns = [
    path('services/', views.ServiceListView.as_view(), name='services'),
    path('projects/', views.ProjectListView.as_view(), name='projects'),
    path('process-steps/', views.ProcessStepListView.as_view(), name='process-steps'),
    path('team-members/', views.TeamMemberListView.as_view(), name='team-members'),
    path('testimonials/', views.TestimonialListView.as_view(), name='testimonials'),
    path('estate-principles/', views.EstatePrincipleListView.as_view(), name='estate-principles'),
]

admin_urlpatterns = [
    path('', include(router.urls)),
]
