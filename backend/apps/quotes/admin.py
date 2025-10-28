from django.contrib import admin
from django.utils.html import format_html
from .models import Quote, QuoteStatusHistory


class QuoteStatusHistoryInline(admin.TabularInline):
    model = QuoteStatusHistory
    extra = 0
    readonly_fields = ['status', 'notes', 'changed_by', 'created_at']
    can_delete = False
    
    def has_add_permission(self, request, obj=None):
        return False


@admin.register(Quote)
class QuoteAdmin(admin.ModelAdmin):
    list_display = [
        'id', 'customer_name', 'customer_email', 'event_date',
        'status_badge', 'estimated_price', 'final_price', 'created_at'
    ]
    list_filter = ['status', 'event_date', 'created_at']
    search_fields = [
        'customer_name', 'customer_email', 'customer_phone',
        'company_name', 'event_location'
    ]
    readonly_fields = [
        'id', 'estimated_price', 'expires_at', 'created_at', 'updated_at'
    ]
    inlines = [QuoteStatusHistoryInline]
    
    fieldsets = (
        ('Quote Information', {
            'fields': ('id', 'configuration', 'status')
        }),
        ('Customer Details', {
            'fields': (
                'customer_name', 'customer_email', 'customer_phone',
                'company_name'
            )
        }),
        ('Event Details', {
            'fields': ('event_date', 'event_location', 'duration_days', 'requirements')
        }),
        ('Pricing', {
            'fields': ('estimated_price', 'final_price')
        }),
        ('Admin Notes', {
            'fields': ('admin_notes',)
        }),
        ('Metadata', {
            'fields': ('expires_at', 'created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    actions = ['approve_quotes', 'reject_quotes', 'mark_as_reviewed']
    
    def status_badge(self, obj):
        colors = {
            'pending': '#ffc107',
            'reviewed': '#17a2b8',
            'approved': '#28a745',
            'rejected': '#dc3545',
            'expired': '#6c757d',
        }
        color = colors.get(obj.status, '#6c757d')
        return format_html(
            '<span style="background-color: {}; color: white; padding: 3px 10px; '
            'border-radius: 3px; font-weight: bold;">{}</span>',
            color,
            obj.get_status_display()
        )
    status_badge.short_description = 'Status'
    
    def approve_quotes(self, request, queryset):
        count = 0
        for quote in queryset.filter(status='pending'):
            quote.status = 'approved'
            quote.save()
            QuoteStatusHistory.objects.create(
                quote=quote,
                status='approved',
                notes='Approved via admin bulk action',
                changed_by=request.user.username
            )
            count += 1
        self.message_user(request, f'{count} quote(s) approved successfully.')
    approve_quotes.short_description = 'Approve selected quotes'
    
    def reject_quotes(self, request, queryset):
        count = 0
        for quote in queryset.filter(status='pending'):
            quote.status = 'rejected'
            quote.save()
            QuoteStatusHistory.objects.create(
                quote=quote,
                status='rejected',
                notes='Rejected via admin bulk action',
                changed_by=request.user.username
            )
            count += 1
        self.message_user(request, f'{count} quote(s) rejected.')
    reject_quotes.short_description = 'Reject selected quotes'
    
    def mark_as_reviewed(self, request, queryset):
        count = queryset.filter(status='pending').update(status='reviewed')
        self.message_user(request, f'{count} quote(s) marked as reviewed.')
    mark_as_reviewed.short_description = 'Mark as reviewed'
    
    def get_queryset(self, request):
        qs = super().get_queryset(request)
        return qs.select_related('configuration', 'configuration__user')


@admin.register(QuoteStatusHistory)
class QuoteStatusHistoryAdmin(admin.ModelAdmin):
    list_display = ['quote', 'status', 'changed_by', 'created_at']
    list_filter = ['status', 'created_at']
    search_fields = ['quote__customer_name', 'quote__customer_email', 'notes']
    readonly_fields = ['quote', 'status', 'notes', 'changed_by', 'created_at']
    
    def has_add_permission(self, request):
        return False
    
    def has_delete_permission(self, request, obj=None):
        return False
