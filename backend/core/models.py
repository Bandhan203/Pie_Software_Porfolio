from django.db import models


class SiteSettings(models.Model):
    brand_name = models.CharField(max_length=200, default='ESTATE DIGITAL')
    tagline = models.CharField(max_length=500, blank=True, default='')
    logo = models.ImageField(upload_to='site/', blank=True, null=True)
    email = models.EmailField(blank=True, default='studio@estatedigital.com')
    description = models.TextField(blank=True, default='')
    copyright_text = models.CharField(max_length=500, blank=True, default='')
    meta_title = models.CharField(max_length=200, blank=True, default='')
    meta_description = models.TextField(blank=True, default='')

    class Meta:
        verbose_name = 'Site Settings'
        verbose_name_plural = 'Site Settings'

    def __str__(self):
        return self.brand_name

    def save(self, *args, **kwargs):
        if not self.pk and SiteSettings.objects.exists():
            existing = SiteSettings.objects.first()
            self.pk = existing.pk
        super().save(*args, **kwargs)


class SocialLink(models.Model):
    name = models.CharField(max_length=100)
    url = models.URLField(blank=True, default='#')
    icon = models.CharField(max_length=100, blank=True, default='')
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.name


class NavLink(models.Model):
    label = models.CharField(max_length=100)
    path = models.CharField(max_length=200)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.label


class FooterLinkCategory(models.Model):
    name = models.CharField(max_length=100)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']
        verbose_name_plural = 'Footer Link Categories'

    def __str__(self):
        return self.name


class FooterLink(models.Model):
    category = models.ForeignKey(
        FooterLinkCategory, on_delete=models.CASCADE, related_name='links'
    )
    label = models.CharField(max_length=100)
    path = models.CharField(max_length=200, default='#')
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f'{self.category.name} -> {self.label}'


class PageContent(models.Model):
    page_slug = models.CharField(max_length=50, db_index=True)
    section_key = models.CharField(max_length=100, db_index=True)
    label = models.CharField(max_length=200, blank=True, default='')
    title = models.CharField(max_length=500, blank=True, default='')
    subtitle = models.CharField(max_length=500, blank=True, default='')
    description = models.TextField(blank=True, default='')
    content_text = models.TextField(blank=True, default='')
    image = models.ImageField(upload_to='pages/', blank=True, null=True)
    image_url = models.URLField(max_length=1000, blank=True, default='')
    cta_text = models.CharField(max_length=200, blank=True, default='')
    cta_link = models.CharField(max_length=200, blank=True, default='')
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']
        unique_together = ['page_slug', 'section_key']

    def __str__(self):
        return f'{self.page_slug} / {self.section_key}'

    def get_image(self):
        if self.image:
            return self.image.url
        return self.image_url or ''
