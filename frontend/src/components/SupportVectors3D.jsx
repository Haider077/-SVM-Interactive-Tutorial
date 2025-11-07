/**
 * SupportVectors3D Component
 * Renders support vectors as highlighted spheres with glow effect
 */

import React from 'react';

const SupportVectors3D = ({ supportVectors, is3D = false }) => {
  if (!supportVectors || supportVectors.length === 0) return null;

  return (
    <group>
      {supportVectors.map((sv) => {
        // Use x, y, z for 3D or x, y, 0 for 2D
        const position = is3D 
          ? [sv.x, sv.y, sv.z || 0]
          : [sv.x, sv.y, 0];
        
        // Color based on class label
        const color = sv.label === 0 ? '#3b82f6' : '#ef4444';
        
        return (
          <group key={`sv-${sv.id}`}>
            {/* Outer glow ring */}
            <mesh position={position}>
              <sphereGeometry args={[0.2, 16, 16]} />
              <meshBasicMaterial 
                color={color} 
                transparent 
                opacity={0.3}
              />
            </mesh>
            
            {/* Inner solid sphere */}
            <mesh position={position}>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial 
                color={color}
                emissive={color}
                emissiveIntensity={0.5}
                metalness={0.3}
                roughness={0.2}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

export default SupportVectors3D;
