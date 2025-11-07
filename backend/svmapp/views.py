"""
API views for SVM tutorial application.
Handles dataset generation, SVM training, and kernel transformations.
"""

import time
import numpy as np
from sklearn.svm import SVC
from django.contrib.auth.models import User

from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Experiment, DatasetMetadata
from .serializers import (
    GenerateDatasetRequestSerializer,
    GenerateDatasetResponseSerializer,
    TrainSVMRequestSerializer,
    TrainSVMResponseSerializer,
    KernelTransformRequestSerializer,
    KernelTransformResponseSerializer,
    ExperimentSerializer
)
from .data_generators import get_dataset_for_step


@api_view(['POST'])
def generate_dataset(request, step):
    """
    Generate dataset for a specific tutorial step.
    
    POST /api/dataset/<step>
    Body: { "n_samples": 50, "seed": 42 }
    
    Returns: {
        "points": [{"id": 0, "x": 1.2, "y": 3.4, "label": 0}, ...],
        "metadata": {
            "n_samples": 50,
            "n_features": 2,
            "n_classes": 2,
            "step": "1",
            "dataset_type": "linear-separable"
        }
    }
    """
    # Validate request
    request_serializer = GenerateDatasetRequestSerializer(data=request.data)
    if not request_serializer.is_valid():
        return Response(request_serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    n_samples = request_serializer.validated_data['n_samples']
    seed = request_serializer.validated_data['seed']
    
    try:
        # Generate dataset
        X, y, dataset_type = get_dataset_for_step(step, n_samples, seed)
        
        # Convert to points format
        points = [
            {
                "id": int(i),
                "x": float(X[i, 0]),
                "y": float(X[i, 1]),
                "label": int(y[i])
            }
            for i in range(len(X))
        ]
        
        # Store metadata in database
        metadata_obj = DatasetMetadata.objects.create(
            step=int(step),
            n_samples=len(X),
            seed=seed,
            dataset_type=dataset_type,
            n_classes=len(np.unique(y)),
            n_features=X.shape[1]
        )
        
        # Prepare response
        response_data = {
            "points": points,
            "metadata": {
                "n_samples": len(X),
                "n_features": X.shape[1],
                "n_classes": len(np.unique(y)),
                "step": step,
                "dataset_type": dataset_type
            }
        }
        
        return Response(response_data, status=status.HTTP_200_OK)
        
    except ValueError as e:
        return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
    except Exception as e:
        return Response({"error": f"Server error: {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['POST'])
def train_svm(request):
    """
    Train SVM on provided dataset.
    
    POST /api/svm/train
    Body: {
        "points": [{"id": 0, "x": 1.2, "y": 3.4, "label": 0}, ...],
        "kernel": "linear",
        "C": 1.0,
        "gamma": "scale",
        "step": 1
    }
    
    Returns: {
        "experiment_id": 1,
        "hyperplane": {"weights": [w1, w2], "bias": b, "equation": "..."},
        "margin": 1.2,
        "margin_boundaries": {"upper": {...}, "lower": {...}},
        "support_vectors": [...],
        "support_vector_indices": [3, 7, 12, ...],
        "accuracy": 0.95,
        "n_support_vectors": 8,
        "training_time_ms": 45
    }
    """
    # Validate request
    request_serializer = TrainSVMRequestSerializer(data=request.data)
    if not request_serializer.is_valid():
        return Response(request_serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    validated_data = request_serializer.validated_data
    points = validated_data['points']
    kernel = validated_data['kernel']
    C = validated_data['C']
    gamma = validated_data['gamma']
    degree = validated_data.get('degree', 3)
    step_num = validated_data['step']
    
    try:
        # Convert points to numpy arrays
        X = np.array([[p['x'], p['y']] for p in points])
        y = np.array([p['label'] for p in points])
        
        # Train SVM
        start_time = time.time()
        clf = SVC(kernel=kernel, C=C, gamma=gamma, degree=degree)
        clf.fit(X, y)
        training_time = (time.time() - start_time) * 1000  # Convert to milliseconds
        
        # Extract hyperplane parameters (for linear kernel)
        hyperplane = None
        margin = None
        margin_boundaries = None
        
        if kernel == 'linear':
            w = clf.coef_[0]
            b = clf.intercept_[0]
            margin = 1.0 / np.linalg.norm(w)
            
            # Format equation: w1*x + w2*y + b = 0
            equation = f"{w[0]:.3f}*x + {w[1]:.3f}*y + {b:.3f} = 0"
            
            hyperplane = {
                "weights": w.tolist(),
                "bias": float(b),
                "equation": equation
            }
            
            margin_boundaries = {
                "upper": {"weights": w.tolist(), "bias": float(b + 1)},
                "lower": {"weights": w.tolist(), "bias": float(b - 1)}
            }
        
        # Get support vectors
        sv_indices = clf.support_.tolist()
        support_vectors = []
        
        for idx in sv_indices:
            sv_info = {
                "id": int(idx),
                "x": float(X[idx, 0]),
                "y": float(X[idx, 1]),
                "label": int(y[idx])
            }
            
            # Add alpha (dual coefficient) if available
            if hasattr(clf, 'dual_coef_'):
                sv_position = np.where(clf.support_ == idx)[0]
                if len(sv_position) > 0:
                    alpha = float(np.abs(clf.dual_coef_[0, sv_position[0]]))
                    sv_info["alpha"] = alpha
            
            support_vectors.append(sv_info)
        
        # Calculate accuracy
        predictions = clf.predict(X)
        accuracy = float(np.mean(predictions == y))
        
        # Get or create default user
        user, _ = User.objects.get_or_create(username='default_user')
        
        # Save experiment to database
        experiment = Experiment.objects.create(
            user=user,
            step=step_num,
            kernel_type=kernel,
            C=C,
            gamma=float(gamma) if isinstance(gamma, (int, float)) else None,
            degree=degree if kernel == 'poly' else None,
            accuracy=accuracy,
            margin=margin,
            n_support_vectors=len(sv_indices),
            training_time_ms=training_time,
            dataset_points=points,
            hyperplane_params=hyperplane,
            support_vectors=support_vectors,
            support_vector_indices=sv_indices
        )
        
        # Prepare response
        response_data = {
            "experiment_id": experiment.id,
            "hyperplane": hyperplane,
            "margin": margin,
            "margin_boundaries": margin_boundaries,
            "support_vectors": support_vectors,
            "support_vector_indices": sv_indices,
            "accuracy": accuracy,
            "n_support_vectors": len(sv_indices),
            "training_time_ms": training_time
        }
        
        return Response(response_data, status=status.HTTP_200_OK)
        
    except Exception as e:
        return Response({"error": f"Training error: {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['POST'])
def kernel_transform(request):
    """
    Transform 2D data to 3D using kernel trick.
    
    POST /api/svm/kernel-transform
    Body: {
        "points": [{"id": 0, "x": 1.2, "y": 3.4, "label": 0}, ...],
        "kernel": "poly" | "rbf",
        "gamma": 0.5,
        "degree": 3
    }
    
    Returns: {
        "original_points": [...],
        "transformed_points": [{"id": 0, "x": 1.2, "y": 3.4, "z": 5.6, "label": 0}, ...],
        "hyperplane_3d": {"weights": [w1, w2, w3], "bias": b},
        "support_vectors": [...],
        "support_vector_indices": [...],
        "accuracy": 0.98,
        "transformation": "poly"
    }
    """
    # Validate request
    request_serializer = KernelTransformRequestSerializer(data=request.data)
    if not request_serializer.is_valid():
        return Response(request_serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    validated_data = request_serializer.validated_data
    points = validated_data['points']
    kernel_type = validated_data['kernel']
    gamma = validated_data['gamma']
    degree = validated_data.get('degree', 3)
    
    try:
        # Extract X, y
        X = np.array([[p['x'], p['y']] for p in points])
        y = np.array([p['label'] for p in points])
        
        # Apply transformation
        if kernel_type == 'poly':
            # Polynomial: (x, y) → (x, y, x² + y²)
            z = X[:, 0]**2 + X[:, 1]**2
        elif kernel_type == 'rbf':
            # RBF approximation: (x, y) → (x, y, e^(-||x||²/2γ))
            r_squared = X[:, 0]**2 + X[:, 1]**2
            z = np.exp(-r_squared / (2 * gamma))
        else:
            return Response({"error": "Invalid kernel"}, status=status.HTTP_400_BAD_REQUEST)
        
        X_transformed = np.column_stack([X, z])
        
        # Train linear SVM in 3D space
        clf = SVC(kernel='linear')
        clf.fit(X_transformed, y)
        
        # Get hyperplane in 3D
        w = clf.coef_[0]
        b = clf.intercept_[0]
        
        # Support vectors
        sv_indices = clf.support_.tolist()
        support_vectors = [
            {
                "id": int(idx),
                "x": float(X_transformed[idx, 0]),
                "y": float(X_transformed[idx, 1]),
                "z": float(X_transformed[idx, 2]),
                "label": int(y[idx])
            }
            for idx in sv_indices
        ]
        
        # Transformed points
        transformed_points = [
            {
                "id": i,
                "x": float(X_transformed[i, 0]),
                "y": float(X_transformed[i, 1]),
                "z": float(X_transformed[i, 2]),
                "label": int(y[i])
            }
            for i in range(len(X_transformed))
        ]
        
        # Calculate accuracy
        accuracy = float(np.mean(clf.predict(X_transformed) == y))
        
        # Prepare response
        response_data = {
            "original_points": points,
            "transformed_points": transformed_points,
            "hyperplane_3d": {
                "weights": w.tolist(),
                "bias": float(b)
            },
            "support_vectors": support_vectors,
            "support_vector_indices": sv_indices,
            "accuracy": accuracy,
            "transformation": kernel_type
        }
        
        return Response(response_data, status=status.HTTP_200_OK)
        
    except Exception as e:
        return Response({"error": f"Transformation error: {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['GET'])
def get_experiments(request, user_id=None):
    """
    Get experiment history for a user.
    
    GET /api/experiments/<user_id>
    
    Returns: [
        {
            "id": 1,
            "step": 1,
            "kernel_type": "linear",
            "accuracy": 0.95,
            "created_at": "2025-11-02T...",
            ...
        },
        ...
    ]
    """
    try:
        if user_id:
            experiments = Experiment.objects.filter(user_id=user_id)
        else:
            # Get default user experiments
            user = User.objects.get(username='default_user')
            experiments = Experiment.objects.filter(user=user)
        
        serializer = ExperimentSerializer(experiments, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
        
    except User.DoesNotExist:
        return Response({"experiments": []}, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({"error": f"Server error: {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['GET'])
def get_experiment_detail(request, experiment_id):
    """
    Get detailed information about a specific experiment.
    
    GET /api/experiment/<experiment_id>
    """
    try:
        experiment = Experiment.objects.get(id=experiment_id)
        serializer = ExperimentSerializer(experiment)
        return Response(serializer.data, status=status.HTTP_200_OK)
        
    except Experiment.DoesNotExist:
        return Response({"error": "Experiment not found"}, status=status.HTTP_404_NOT_FOUND)
    except Exception as e:
        return Response({"error": f"Server error: {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

