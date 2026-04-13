from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'office-locations', views.OfficeLocationAdminViewSet, basename='admin-office-locations')
router.register(r'project-nature-options', views.ProjectNatureOptionAdminViewSet, basename='admin-project-nature-options')
router.register(r'contact-submissions', views.ContactSubmissionAdminViewSet, basename='admin-contact-submissions')

public_urlpatterns = [
    path('office-locations/', views.OfficeLocationListView.as_view(), name='office-locations'),
    path('project-nature-options/', views.ProjectNatureOptionListView.as_view(), name='project-nature-options'),
    path('contact-submissions/', views.ContactSubmissionCreateView.as_view(), name='contact-submit'),
]

admin_urlpatterns = [
    path('', include(router.urls)),
]
