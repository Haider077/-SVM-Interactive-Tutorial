"""
URL routing for SVM tutorial API endpoints.
"""

from django.urls import path
from . import views

urlpatterns = [
    # Dataset generation
    path('dataset/<str:step>', views.generate_dataset, name='generate-dataset'),
    
    # SVM training
    path('svm/train', views.train_svm, name='train-svm'),
    
    # Kernel transformation
    path('svm/kernel-transform', views.kernel_transform, name='kernel-transform'),
    
    # Experiment history
    path('experiments/', views.get_experiments, name='get-experiments'),
    path('experiments/<int:user_id>', views.get_experiments, name='get-user-experiments'),
    path('experiment/<int:experiment_id>', views.get_experiment_detail, name='get-experiment-detail'),
]
