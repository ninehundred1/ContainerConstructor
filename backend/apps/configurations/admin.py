from django.contrib import admin
from .models import Configuration


@admin.register(Configuration)
class ConfigurationAdmin(admin.ModelAdmin):
    list_display = ['name', 'user', 'is_public', 'view_count', 'created_at', 'updated_at']
    list_filter = ['is_public', 'created_at', 'updated_at']
    search_fields = ['name', 'description', 'user__username', 'user__email']
    readonly_fields = ['id', 'view_count', 'last_viewed_at', 'created_at', 'updated_at']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('id', 'user', 'name', 'description')
        }),
        ('Configuration Data', {
            'fields': ('config_data',)
        }),
        ('Assets', {
            'fields': ('thumbnail_url',)
        }),
        ('Visibility', {
            'fields': ('is_public',)
        }),
        ('Statistics', {
            'fields': ('view_count', 'last_viewed_at'),
            'classes': ('collapse',)
        }),
        ('Metadata', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    def get_queryset(self, request):
        qs = super().get_queryset(request)
        return qs.select_related('user')
