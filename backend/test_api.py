"""
Simple test script to verify SVM API endpoints are working correctly.
Run this after starting the Django server.

Usage:
    python test_api.py
"""

import requests
import json

BASE_URL = "http://localhost:8000/api"


def test_generate_dataset():
    """Test dataset generation endpoint."""
    print("\n" + "="*60)
    print("TEST 1: Generate Dataset (Step 1 - Linear Separable)")
    print("="*60)
    
    url = f"{BASE_URL}/dataset/1"
    payload = {
        "n_samples": 50,
        "seed": 42
    }
    
    try:
        response = requests.post(url, json=payload)
        response.raise_for_status()
        data = response.json()
        
        print(f"✓ Status Code: {response.status_code}")
        print(f"✓ Number of points: {len(data['points'])}")
        print(f"✓ Dataset type: {data['metadata']['dataset_type']}")
        print(f"✓ Sample point: {data['points'][0]}")
        
        return data['points']
        
    except requests.exceptions.RequestException as e:
        print(f"✗ Error: {e}")
        return None


def test_train_svm(points):
    """Test SVM training endpoint."""
    print("\n" + "="*60)
    print("TEST 2: Train Linear SVM")
    print("="*60)
    
    if not points:
        print("✗ Skipping - no points available")
        return None
    
    url = f"{BASE_URL}/svm/train"
    payload = {
        "points": points,
        "kernel": "linear",
        "C": 1.0,
        "gamma": "scale",
        "step": 1
    }
    
    try:
        response = requests.post(url, json=payload)
        response.raise_for_status()
        data = response.json()
        
        print(f"✓ Status Code: {response.status_code}")
        print(f"✓ Experiment ID: {data['experiment_id']}")
        print(f"✓ Accuracy: {data['accuracy']:.2%}")
        print(f"✓ Margin: {data['margin']:.4f}")
        print(f"✓ Support Vectors: {data['n_support_vectors']}")
        print(f"✓ Training Time: {data['training_time_ms']:.2f} ms")
        
        if data['hyperplane']:
            print(f"✓ Hyperplane Equation: {data['hyperplane']['equation']}")
        
        return data
        
    except requests.exceptions.RequestException as e:
        print(f"✗ Error: {e}")
        return None


def test_kernel_transform():
    """Test kernel transformation endpoint."""
    print("\n" + "="*60)
    print("TEST 3: Generate Circular Dataset and Apply Kernel Transform")
    print("="*60)
    
    # First, generate circular dataset
    url = f"{BASE_URL}/dataset/3"
    payload = {
        "n_samples": 100,
        "seed": 42
    }
    
    try:
        response = requests.post(url, json=payload)
        response.raise_for_status()
        points = response.json()['points']
        
        print(f"✓ Generated circular dataset: {len(points)} points")
        
        # Now apply kernel transformation
        url = f"{BASE_URL}/svm/kernel-transform"
        payload = {
            "points": points,
            "kernel": "poly",
            "gamma": 0.5,
            "degree": 2
        }
        
        response = requests.post(url, json=payload)
        response.raise_for_status()
        data = response.json()
        
        print(f"✓ Status Code: {response.status_code}")
        print(f"✓ Transformation: {data['transformation']}")
        print(f"✓ Accuracy (3D): {data['accuracy']:.2%}")
        print(f"✓ Support Vectors: {len(data['support_vectors'])}")
        print(f"✓ Sample transformed point: {data['transformed_points'][0]}")
        
        return data
        
    except requests.exceptions.RequestException as e:
        print(f"✗ Error: {e}")
        return None


def test_get_experiments():
    """Test get experiments endpoint."""
    print("\n" + "="*60)
    print("TEST 4: Get Experiments History")
    print("="*60)
    
    url = f"{BASE_URL}/experiments/"
    
    try:
        response = requests.get(url)
        response.raise_for_status()
        data = response.json()
        
        print(f"✓ Status Code: {response.status_code}")
        print(f"✓ Total experiments: {len(data)}")
        
        if len(data) > 0:
            latest = data[0]
            print(f"✓ Latest experiment:")
            print(f"  - ID: {latest['id']}")
            print(f"  - Step: {latest['step']}")
            print(f"  - Kernel: {latest['kernel_type']}")
            print(f"  - Accuracy: {latest['accuracy']:.2%}")
        
        return data
        
    except requests.exceptions.RequestException as e:
        print(f"✗ Error: {e}")
        return None


def main():
    """Run all tests."""
    print("\n" + "="*60)
    print("SVM API Test Suite")
    print("="*60)
    print("Make sure the Django server is running at http://localhost:8000")
    print("="*60)
    
    # Test 1: Generate dataset
    points = test_generate_dataset()
    
    # Test 2: Train SVM
    if points:
        train_result = test_train_svm(points)
    
    # Test 3: Kernel transformation
    test_kernel_transform()
    
    # Test 4: Get experiments
    test_get_experiments()
    
    print("\n" + "="*60)
    print("All tests completed!")
    print("="*60 + "\n")


if __name__ == "__main__":
    main()
