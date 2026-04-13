from django.db import models


class Service(models.Model):
    number = models.CharField(max_length=10, default='01')
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True, default='')
    image = models.ImageField(upload_to='services/', blank=True, null=True)
    image_url = models.URLField(max_length=1000, blank=True, default='')
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f'{self.number} - {self.title}'

    def get_image(self):
        if self.image:
            return self.image.url
        return self.image_url or ''


class ServiceFeature(models.Model):
    service = models.ForeignKey(
        Service, on_delete=models.CASCADE, related_name='features'
    )
    icon_name = models.CharField(max_length=100, blank=True, default='')
    label = models.CharField(max_length=200)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f'{self.service.title} -> {self.label}'


class Project(models.Model):
    title = models.CharField(max_length=200)
    category = models.CharField(max_length=200, blank=True, default='')
    description = models.TextField(blank=True, default='')
    image = models.ImageField(upload_to='projects/', blank=True, null=True)
    image_url = models.URLField(max_length=1000, blank=True, default='')
    grid_class = models.CharField(max_length=300, blank=True, default='')
    order = models.PositiveIntegerField(default=0)
    is_featured = models.BooleanField(default=False)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title

    def get_image(self):
        if self.image:
            return self.image.url
        return self.image_url or ''


class ProcessStep(models.Model):
    icon_name = models.CharField(max_length=100, blank=True, default='')
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True, default='')
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title


class TeamMember(models.Model):
    name = models.CharField(max_length=200)
    role = models.CharField(max_length=200, blank=True, default='')
    description = models.TextField(blank=True, default='')
    image = models.ImageField(upload_to='team/', blank=True, null=True)
    image_url = models.URLField(max_length=1000, blank=True, default='')
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.name

    def get_image(self):
        if self.image:
            return self.image.url
        return self.image_url or ''


class Testimonial(models.Model):
    quote = models.TextField()
    author_name = models.CharField(max_length=200)
    author_role = models.CharField(max_length=200, blank=True, default='')
    author_company = models.CharField(max_length=200, blank=True, default='')
    is_featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f'{self.author_name} - {self.author_company}'


class EstatePrinciple(models.Model):
    label = models.CharField(max_length=200)
    description = models.TextField(blank=True, default='')
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.label
