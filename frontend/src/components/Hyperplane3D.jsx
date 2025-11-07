/**
 * Hyperplane3D Component
 * Visualizes the decision boundary and margin boundaries for linear SVM
 */

import React, { useMemo } from 'react';
import { Line } from '@react-three/drei';

const Hyperplane3D = ({ hyperplane, marginBoundaries }) => {
  if (!hyperplane || !hyperplane.weights) return null;

  // Calculate points for the hyperplane and margin lines
  const lines = useMemo(() => {
    const [w1, w2] = hyperplane.weights;
    const b = hyperplane.bias;

    // Define the range for the lines (adjust based on your data scale)
    const xMin = -2;
    const xMax = 8;

    // Calculate y values for the hyperplane: w1*x + w2*y + b = 0
    // Rearrange to: y = -(w1*x + b) / w2
    const getY = (x, bias) => {
      if (Math.abs(w2) < 0.001) {
        // Near-vertical line case
        return null;
      }
      return -(w1 * x + bias) / w2;
    };

    const y1_main = getY(xMin, b);
    const y2_main = getY(xMax, b);

    // Main hyperplane (decision boundary)
    const mainLine = y1_main !== null && y2_main !== null
      ? [[xMin, y1_main, 0], [xMax, y2_main, 0]]
      : null;

    // Upper margin boundary (w·x + b = +1)
    let upperLine = null;
    if (marginBoundaries?.upper) {
      const bUpper = marginBoundaries.upper.bias;
      const y1_upper = getY(xMin, bUpper);
      const y2_upper = getY(xMax, bUpper);
      if (y1_upper !== null && y2_upper !== null) {
        upperLine = [[xMin, y1_upper, 0], [xMax, y2_upper, 0]];
      }
    }

    // Lower margin boundary (w·x + b = -1)
    let lowerLine = null;
    if (marginBoundaries?.lower) {
      const bLower = marginBoundaries.lower.bias;
      const y1_lower = getY(xMin, bLower);
      const y2_lower = getY(xMax, bLower);
      if (y1_lower !== null && y2_lower !== null) {
        lowerLine = [[xMin, y1_lower, 0], [xMax, y2_lower, 0]];
      }
    }

    return { mainLine, upperLine, lowerLine };
  }, [hyperplane, marginBoundaries]);

  return (
    <group>
      {/* Decision Boundary (Main Hyperplane) - Bright and thick */}
      {lines.mainLine && (
        <Line
          points={lines.mainLine}
          color="#fbbf24"
          lineWidth={3}
          dashed={false}
        />
      )}

      {/* Upper Margin Boundary - Dashed */}
      {lines.upperLine && (
        <Line
          points={lines.upperLine}
          color="#60a5fa"
          lineWidth={2}
          dashed={true}
          dashScale={50}
          dashSize={0.3}
          gapSize={0.2}
        />
      )}

      {/* Lower Margin Boundary - Dashed */}
      {lines.lowerLine && (
        <Line
          points={lines.lowerLine}
          color="#f87171"
          lineWidth={2}
          dashed={true}
          dashScale={50}
          dashSize={0.3}
          gapSize={0.2}
        />
      )}
    </group>
  );
};

export default Hyperplane3D;
