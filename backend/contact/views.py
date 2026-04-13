from rest_framework import viewsets, generics, status
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.response import Response
from .models import OfficeLocation, ProjectNatureOption, ContactSubmission
from .serializers import (
    OfficeLocationSerializer, ProjectNatureOptionSerializer,
    ContactSubmissionSerializer,
)


class OfficeLocationListView(generics.ListAPIView):
    queryset = OfficeLocation.objects.all()
    serializer_class = OfficeLocationSerializer
    permission_classes = [AllowAny]
    pagination_class = None


class ProjectNatureOptionListView(generics.ListAPIView):
    queryset = ProjectNatureOption.objects.filter(is_active=True)
    serializer_class = ProjectNatureOptionSerializer
    permission_classes = [AllowAny]
    pagination_class = None


class ContactSubmissionCreateView(generics.CreateAPIView):
    serializer_class = ContactSubmissionSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        return Response(
            {'message': 'Your inquiry has been submitted successfully.'},
            status=status.HTTP_201_CREATED,
        )


# Admin CRUD

class OfficeLocationAdminViewSet(viewsets.ModelViewSet):
    queryset = OfficeLocation.objects.all()
    serializer_class = OfficeLocationSerializer
    permission_classes = [IsAdminUser]
    pagination_class = None


class ProjectNatureOptionAdminViewSet(viewsets.ModelViewSet):
    queryset = ProjectNatureOption.objects.all()
    serializer_class = ProjectNatureOptionSerializer
    permission_classes = [IsAdminUser]
    pagination_class = None


class ContactSubmissionAdminViewSet(viewsets.ModelViewSet):
    queryset = ContactSubmission.objects.all()
    serializer_class = ContactSubmissionSerializer
    permission_classes = [IsAdminUser]
    pagination_class = None
