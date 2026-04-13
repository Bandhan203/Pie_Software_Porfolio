from django.contrib import admin
from .models import OfficeLocation, ProjectNatureOption, ContactSubmission


@admin.register(OfficeLocation)
class OfficeLocationAdmin(admin.ModelAdmin):
    list_display = ['city', 'email', 'phone', 'order']
    list_editable = ['order']


@admin.register(ProjectNatureOption)
class ProjectNatureOptionAdmin(admin.ModelAdmin):
    list_display = ['label', 'order', 'is_active']
    list_editable = ['order', 'is_active']


@admin.register(ContactSubmission)
class ContactSubmissionAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'project_nature', 'created_at', 'is_read']
    list_filter = ['is_read', 'created_at', 'project_nature']
    list_editable = ['is_read']
    search_fields = ['name', 'email', 'company']
    readonly_fields = ['created_at']
