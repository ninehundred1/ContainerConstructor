from django.db import models
from django.core.validators import MinValueValidator, EmailValidator
from apps.configurations.models import Configuration
import uuid


class Quote(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('reviewed', 'Reviewed'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
        ('expired', 'Expired'),
    ]
    
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    configuration = models.ForeignKey(Configuration, on_delete=models.CASCADE, related_name='quotes')
    
    customer_name = models.CharField(max_length=200)
    customer_email = models.EmailField(validators=[EmailValidator()])
    customer_phone = models.CharField(max_length=20)
    company_name = models.CharField(max_length=200, blank=True)
    
    event_date = models.DateField()
    event_location = models.CharField(max_length=500)
    duration_days = models.IntegerField(validators=[MinValueValidator(1)])
    
    requirements = models.TextField(help_text="Additional requirements or notes")
    
    estimated_price = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(0)])
    final_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    admin_notes = models.TextField(blank=True)
    
    expires_at = models.DateTimeField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['status', '-created_at']),
            models.Index(fields=['customer_email']),
            models.Index(fields=['-created_at']),
        ]
    
    def __str__(self):
        return f"Quote {self.id} - {self.customer_name} ({self.get_status_display()})"


class QuoteStatusHistory(models.Model):
    quote = models.ForeignKey(Quote, on_delete=models.CASCADE, related_name='status_history')
    status = models.CharField(max_length=20, choices=Quote.STATUS_CHOICES)
    notes = models.TextField(blank=True)
    changed_by = models.CharField(max_length=100, help_text="Admin username or system")
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name_plural = "Quote status histories"
        indexes = [
            models.Index(fields=['quote', '-created_at']),
        ]
    
    def __str__(self):
        return f"{self.quote.id} - {self.status} at {self.created_at}"
