/**
 * Scene3D Component
 * Main 3D visualization scene with camera controls
 */

import React, { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, PerspectiveCamera, Text } from '@react-three/drei';
import DataPoints3D from './DataPoints3D';
import SupportVectors3D from './SupportVectors3D';
import Hyperplane3D from './Hyperplane3D';
import Hyperplane3D_Kernel from './Hyperplane3D_Kernel';

const AxisLabels = () => {
  return (
    <group>
      {/* X-axis label */}
      <Text
        position={[5, 0, 0]}
        fontSize={0.3}
        color="#ef4444"
        anchorX="center"
        anchorY="middle"
      >
        X
      </Text>
      
      {/* Y-axis label */}
      <Text
        position={[0, 5, 0]}
        fontSize={0.3}
        color="#10b981"
        anchorX="center"
        anchorY="middle"
      >
        Y
      </Text>
      
      {/* Z-axis label */}
      <Text
        position={[0, 0, 5]}
        fontSize={0.3}
        color="#3b82f6"
        anchorX="center"
        anchorY="middle"
      >
        Z
      </Text>
    </group>
  );
};

const Axes = () => {
  return (
    <group>
      {/* X-axis (red) */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={2}
            array={new Float32Array([-10, 0, 0, 10, 0, 0])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#ef4444" />
      </line>
      
      {/* Y-axis (green) */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={2}
            array={new Float32Array([0, -10, 0, 0, 10, 0])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#10b981" />
      </line>
      
      {/* Z-axis (blue) */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={2}
            array={new Float32Array([0, 0, -10, 0, 0, 10])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#3b82f6" />
      </line>
    </group>
  );
};

const Scene3D = ({ dataPoints, supportVectors, hyperplane, hyperplane3d, marginBoundaries, is3D = false }) => {
  return (
    <div style={styles.container}>
      <Canvas
        camera={{ position: [8, 8, 8], fov: 50 }}
        style={styles.canvas}
      >
        {/* Camera Controls */}
        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          rotateSpeed={0.5}
          zoomSpeed={0.8}
        />
        
        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} />
        
        {/* Grid */}
        <Grid
          args={[20, 20]}
          cellSize={1}
          cellThickness={0.5}
          cellColor="#334155"
          sectionSize={5}
          sectionThickness={1}
          sectionColor="#475569"
          fadeDistance={30}
          fadeStrength={1}
          followCamera={false}
        />
        
        {/* Axes */}
        <Axes />
        <AxisLabels />
        
        {/* Hyperplane and Margins (only for 2D/linear cases) */}
        {!is3D && hyperplane && (
          <Hyperplane3D 
            hyperplane={hyperplane} 
            marginBoundaries={marginBoundaries}
          />
        )}
        
        {/* 3D Hyperplane (for kernel-transformed data) */}
        {is3D && hyperplane3d && (
          <Hyperplane3D_Kernel hyperplane3d={hyperplane3d} />
        )}
        
        {/* Data Points */}
        {dataPoints && dataPoints.length > 0 && (
          <DataPoints3D points={dataPoints} is3D={is3D} />
        )}
        
        {/* Support Vectors */}
        {supportVectors && supportVectors.length > 0 && (
          <SupportVectors3D supportVectors={supportVectors} is3D={is3D} />
        )}
      </Canvas>
      
      {/* Controls Info */}
      <div style={styles.controls}>
        <div style={styles.controlItem}>
          <strong>🖱️ Left Click + Drag:</strong> Rotate
        </div>
        <div style={styles.controlItem}>
          <strong>🖱️ Right Click + Drag:</strong> Pan
        </div>
        <div style={styles.controlItem}>
          <strong>🖱️ Scroll:</strong> Zoom
        </div>
      </div>

      {/* Legend */}
      {(hyperplane || hyperplane3d || supportVectors?.length > 0) && (
        <div style={styles.legend}>
          <div style={styles.legendTitle}>Legend:</div>
          {hyperplane && (
            <>
              <div style={styles.legendItem}>
                <div style={{...styles.legendLine, backgroundColor: '#fbbf24'}}></div>
                <span>Decision Boundary</span>
              </div>
              <div style={styles.legendItem}>
                <div style={{...styles.legendLine, backgroundColor: '#60a5fa', borderStyle: 'dashed'}}></div>
                <span>Upper Margin</span>
              </div>
              <div style={styles.legendItem}>
                <div style={{...styles.legendLine, backgroundColor: '#f87171', borderStyle: 'dashed'}}></div>
                <span>Lower Margin</span>
              </div>
            </>
          )}
          {hyperplane3d && (
            <div style={styles.legendItem}>
              <div style={{...styles.legendPlane}}></div>
              <span>3D Decision Surface</span>
            </div>
          )}
          {supportVectors?.length > 0 && (
            <div style={styles.legendItem}>
              <div style={{...styles.legendDot}}></div>
              <span>Support Vectors (glow)</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    position: 'relative',
    width: '100%',
    height: '600px',
    backgroundColor: '#0f172a',
    borderRadius: '8px',
    overflow: 'hidden',
    border: '2px solid #334155',
  },
  canvas: {
    width: '100%',
    height: '100%',
  },
  controls: {
    position: 'absolute',
    bottom: '10px',
    left: '10px',
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    padding: '10px 15px',
    borderRadius: '4px',
    border: '1px solid #334155',
    fontSize: '0.75rem',
    color: '#94a3b8',
  },
  controlItem: {
    marginBottom: '5px',
  },
  legend: {
    position: 'absolute',
    top: '10px',
    right: '10px',
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    padding: '10px 15px',
    borderRadius: '4px',
    border: '1px solid #334155',
    fontSize: '0.75rem',
    color: '#94a3b8',
  },
  legendTitle: {
    fontWeight: '600',
    marginBottom: '8px',
    color: '#f1f5f9',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '6px',
    gap: '8px',
  },
  legendLine: {
    width: '24px',
    height: '3px',
    borderRadius: '2px',
  },
  legendPlane: {
    width: '24px',
    height: '24px',
    backgroundColor: 'rgba(251, 191, 36, 0.3)',
    border: '1px solid rgba(251, 191, 36, 0.6)',
    borderRadius: '2px',
  },
  legendDot: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    backgroundColor: '#fbbf24',
    boxShadow: '0 0 10px rgba(251, 191, 36, 0.6)',
  },
};

export default Scene3D;
