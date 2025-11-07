/**
 * SVMTutorial Component
 * Educational content explaining SVMs, margins, and the kernel trick
 */

import React from 'react';

const SVMTutorial = ({ currentStep, isDarkMode = true }) => {
  const styles = getStyles(isDarkMode);
  
  // Step-specific content
  const getStepContent = () => {
    switch(currentStep) {
      case 1:
        return (
          <>
            <section style={styles.section}>
              <h3 style={styles.sectionTitle}>📖 Introduction to Support Vector Machines</h3>
              <p style={styles.text}>
                Welcome to the world of Support Vector Machines! SVMs are one of the most elegant and powerful 
                algorithms in machine learning. At their core, SVMs solve a beautifully simple problem: given 
                two classes of data points, find the line (or hyperplane in higher dimensions) that separates 
                them with the maximum possible margin.
              </p>
              <p style={styles.text}>
                Think of it like this: imagine you're at a park, and you need to place a fence between the 
                dog area and the cat area. You want to put the fence as far away as possible from both the 
                nearest dog and the nearest cat. This ensures the safest, most robust separation. That's 
                exactly what an SVM does with data!
              </p>
            </section>

            <section style={styles.section}>
              <h3 style={styles.sectionTitle}>🎯 Why Use Support Vector Machines?</h3>
              <p style={styles.text}>
                SVMs have several key advantages that make them a popular choice for classification tasks. 
                First, they find the optimal decision boundary by maximizing the margin—the distance to the 
                nearest data points from each class. This maximum margin principle makes SVMs particularly 
                robust to noise and less prone to overfitting compared to other algorithms.
              </p>
              <p style={styles.text}>
                Second, SVMs are efficient in high-dimensional spaces and work well even when the number of 
                features exceeds the number of samples. Third, and perhaps most importantly, SVMs can handle 
                non-linear decision boundaries through the "kernel trick," which we'll explore in step 3.
              </p>
            </section>

            <section style={styles.section}>
              <h3 style={styles.sectionTitle}>📐 The Decision Boundary</h3>
              <p style={styles.text}>
                In this first example, we're working with linearly separable data—two classes that can be 
                perfectly divided by a straight line. The SVM algorithm finds the hyperplane that maximizes 
                the margin between the two classes.
              </p>
              <div style={styles.mathBlock}>
                <p style={styles.text}>
                  Mathematically, the decision boundary (hyperplane) is defined by the equation:
                </p>
                <div style={styles.equation}>
                  <strong>w</strong> · <strong>x</strong> + b = 0
                </div>
                <p style={styles.caption}>
                  where <strong>w</strong> is the weight vector (perpendicular to the hyperplane),<br/>
                  <strong>x</strong> is an input point, and b is the bias term
                </p>
              </div>
              <p style={styles.text}>
                Any point that lies exactly on this line satisfies the equation. Points on one side give 
                positive values, while points on the other side give negative values. This is how we classify 
                new data points!
              </p>

              {/* removed try it out */}
            </section>
          </>
        );

      case 2:
        return (
          <>
            <section style={styles.section}>
              <h3 style={styles.sectionTitle}>📏 Understanding Margins</h3>
              <p style={styles.text}>
                Now let's dive deeper into what makes SVMs special: the concept of margins. The margin is 
                the "buffer zone" around the decision boundary. Instead of just finding any line that 
                separates the classes, SVMs find the line that has the widest possible margin on both sides.
              </p>
              <p style={styles.text}>
                This margin is bounded by two parallel hyperplanes—one on each side of the decision boundary. 
                These boundaries pass through the closest points from each class, which we call support 
                vectors. These special points are the heroes of the story—they're the only data points that 
                actually matter for defining the classifier!
              </p>
            </section>

            <section style={styles.section}>
              <h3 style={styles.sectionTitle}>🧮 The Mathematics of Margins</h3>
              <div style={styles.mathBlock}>
                <p style={styles.text}>
                  The decision boundary divides space into three regions:
                </p>
                <div style={styles.equationGroup}>
                  <div style={styles.equation}>
                    <strong>w</strong> · <strong>x</strong> + b = +1
                    <span style={styles.equationLabel}>(Upper Margin Boundary)</span>
                  </div>
                  <div style={styles.equation}>
                    <strong>w</strong> · <strong>x</strong> + b = 0
                    <span style={styles.equationLabel}>(Decision Boundary)</span>
                  </div>
                  <div style={styles.equation}>
                    <strong>w</strong> · <strong>x</strong> + b = -1
                    <span style={styles.equationLabel}>(Lower Margin Boundary)</span>
                  </div>
                </div>
                <p style={styles.caption}>
                  The support vectors lie exactly on these margin boundaries
                </p>
              </div>
              <p style={styles.text}>
                The width of the margin—the distance between these two boundary lines—is given by a beautiful 
                formula:
              </p>
              <div style={styles.mathBlock}>
                <div style={styles.equation}>
                  margin width = 2 / ||<strong>w</strong>||
                </div>
                <p style={styles.caption}>
                  where ||<strong>w</strong>|| is the magnitude (length) of the weight vector
                </p>
              </div>
              <p style={styles.text}>
                To maximize the margin, we need to minimize ||<strong>w</strong>||. This is the optimization 
                problem that SVM algorithms solve!
              </p>
            </section>

            <section style={styles.section}>
              <h3 style={styles.sectionTitle}>⚠️ Dealing with Overlap</h3>
              <p style={styles.text}>
                In this second example, the data isn't perfectly separable—some points from each class 
                overlap. Real-world data is often messy like this! SVMs handle this gracefully through a 
                parameter called C (the regularization parameter). This parameter controls the trade-off 
                between having a wide margin and minimizing classification errors.
              </p>
              <p style={styles.text}>
                A smaller C value allows more misclassifications but creates a wider margin (softer boundary). 
                A larger C value tries harder to classify all training points correctly but may result in a 
                narrower margin (harder boundary). Finding the right balance is key to good generalization!
              </p>
            </section>

            <section style={styles.section}>
              <h3 style={styles.sectionTitle}>✨ Try It Out!</h3>
              <p style={styles.text}>
                Generate the overlapping dataset and train the SVM. Notice how the decision boundary (yellow) 
                and margin boundaries (blue and red dashed lines) appear. Some points will fall inside the 
                margin—these are the misclassified or difficult cases that the algorithm handles gracefully.
              </p>
            </section>
          </>
        );

      case 3:
        return (
          <>
            <section style={styles.section}>
              <h3 style={styles.sectionTitle}>🌀 The Kernel Trick: Breaking Into Higher Dimensions</h3>
              <p style={styles.text}>
                Here's where things get really interesting! What happens when your data can't be separated 
                by a straight line? Imagine trying to separate concentric circles—there's no straight line 
                that can do it. This is called a non-linear problem.
              </p>
              <p style={styles.text}>
                The brilliant insight behind the kernel trick is this: data that's not separable in its 
                current space might become separable if we project it into a higher-dimensional space. It's 
                like looking at a problem from a different angle and suddenly seeing the solution!
              </p>
            </section>

            <section style={styles.section}>
              <h3 style={styles.sectionTitle}>🎪 The Magic Transformation</h3>
              <p style={styles.text}>
                Consider our circular pattern. In 2D space, the two classes form concentric circles—impossible 
                to separate with a line. But watch what happens when we add a third dimension! We can use 
                the Radial Basis Function (RBF) kernel to transform our 2D points into 3D space.
              </p>
              <div style={styles.mathBlock}>
                <p style={styles.text}>
                  The RBF kernel transformation adds a z-coordinate based on distance from the origin:
                </p>
                <div style={styles.equation}>
                  z = exp(-γ · ||<strong>x</strong>||²)
                </div>
                <p style={styles.caption}>
                  where γ (gamma) controls how quickly the function falls off,<br/>
                  and ||<strong>x</strong>||² is the squared distance from the origin
                </p>
              </div>
              <p style={styles.text}>
                This transformation creates a 3D "bowl" or "cone" shape. Points that were in concentric 
                circles are now at different heights! The inner circle rises up, while the outer circle 
                stays lower. Now a flat plane can separate them in 3D space.
              </p>
            </section>

            <section style={styles.section}>
              <h3 style={styles.sectionTitle}>💡 The Beautiful Secret</h3>
              <p style={styles.text}>
                Here's the really clever part: we don't actually need to compute the coordinates in the 
                high-dimensional space! The kernel trick allows us to work implicitly in that space by 
                only calculating distances between points. This makes the computation efficient even for 
                transformations into very high (even infinite!) dimensional spaces.
              </p>
              <div style={styles.highlight}>
                <strong>💡 Key Insight:</strong> The kernel trick transforms non-linear problems into 
                linear problems in a higher-dimensional space, where SVMs can work their magic. What was 
                impossible to separate with a line becomes easy to separate with a plane!
              </div>
            </section>

            <section style={styles.section}>
              <h3 style={styles.sectionTitle}>🎨 Visualizing the Transformation</h3>
              <p style={styles.text}>
                In the 3D visualization, you'll see the original circular pattern transformed into a 3D 
                point cloud. The semi-transparent yellow surface is the decision boundary in 3D space—a 
                plane that perfectly separates the two classes. If we project this back down to 2D, it 
                would appear as a circle, which is exactly what we need!
              </p>
            </section>

            <section style={styles.section}>
              <h3 style={styles.sectionTitle}>✨ Try It Out!</h3>
              <p style={styles.text}>
                Generate the circular dataset and train the SVM. Then click "Apply Kernel Trick" to see 
                the transformation to 3D space. Use your mouse to rotate the 3D view and see how the 
                transformation creates separability. The mesh surface shows the 3D decision boundary that 
                separates the classes!
              </p>
            </section>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.mainTitle}>
        📚 Lesson {currentStep}: {getStepTitle(currentStep)}
      </h2>
      {getStepContent()}
    </div>
  );
};

const getStepTitle = (step) => {
  switch(step) {
    case 1: return "Linear Separation & Decision Boundaries";
    case 2: return "Margins & Support Vectors";
    case 3: return "The Kernel Trick";
    default: return "SVM Tutorial";
  }
};

const getStyles = (isDarkMode) => {
  const theme = isDarkMode ? {
    bg: '#1e293b',
    bgDeep: '#0f172a',
    text: '#e2e8f0',
    textSecondary: '#94a3b8',
    accent: '#fbbf24',
    accentSecondary: '#60a5fa',
    accentTertiary: '#a78bfa',
    border: '#334155',
    highlight: '#065f46',
    highlightBorder: '#10b981',
    highlightText: '#d1fae5',
  } : {
    bg: '#fde68a',
    bgDeep: '#fcd34d',
    text: '#1e293b',
    textSecondary: '#475569',
    accent: '#f59e0b',
    accentSecondary: '#3b82f6',
    accentTertiary: '#8b5cf6',
    border: '#d97706',
    highlight: '#dcfce7',
    highlightBorder: '#22c55e',
    highlightText: '#166534',
  };

  return {
    container: {
      backgroundColor: theme.bg,
      color: theme.text,
      padding: '32px',
      border: '3px solid ' + theme.border,
      marginBottom: '24px',
      boxShadow: '8px 8px 0 ' + theme.border,
      fontFamily: '"Press Start 2P", cursive',
    },
    mainTitle: {
      fontSize: '1.2rem',
      fontWeight: 'normal',
      marginBottom: '24px',
      color: theme.accent,
      textAlign: 'center',
      lineHeight: '1.5',
    },
    section: {
      marginBottom: '32px',
      paddingBottom: '24px',
      borderBottom: '3px solid ' + theme.border,
    },
    sectionTitle: {
      fontSize: '1rem',
      fontWeight: 'normal',
      marginBottom: '16px',
      color: theme.accentSecondary,
      lineHeight: '1.5',
    },
    subTitle: {
      fontSize: '0.8rem',
      fontWeight: 'normal',
      marginBottom: '12px',
      color: theme.accentTertiary,
      lineHeight: '1.5',
    },
    text: {
      fontSize: '0.7rem',
      lineHeight: '1.8',
      marginBottom: '16px',
      color: theme.text,
      textAlign: 'justify',
    },
    list: {
      marginLeft: '24px',
      marginBottom: '16px',
      fontSize: '0.7rem',
      lineHeight: '1.8',
    },
    mathBlock: {
      backgroundColor: theme.bgDeep,
      padding: '24px',
      border: '3px solid ' + theme.border,
      marginTop: '20px',
      marginBottom: '20px',
      boxShadow: '4px 4px 0 ' + theme.border,
    },
    equation: {
      fontSize: '0.9rem',
      fontFamily: '"Press Start 2P", cursive',
      backgroundColor: theme.bg,
      padding: '20px',
      textAlign: 'center',
      color: theme.accent,
      fontWeight: 'normal',
      margin: '16px 0',
      border: '3px solid ' + theme.accent,
      letterSpacing: '1px',
      lineHeight: '1.5',
    },
    equationGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
    },
    equationLabel: {
      fontSize: '0.6rem',
      color: theme.textSecondary,
      fontWeight: 'normal',
      marginLeft: '12px',
    },
    caption: {
      fontSize: '0.65rem',
      fontStyle: 'normal',
      color: theme.textSecondary,
      textAlign: 'center',
      marginTop: '12px',
      lineHeight: '1.6',
    },
    kernelExample: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-around',
      padding: '24px',
      backgroundColor: theme.bgDeep,
      border: '3px solid ' + theme.border,
      marginBottom: '16px',
    },
    kernelStep: {
      textAlign: 'center',
      flex: 1,
    },
    arrow: {
      fontSize: '32px',
      color: theme.accentSecondary,
      fontWeight: 'normal',
      margin: '0 16px',
    },
    badge: {
      display: 'inline-block',
      backgroundColor: '#7c3aed',
      color: 'white',
      padding: '6px 16px',
      border: '2px solid #6d28d9',
      fontSize: '0.6rem',
      fontWeight: 'normal',
      marginBottom: '12px',
    },
    highlight: {
      backgroundColor: theme.highlight,
      border: '3px solid ' + theme.highlightBorder,
      padding: '20px',
      marginTop: '24px',
      color: theme.highlightText,
      fontSize: '0.7rem',
      lineHeight: '1.8',
      boxShadow: '4px 4px 0 ' + theme.highlightBorder,
    },
    stepsContainer: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    },
    step: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      padding: '16px',
      backgroundColor: theme.bgDeep,
      border: '3px solid ' + theme.border,
      opacity: 0.5,
    },
    stepActive: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      padding: '16px',
      backgroundColor: theme.bg,
      border: '3px solid ' + theme.accent,
      opacity: 1,
      boxShadow: '4px 4px 0 ' + theme.accent,
    },
    stepNumber: {
      width: '40px',
      height: '40px',
      backgroundColor: theme.accent,
      color: theme.bgDeep,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1rem',
      fontWeight: 'normal',
      flexShrink: 0,
      border: '2px solid ' + theme.border,
    },
    stepText: {
      fontSize: '0.6rem',
      color: theme.textSecondary,
      margin: '4px 0 0 0',
      lineHeight: '1.5',
    },
  };
};

export default SVMTutorial;

