from django.contrib import admin
from .models import Configuration, ConfigurationPreset


@admin.register(Configuration)
class ConfigurationAdmin(admin.ModelAdmin):
    list_display = ['name', 'user', 'is_public', 'view_count', 'has_preset', 'created_at', 'updated_at']
    list_filter = ['is_public', 'created_at', 'updated_at']
    search_fields = ['name', 'description', 'user__username', 'user__email']
    readonly_fields = ['id', 'view_count', 'last_viewed_at', 'created_at', 'updated_at']
    actions = ['promote_to_preset']
    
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
    
    def has_preset(self, obj):
        return hasattr(obj, 'preset')
    has_preset.boolean = True
    has_preset.short_description = 'Is Preset'
    
    def promote_to_preset(self, request, queryset):
        count = 0
        for config in queryset:
            if not hasattr(config, 'preset'):
                ConfigurationPreset.objects.create(
                    configuration=config,
                    name=config.name,
                    description=config.description,
                    thumbnail_url=config.thumbnail_url,
                    created_by=request.user
                )
                count += 1
        self.message_user(request, f'{count} configuration(s) promoted to presets.')
    promote_to_preset.short_description = 'Promote selected to presets'


@admin.register(ConfigurationPreset)
class ConfigurationPresetAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'sort_order', 'is_active', 'usage_count', 'created_by', 'created_at']
    list_filter = ['is_active', 'category', 'created_at']
    search_fields = ['name', 'description', 'category']
    readonly_fields = ['id', 'usage_count', 'created_at', 'updated_at']
    list_editable = ['sort_order', 'is_active']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('id', 'configuration', 'name', 'description')
        }),
        ('Categorization', {
            'fields': ('category', 'sort_order')
        }),
        ('Assets', {
            'fields': ('thumbnail_url',)
        }),
        ('Visibility', {
            'fields': ('is_active',)
        }),
        ('Statistics', {
            'fields': ('usage_count',),
            'classes': ('collapse',)
        }),
        ('Metadata', {
            'fields': ('created_by', 'created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    def get_queryset(self, request):
        qs = super().get_queryset(request)
        return qs.select_related('configuration', 'created_by')
