"""
Django REST Framework serializers for SVM tutorial API.
"""

from rest_framework import serializers
from .models import Experiment, DatasetMetadata


class ExperimentSerializer(serializers.ModelSerializer):
    """
    Serializer for Experiment model.
    """
    class Meta:
        model = Experiment
        fields = [
            'id', 'user', 'step', 'kernel_type', 'C', 'gamma', 'degree',
            'accuracy', 'margin', 'n_support_vectors', 'training_time_ms',
            'dataset_points', 'hyperplane_params', 'support_vectors',
            'support_vector_indices', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']


class DatasetMetadataSerializer(serializers.ModelSerializer):
    """
    Serializer for DatasetMetadata model.
    """
    class Meta:
        model = DatasetMetadata
        fields = [
            'id', 'step', 'n_samples', 'seed', 'dataset_type',
            'n_classes', 'n_features', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']


class DataPointSerializer(serializers.Serializer):
    """
    Serializer for individual data points.
    """
    id = serializers.IntegerField()
    x = serializers.FloatField()
    y = serializers.FloatField()
    label = serializers.IntegerField()


class HyperplaneSerializer(serializers.Serializer):
    """
    Serializer for hyperplane parameters.
    """
    weights = serializers.ListField(child=serializers.FloatField())
    bias = serializers.FloatField()
    equation = serializers.CharField(required=False)


class SupportVectorSerializer(serializers.Serializer):
    """
    Serializer for support vector information.
    """
    id = serializers.IntegerField()
    x = serializers.FloatField()
    y = serializers.FloatField()
    z = serializers.FloatField(required=False)
    label = serializers.IntegerField()
    alpha = serializers.FloatField(required=False)


class TrainSVMRequestSerializer(serializers.Serializer):
    """
    Serializer for SVM training request.
    """
    points = DataPointSerializer(many=True)
    kernel = serializers.ChoiceField(choices=['linear', 'poly', 'rbf'], default='linear')
    C = serializers.FloatField(default=1.0)
    gamma = serializers.CharField(default='scale')
    degree = serializers.IntegerField(default=3, required=False)
    step = serializers.IntegerField(default=1)


class TrainSVMResponseSerializer(serializers.Serializer):
    """
    Serializer for SVM training response.
    """
    experiment_id = serializers.IntegerField()
    hyperplane = HyperplaneSerializer(required=False, allow_null=True)
    margin = serializers.FloatField(required=False, allow_null=True)
    margin_boundaries = serializers.DictField(required=False, allow_null=True)
    support_vectors = SupportVectorSerializer(many=True)
    support_vector_indices = serializers.ListField(child=serializers.IntegerField())
    accuracy = serializers.FloatField()
    n_support_vectors = serializers.IntegerField()
    training_time_ms = serializers.FloatField()


class GenerateDatasetRequestSerializer(serializers.Serializer):
    """
    Serializer for dataset generation request.
    """
    n_samples = serializers.IntegerField(default=50)
    seed = serializers.IntegerField(default=42)


class GenerateDatasetResponseSerializer(serializers.Serializer):
    """
    Serializer for dataset generation response.
    """
    points = DataPointSerializer(many=True)
    metadata = serializers.DictField()


class KernelTransformRequestSerializer(serializers.Serializer):
    """
    Serializer for kernel transformation request.
    """
    points = DataPointSerializer(many=True)
    kernel = serializers.ChoiceField(choices=['poly', 'rbf'], default='poly')
    gamma = serializers.FloatField(default=0.5)
    degree = serializers.IntegerField(default=3, required=False)


class TransformedDataPointSerializer(serializers.Serializer):
    """
    Serializer for 3D transformed data points.
    """
    id = serializers.IntegerField()
    x = serializers.FloatField()
    y = serializers.FloatField()
    z = serializers.FloatField()
    label = serializers.IntegerField()


class KernelTransformResponseSerializer(serializers.Serializer):
    """
    Serializer for kernel transformation response.
    """
    original_points = DataPointSerializer(many=True)
    transformed_points = TransformedDataPointSerializer(many=True)
    hyperplane_3d = serializers.DictField()
    support_vectors = TransformedDataPointSerializer(many=True)
    support_vector_indices = serializers.ListField(child=serializers.IntegerField())
    accuracy = serializers.FloatField()
    transformation = serializers.CharField()
