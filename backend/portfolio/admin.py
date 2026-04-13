from django.contrib import admin
from .models import (
    Service, ServiceFeature, Project, ProcessStep,
    TeamMember, Testimonial, EstatePrinciple,
)


class ServiceFeatureInline(admin.TabularInline):
    model = ServiceFeature
    extra = 1


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ['number', 'title', 'order', 'is_active']
    list_editable = ['order', 'is_active']
    inlines = [ServiceFeatureInline]


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'order', 'is_featured']
    list_editable = ['order', 'is_featured']
    list_filter = ['is_featured', 'category']
    search_fields = ['title', 'category']


@admin.register(ProcessStep)
class ProcessStepAdmin(admin.ModelAdmin):
    list_display = ['title', 'icon_name', 'order']
    list_editable = ['order']


@admin.register(TeamMember)
class TeamMemberAdmin(admin.ModelAdmin):
    list_display = ['name', 'role', 'order', 'is_active']
    list_editable = ['order', 'is_active']


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ['author_name', 'author_company', 'is_featured', 'order']
    list_editable = ['is_featured', 'order']


@admin.register(EstatePrinciple)
class EstatePrincipleAdmin(admin.ModelAdmin):
    list_display = ['label', 'order']
    list_editable = ['order']
