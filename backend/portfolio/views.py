from rest_framework import viewsets, generics
from rest_framework.permissions import AllowAny, IsAdminUser
from django_filters.rest_framework import DjangoFilterBackend
from .models import (
    Service, ServiceFeature, Project, ProcessStep,
    TeamMember, Testimonial, EstatePrinciple,
)
from .serializers import (
    ServiceSerializer, ServiceFeatureSerializer, ProjectSerializer,
    ProcessStepSerializer, TeamMemberSerializer, TestimonialSerializer,
    EstatePrincipleSerializer,
)


class ServiceListView(generics.ListAPIView):
    queryset = Service.objects.filter(is_active=True).prefetch_related('features')
    serializer_class = ServiceSerializer
    permission_classes = [AllowAny]
    pagination_class = None


class ProjectListView(generics.ListAPIView):
    serializer_class = ProjectSerializer
    permission_classes = [AllowAny]
    pagination_class = None
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['is_featured']

    def get_queryset(self):
        return Project.objects.all()


class ProcessStepListView(generics.ListAPIView):
    queryset = ProcessStep.objects.all()
    serializer_class = ProcessStepSerializer
    permission_classes = [AllowAny]
    pagination_class = None


class TeamMemberListView(generics.ListAPIView):
    queryset = TeamMember.objects.filter(is_active=True)
    serializer_class = TeamMemberSerializer
    permission_classes = [AllowAny]
    pagination_class = None


class TestimonialListView(generics.ListAPIView):
    serializer_class = TestimonialSerializer
    permission_classes = [AllowAny]
    pagination_class = None
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['is_featured']

    def get_queryset(self):
        return Testimonial.objects.all()


class EstatePrincipleListView(generics.ListAPIView):
    queryset = EstatePrinciple.objects.all()
    serializer_class = EstatePrincipleSerializer
    permission_classes = [AllowAny]
    pagination_class = None


# Admin CRUD

class ServiceAdminViewSet(viewsets.ModelViewSet):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer
    permission_classes = [IsAdminUser]
    pagination_class = None


class ServiceFeatureAdminViewSet(viewsets.ModelViewSet):
    queryset = ServiceFeature.objects.all()
    serializer_class = ServiceFeatureSerializer
    permission_classes = [IsAdminUser]
    pagination_class = None


class ProjectAdminViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer
    permission_classes = [IsAdminUser]
    pagination_class = None


class ProcessStepAdminViewSet(viewsets.ModelViewSet):
    queryset = ProcessStep.objects.all()
    serializer_class = ProcessStepSerializer
    permission_classes = [IsAdminUser]
    pagination_class = None


class TeamMemberAdminViewSet(viewsets.ModelViewSet):
    queryset = TeamMember.objects.all()
    serializer_class = TeamMemberSerializer
    permission_classes = [IsAdminUser]
    pagination_class = None


class TestimonialAdminViewSet(viewsets.ModelViewSet):
    queryset = Testimonial.objects.all()
    serializer_class = TestimonialSerializer
    permission_classes = [IsAdminUser]
    pagination_class = None


class EstatePrincipleAdminViewSet(viewsets.ModelViewSet):
    queryset = EstatePrinciple.objects.all()
    serializer_class = EstatePrincipleSerializer
    permission_classes = [IsAdminUser]
    pagination_class = None
