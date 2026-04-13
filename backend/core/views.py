from rest_framework import viewsets, generics
from rest_framework.permissions import AllowAny, IsAdminUser
from django_filters.rest_framework import DjangoFilterBackend
from .models import (
    SiteSettings, SocialLink, NavLink,
    FooterLinkCategory, FooterLink, PageContent,
)
from .serializers import (
    SiteSettingsSerializer, SocialLinkSerializer, NavLinkSerializer,
    FooterLinkCategorySerializer, FooterLinkSerializer, PageContentSerializer,
)


class SiteSettingsView(generics.RetrieveAPIView):
    serializer_class = SiteSettingsSerializer
    permission_classes = [AllowAny]

    def get_object(self):
        obj, _ = SiteSettings.objects.get_or_create(pk=1)
        return obj


class SocialLinkListView(generics.ListAPIView):
    queryset = SocialLink.objects.all()
    serializer_class = SocialLinkSerializer
    permission_classes = [AllowAny]
    pagination_class = None


class NavLinkListView(generics.ListAPIView):
    queryset = NavLink.objects.filter(is_active=True)
    serializer_class = NavLinkSerializer
    permission_classes = [AllowAny]
    pagination_class = None


class FooterLinkCategoryListView(generics.ListAPIView):
    queryset = FooterLinkCategory.objects.prefetch_related('links').all()
    serializer_class = FooterLinkCategorySerializer
    permission_classes = [AllowAny]
    pagination_class = None


class PageContentListView(generics.ListAPIView):
    serializer_class = PageContentSerializer
    permission_classes = [AllowAny]
    pagination_class = None
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['page_slug', 'section_key']

    def get_queryset(self):
        return PageContent.objects.all()


# Admin CRUD

class SiteSettingsAdminView(generics.RetrieveUpdateAPIView):
    serializer_class = SiteSettingsSerializer
    permission_classes = [IsAdminUser]

    def get_object(self):
        obj, _ = SiteSettings.objects.get_or_create(pk=1)
        return obj


class SocialLinkAdminViewSet(viewsets.ModelViewSet):
    queryset = SocialLink.objects.all()
    serializer_class = SocialLinkSerializer
    permission_classes = [IsAdminUser]
    pagination_class = None


class NavLinkAdminViewSet(viewsets.ModelViewSet):
    queryset = NavLink.objects.all()
    serializer_class = NavLinkSerializer
    permission_classes = [IsAdminUser]
    pagination_class = None


class FooterLinkCategoryAdminViewSet(viewsets.ModelViewSet):
    queryset = FooterLinkCategory.objects.all()
    serializer_class = FooterLinkCategorySerializer
    permission_classes = [IsAdminUser]
    pagination_class = None


class FooterLinkAdminViewSet(viewsets.ModelViewSet):
    queryset = FooterLink.objects.all()
    serializer_class = FooterLinkSerializer
    permission_classes = [IsAdminUser]
    pagination_class = None


class PageContentAdminViewSet(viewsets.ModelViewSet):
    queryset = PageContent.objects.all()
    serializer_class = PageContentSerializer
    permission_classes = [IsAdminUser]
    pagination_class = None
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['page_slug', 'section_key']
