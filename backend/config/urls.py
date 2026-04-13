from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

from core.urls import public_urlpatterns as core_public, admin_urlpatterns as core_admin
from portfolio.urls import public_urlpatterns as portfolio_public, admin_urlpatterns as portfolio_admin
from contact.urls import public_urlpatterns as contact_public, admin_urlpatterns as contact_admin

urlpatterns = [
    path('admin/', admin.site.urls),

    # Public API
    path('api/', include(core_public)),
    path('api/', include(portfolio_public)),
    path('api/', include(contact_public)),

    # Admin API (auth required)
    path('api/admin/', include(core_admin)),
    path('api/admin/', include(portfolio_admin)),
    path('api/admin/', include(contact_admin)),

    # AG Grid Dashboard
    path('admin-dashboard/', include('admindashboard.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
