from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'social-links', views.SocialLinkAdminViewSet, basename='admin-social-links')
router.register(r'nav-links', views.NavLinkAdminViewSet, basename='admin-nav-links')
router.register(r'footer-categories', views.FooterLinkCategoryAdminViewSet, basename='admin-footer-categories')
router.register(r'footer-links', views.FooterLinkAdminViewSet, basename='admin-footer-links')
router.register(r'page-content', views.PageContentAdminViewSet, basename='admin-page-content')

public_urlpatterns = [
    path('site-settings/', views.SiteSettingsView.as_view(), name='site-settings'),
    path('social-links/', views.SocialLinkListView.as_view(), name='social-links'),
    path('nav-links/', views.NavLinkListView.as_view(), name='nav-links'),
    path('footer-links/', views.FooterLinkCategoryListView.as_view(), name='footer-links'),
    path('page-content/', views.PageContentListView.as_view(), name='page-content'),
]

admin_urlpatterns = [
    path('site-settings/', views.SiteSettingsAdminView.as_view(), name='admin-site-settings'),
    path('', include(router.urls)),
]
