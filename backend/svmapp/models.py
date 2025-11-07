from django.db import models
from django.contrib.auth.models import User

# Create your models here.

class Experiment(models.Model):
    """
    Store SVM experiment results including dataset, hyperplane parameters,
    and support vectors for tutorial visualization.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='experiments')
    step = models.IntegerField(help_text="Tutorial step (1, 2, or 3)")
    kernel_type = models.CharField(max_length=20, default='linear', 
                                   help_text="SVM kernel: linear, poly, rbf")
    
    # Hyperparameters
    C = models.FloatField(default=1.0, help_text="Regularization parameter")
    gamma = models.FloatField(null=True, blank=True, help_text="Kernel coefficient")
    degree = models.IntegerField(null=True, blank=True, help_text="Polynomial degree")
    
    # Results
    accuracy = models.FloatField(help_text="Model accuracy on training data")
    margin = models.FloatField(null=True, blank=True, help_text="Margin width (1/||w||)")
    n_support_vectors = models.IntegerField(help_text="Number of support vectors")
    training_time_ms = models.FloatField(help_text="Training time in milliseconds")
    
    # Stored data (JSON fields)
    dataset_points = models.JSONField(help_text="Array of {x, y, label} points")
    hyperplane_params = models.JSONField(null=True, blank=True, 
                                        help_text="Weights and bias: {weights: [w1, w2], bias: b}")
    support_vectors = models.JSONField(help_text="Array of support vector details")
    support_vector_indices = models.JSONField(help_text="Array of support vector indices")
    
    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
        
    def __str__(self):
        return f"Experiment {self.id} - Step {self.step} - {self.kernel_type} (Acc: {self.accuracy:.2f})"


class DatasetMetadata(models.Model):
    """
    Store metadata about generated datasets for reproducibility.
    """
    step = models.IntegerField(help_text="Tutorial step")
    n_samples = models.IntegerField(help_text="Number of data points")
    seed = models.IntegerField(default=42, help_text="Random seed for reproducibility")
    dataset_type = models.CharField(max_length=50, 
                                   help_text="Type: linear-separable, overlapping, circular")
    
    # Statistics
    n_classes = models.IntegerField(default=2)
    n_features = models.IntegerField(default=2)
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
        
    def __str__(self):
        return f"Dataset - Step {self.step} - {self.dataset_type} ({self.n_samples} samples)"

