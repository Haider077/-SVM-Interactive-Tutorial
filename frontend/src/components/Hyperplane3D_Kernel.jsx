/**
 * Hyperplane3D_Kernel Component
 * Visualizes the 3D decision boundary for kernel-transformed data
 * Uses a mesh grid to show the hyperplane surface: w1*x + w2*y + w3*z + b = 0
 */

import React, { useMemo } from 'react';
import * as THREE from 'three';

const Hyperplane3D_Kernel = ({ hyperplane3d }) => {
  if (!hyperplane3d || !hyperplane3d.weights || hyperplane3d.weights.length !== 3) {
    return null;
  }

  // Create the hyperplane mesh
  const planeMesh = useMemo(() => {
    const [w1, w2, w3] = hyperplane3d.weights;
    const b = hyperplane3d.bias;

    // Define grid resolution and range
    const resolution = 20; // Points per axis
    const range = 8; // Range from -range to +range
    const step = (range * 2) / resolution;

    const vertices = [];
    const indices = [];
    
    // Generate grid points
    // For each x,y pair, calculate z from the hyperplane equation: z = -(w1*x + w2*y + b) / w3
    if (Math.abs(w3) < 0.001) {
      // If w3 is near zero, the plane is nearly vertical in Z
      // We'll create a vertical plane instead
      return null;
    }

    let index = 0;
    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const x = -range + i * step;
        const y = -range + j * step;
        const z = -(w1 * x + w2 * y + b) / w3;
        
        // Only add points within reasonable z range
        if (Math.abs(z) < range * 1.5) {
          vertices.push(x, y, z);
          
          // Create triangles (two per grid square)
          if (i < resolution - 1 && j < resolution - 1) {
            const current = index;
            const right = index + 1;
            const down = index + resolution;
            const downRight = index + resolution + 1;
            
            // First triangle
            indices.push(current, right, down);
            // Second triangle
            indices.push(right, downRight, down);
          }
          
          index++;
        }
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();

    return geometry;
  }, [hyperplane3d]);

  if (!planeMesh) return null;

  return (
    <group>
      {/* Main hyperplane surface - semi-transparent */}
      <mesh geometry={planeMesh}>
        <meshStandardMaterial
          color="#fbbf24"
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      
      {/* Wireframe overlay for grid lines */}
      <mesh geometry={planeMesh}>
        <meshBasicMaterial
          color="#fbbf24"
          wireframe
          transparent
          opacity={0.6}
        />
      </mesh>
    </group>
  );
};

export default Hyperplane3D_Kernel;
