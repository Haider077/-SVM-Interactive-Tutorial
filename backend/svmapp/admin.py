from django.contrib import admin
from .models import Experiment, DatasetMetadata

# Register your models here.

@admin.register(Experiment)
class ExperimentAdmin(admin.ModelAdmin):
    list_display = ['id', 'user', 'step', 'kernel_type', 'accuracy', 'n_support_vectors', 'created_at']
    list_filter = ['step', 'kernel_type', 'created_at']
    search_fields = ['user__username']
    readonly_fields = ['created_at']


@admin.register(DatasetMetadata)
class DatasetMetadataAdmin(admin.ModelAdmin):
    list_display = ['id', 'step', 'dataset_type', 'n_samples', 'n_classes', 'created_at']
    list_filter = ['step', 'dataset_type', 'created_at']
    readonly_fields = ['created_at']

