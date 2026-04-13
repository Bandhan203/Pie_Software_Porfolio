from rest_framework import serializers
from .models import OfficeLocation, ProjectNatureOption, ContactSubmission


class OfficeLocationSerializer(serializers.ModelSerializer):
    class Meta:
        model = OfficeLocation
        fields = '__all__'


class ProjectNatureOptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectNatureOption
        fields = '__all__'


class ContactSubmissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactSubmission
        fields = '__all__'
        read_only_fields = ['created_at', 'is_read']
