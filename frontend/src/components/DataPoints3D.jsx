/**
 * DataPoints3D Component
 * Renders data points as 3D spheres colored by class
 */

import React from 'react';

const DataPoints3D = ({ points, is3D = false }) => {
  if (!points || points.length === 0) return null;

  return (
    <group>
      {points.map((point) => {
        // Use x, y, z for 3D or x, y, 0 for 2D
        const position = is3D 
          ? [point.x, point.y, point.z || 0]
          : [point.x, point.y, 0];
        
        // Color based on class label
        const color = point.label === 0 ? '#3b82f6' : '#ef4444'; // Blue for class 0, Red for class 1
        
        return (
          <mesh key={point.id} position={position}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial 
              color={color} 
              emissive={color}
              emissiveIntensity={0.2}
            />
          </mesh>
        );
      })}
    </group>
  );
};

export default DataPoints3D;
