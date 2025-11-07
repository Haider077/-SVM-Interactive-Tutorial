"""
Data generation functions for SVM tutorial steps.
Each function generates synthetic 2D datasets that demonstrate different SVM concepts.
"""

import numpy as np


def generate_tight_linear_data(n_samples=50, seed=42):
    """
    Generate two classes that are linearly separable but close together.
    This demonstrates why margin maximization matters.
    
    Args:
        n_samples (int): Number of total data points
        seed (int): Random seed for reproducibility
        
    Returns:
        tuple: (X, y) where X is (n_samples, 2) array and y is (n_samples,) array
    """
    np.random.seed(seed)
    
    # Class 0: cluster around (2, 2)
    class0 = np.random.randn(n_samples // 2, 2) * 0.5 + [2, 2]
    
    # Class 1: cluster around (4, 4)
    class1 = np.random.randn(n_samples // 2, 2) * 0.5 + [4, 4]
    
    X = np.vstack([class0, class1])
    y = np.array([0] * (n_samples // 2) + [1] * (n_samples // 2))
    
    return X, y


def generate_overlapping_data(n_samples=80, seed=42):
    """
    Generate overlapping classes to show soft-margin SVM (C parameter).
    Demonstrates slack variables and misclassifications.
    
    Args:
        n_samples (int): Number of total data points
        seed (int): Random seed for reproducibility
        
    Returns:
        tuple: (X, y) where X is (n_samples, 2) array and y is (n_samples,) array
    """
    np.random.seed(seed)
    
    # Class 0: larger spread
    class0 = np.random.randn(n_samples // 2, 2) * 1.2 + [2, 2]
    
    # Class 1: overlaps with class 0
    class1 = np.random.randn(n_samples // 2, 2) * 1.2 + [3.5, 3.5]
    
    X = np.vstack([class0, class1])
    y = np.array([0] * (n_samples // 2) + [1] * (n_samples // 2))
    
    return X, y


def generate_circular_data(n_samples=100, seed=42):
    """
    Generate circular pattern that requires kernel trick.
    Inner circle is one class, outer ring is another.
    
    Args:
        n_samples (int): Number of total data points
        seed (int): Random seed for reproducibility
        
    Returns:
        tuple: (X, y) where X is (n_samples, 2) array and y is (n_samples,) array
    """
    np.random.seed(seed)
    
    # Inner circle (class 0)
    r_inner = np.random.rand(n_samples // 2) * 1.5
    theta_inner = np.random.rand(n_samples // 2) * 2 * np.pi
    class0 = np.column_stack([
        r_inner * np.cos(theta_inner),
        r_inner * np.sin(theta_inner)
    ])
    
    # Outer ring (class 1)
    r_outer = 2.5 + np.random.rand(n_samples // 2) * 1.0
    theta_outer = np.random.rand(n_samples // 2) * 2 * np.pi
    class1 = np.column_stack([
        r_outer * np.cos(theta_outer),
        r_outer * np.sin(theta_outer)
    ])
    
    X = np.vstack([class0, class1])
    y = np.array([0] * (n_samples // 2) + [1] * (n_samples // 2))
    
    return X, y


def get_dataset_for_step(step, n_samples=50, seed=42):
    """
    Get the appropriate dataset for a tutorial step.
    
    Args:
        step (str or int): Tutorial step ('1', '2', '3' or 1, 2, 3)
        n_samples (int): Number of samples to generate
        seed (int): Random seed
        
    Returns:
        tuple: (X, y, dataset_type) where dataset_type is a string description
    """
    step = str(step)
    
    if step == '1':
        X, y = generate_tight_linear_data(n_samples, seed)
        dataset_type = 'linear-separable'
    elif step == '2':
        X, y = generate_overlapping_data(n_samples, seed)
        dataset_type = 'overlapping'
    elif step == '3':
        X, y = generate_circular_data(n_samples, seed)
        dataset_type = 'circular'
    else:
        raise ValueError(f"Invalid step: {step}. Must be 1, 2, or 3.")
    
    return X, y, dataset_type
