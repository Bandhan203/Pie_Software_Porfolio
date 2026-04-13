from django.contrib import admin
from .models import (
    SiteSettings, SocialLink, NavLink,
    FooterLinkCategory, FooterLink, PageContent,
)


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    list_display = ['brand_name', 'email', 'tagline']

    def has_add_permission(self, request):
        return not SiteSettings.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(SocialLink)
class SocialLinkAdmin(admin.ModelAdmin):
    list_display = ['name', 'url', 'order']
    list_editable = ['url', 'order']
    ordering = ['order']


@admin.register(NavLink)
class NavLinkAdmin(admin.ModelAdmin):
    list_display = ['label', 'path', 'order', 'is_active']
    list_editable = ['path', 'order', 'is_active']
    ordering = ['order']


class FooterLinkInline(admin.TabularInline):
    model = FooterLink
    extra = 1


@admin.register(FooterLinkCategory)
class FooterLinkCategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'order']
    list_editable = ['order']
    inlines = [FooterLinkInline]


@admin.register(PageContent)
class PageContentAdmin(admin.ModelAdmin):
    list_display = ['page_slug', 'section_key', 'title', 'order']
    list_filter = ['page_slug']
    list_editable = ['order']
    search_fields = ['page_slug', 'section_key', 'title', 'description']
