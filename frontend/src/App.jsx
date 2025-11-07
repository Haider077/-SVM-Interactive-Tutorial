import { useState } from 'react';
import './App.css';
import api from './services/api';
import DataDisplay from './components/DataDisplay';
import SVMResults from './components/SVMResults';
import Scene3D from './components/Scene3D';
import SVMTutorial from './components/SVMTutorial';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // State for dataset
  const [datasetData, setDatasetData] = useState(null);
  
  // State for SVM results
  const [svmResults, setSvmResults] = useState(null);
  
  // State for kernel transform results
  const [kernelResults, setKernelResults] = useState(null);

  /**
   * Handle starting the tutorial
   */
  const handleStartTutorial = async () => {
    setHasStarted(true);
    // Automatically generate the first dataset
    await handleGenerateDataset(1);
  };

  /**
   * Handle generating a dataset for a specific step
   */
  const handleGenerateDataset = async (step) => {
    setLoading(true);
    setError(null);
    setDatasetData(null);
    setSvmResults(null);
    setKernelResults(null);
    
    try {
      const nSamples = step === 3 ? 100 : step === 2 ? 80 : 50;
      const data = await api.generateDataset(step, nSamples, 42);
      setDatasetData(data);
      setCurrentStep(step);
      console.log('Dataset generated:', data);
    } catch (err) {
      setError(`Failed to generate dataset: ${err.message}`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle training SVM on current dataset
   */
  const handleTrainSVM = async () => {
    if (!datasetData || !datasetData.points) {
      setError('Please generate a dataset first!');
      return;
    }

    setLoading(true);
    setError(null);
    setSvmResults(null);
    
    try {
      const kernel = currentStep === 3 ? 'rbf' : 'linear';
      const C = currentStep === 2 ? 0.5 : 1.0;
      
      const results = await api.trainSVM(
        datasetData.points,
        kernel,
        C,
        'scale',
        currentStep
      );
      
      setSvmResults(results);
      console.log('SVM trained:', results);
    } catch (err) {
      setError(`Failed to train SVM: ${err.message}`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle applying kernel transformation
   */
  const handleKernelTransform = async () => {
    if (!datasetData || !datasetData.points) {
      setError('Please generate a dataset first!');
      return;
    }

    setLoading(true);
    setError(null);
    setKernelResults(null);
    
    try {
      const results = await api.applyKernelTrick(
        datasetData.points,
        'poly',
        0.5,
        2
      );
      
      setKernelResults(results);
      console.log('Kernel transformation applied:', results);
    } catch (err) {
      setError(`Failed to apply kernel transform: ${err.message}`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Welcome screen before tutorial starts
  if (!hasStarted) {
    const welcomeStyles = getStyles(isDarkMode);
    return (
      <div style={welcomeStyles.app}>
        {/* Theme Toggle */}
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)}
          style={welcomeStyles.themeToggle}
        >
          {isDarkMode ? '☀️' : '🌙'}
        </button>
        
        <div style={welcomeStyles.welcomeContainer}>
          <h1 style={welcomeStyles.welcomeTitle}>🧠 Support Vector Machines</h1>
          <h2 style={welcomeStyles.welcomeSubtitle}>Interactive Learning Experience</h2>
          <p style={welcomeStyles.authorCredit}>Created by Haider Amin</p>
          
          <div style={welcomeStyles.welcomeContent}>
            <p style={welcomeStyles.welcomeText}>
              Welcome! This interactive tutorial will teach you about Support Vector Machines (SVMs), 
              one of the most powerful and elegant algorithms in machine learning.
            </p>
            <p style={welcomeStyles.welcomeText}>
              Through three hands-on lessons, you'll learn:
            </p>
            <ul style={welcomeStyles.welcomeList}>
              <li>📐 How SVMs find optimal decision boundaries</li>
              <li>📏 The mathematics of margins and support vectors</li>
              <li>✨ The kernel trick for non-linear classification</li>
              <li>🎨 Interactive 3D visualizations of the concepts</li>
            </ul>
            <p style={welcomeStyles.welcomeText}>
              Each lesson includes explanations, mathematical formulas, and live visualizations 
              that you can interact with. Let's begin your journey into the world of SVMs!
            </p>
          </div>

          <button 
            onClick={handleStartTutorial}
            style={welcomeStyles.startButton}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            🚀 Start Learning
          </button>
        </div>
      </div>
    );
  }

  const styles = getStyles(isDarkMode);

  return (
    <div style={styles.app}>
      {/* Theme Toggle */}
      <button 
        onClick={() => setIsDarkMode(!isDarkMode)}
        style={styles.themeToggle}
      >
        {isDarkMode ? '☀️' : '🌙'}
      </button>
      
      <header style={styles.header}>
        <h1 style={styles.mainTitle}>🧠 SVM Interactive Tutorial</h1>
        <p style={styles.subtitle}>
          Explore Support Vector Machines through interactive data visualization
        </p>
        <p style={styles.authorCreditSmall}>Created by Haider Amin</p>
      </header>

      {/* Control Panel */}
      <div style={styles.controlPanel}>
        <div style={styles.stepButtons}>
          <h3 style={styles.controlTitle}>Tutorial Steps</h3>
          <div style={styles.buttonGroup}>
            <button
              onClick={() => handleGenerateDataset(1)}
              disabled={loading}
              style={{
                ...styles.button,
                ...styles.step1Button,
                ...(currentStep === 1 && styles.activeButton)
              }}
            >
              Step 1: Linear Separable
            </button>
            <button
              onClick={() => handleGenerateDataset(2)}
              disabled={loading}
              style={{
                ...styles.button,
                ...styles.step2Button,
                ...(currentStep === 2 && styles.activeButton)
              }}
            >
              Step 2: Overlapping Classes
            </button>
            <button
              onClick={() => handleGenerateDataset(3)}
              disabled={loading}
              style={{
                ...styles.button,
                ...styles.step3Button,
                ...(currentStep === 3 && styles.activeButton)
              }}
            >
              Step 3: Circular Pattern
            </button>
          </div>
        </div>
      </div>

      {/* Loading Indicator */}
      {loading && (
        <div style={styles.loadingBox}>
          <div style={styles.spinner}></div>
          <p>Processing...</p>
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div style={styles.errorBox}>
          <strong>❌ Error:</strong> {error}
        </div>
      )}

      {/* Tutorial Section */}
      <SVMTutorial currentStep={currentStep} isDarkMode={isDarkMode} />

      {/* Results Display */}
      <div style={styles.resultsContainer}>
        {/* 3D Visualization */}
        {(datasetData || svmResults || kernelResults) && (
          <div style={styles.sceneContainer}>
            <h3 style={styles.sceneTitle}>🎨 3D Visualization</h3>
            
            {/* Action Buttons Above Scene */}
            <div style={styles.sceneActionButtons}>
              <button
                onClick={handleTrainSVM}
                disabled={loading || !datasetData}
                style={{
                  ...styles.smallButton,
                  ...styles.trainButton
                }}
              >
                {loading ? '⏳ Training...' : '🎯 Train SVM'}
              </button>
              {currentStep === 3 && (
                <button
                  onClick={handleKernelTransform}
                  disabled={loading || !datasetData}
                  style={{
                    ...styles.smallButton,
                    ...styles.kernelButton
                  }}
                >
                  {loading ? '⏳ Transforming...' : '🔮 Apply Kernel Trick'}
                </button>
              )}
            </div>
            
            <Scene3D
              dataPoints={
                kernelResults?.transformed_points || 
                datasetData?.points || 
                []
              }
              supportVectors={
                kernelResults?.support_vectors || 
                svmResults?.support_vectors || 
                []
              }
              hyperplane={svmResults?.hyperplane || null}
              hyperplane3d={kernelResults?.hyperplane_3d || null}
              marginBoundaries={svmResults?.margin_boundaries || null}
              is3D={!!kernelResults}
            />
          </div>
        )}

        {datasetData && (
          <DataDisplay 
            data={datasetData} 
            title="Generated Dataset"
          />
        )}

        {svmResults && (
          <SVMResults 
            data={svmResults} 
            title="SVM Training Results"
          />
        )}

        {kernelResults && (
          <SVMResults 
            data={kernelResults} 
            title="Kernel Transformation Results (3D)"
          />
        )}
      </div>

      {/* Instructions */}
      {!datasetData && !loading && (
        <div style={styles.instructions}>
          <h3>👋 Welcome!</h3>
          <ol style={styles.instructionsList}>
            <li>Choose a tutorial step to generate a dataset</li>
            <li>Click "Train SVM" to train the model</li>
            <li>View the results below (hyperplane, support vectors, etc.)</li>
            <li>For Step 3, try the "Apply Kernel Trick" button to see 3D transformation</li>
          </ol>
          <p style={styles.note}>
            💡 <strong>Note:</strong> Make sure your Django backend is running on http://localhost:8000
          </p>
        </div>
      )}
      
      {/* Footer */}
      <footer style={styles.footer}>
        <p style={styles.footerText}>Created by Haider Amin • 2025</p>
        <p style={styles.footerText}>Educational Project - Web Development Course</p>
      </footer>
    </div>
  );
}

const getStyles = (isDarkMode) => {
  const theme = isDarkMode ? {
    bg: '#0f172a',
    bgSecondary: '#1e293b',
    bgTertiary: '#0f172a',
    text: '#e2e8f0',
    textSecondary: '#94a3b8',
    textBright: '#f1f5f9',
    border: '#334155',
    accent: '#fbbf24',
    accentSecondary: '#60a5fa',
    shadow: 'rgba(0, 0, 0, 0.3)',
    pixelBorder: '3px solid #334155',
  } : {
    bg: '#fef3c7',
    bgSecondary: '#fde68a',
    bgTertiary: '#fcd34d',
    text: '#1e293b',
    textSecondary: '#475569',
    textBright: '#0f172a',
    border: '#d97706',
    accent: '#f59e0b',
    accentSecondary: '#3b82f6',
    shadow: 'rgba(0, 0, 0, 0.2)',
    pixelBorder: '3px solid #d97706',
  };

  return {
    app: {
      minHeight: '100vh',
      backgroundColor: theme.bg,
      color: theme.text,
      padding: '20px',
      fontFamily: '"Press Start 2P", cursive',
      imageRendering: 'pixelated',
    },
    themeToggle: {
      position: 'fixed',
      top: '20px',
      right: '20px',
      fontSize: '1.5rem',
      padding: '10px 15px',
      backgroundColor: theme.bgSecondary,
      color: theme.text,
      border: theme.pixelBorder,
      borderRadius: '0',
      cursor: 'pointer',
      zIndex: 1000,
      boxShadow: '4px 4px 0 ' + theme.border,
      fontFamily: '"Press Start 2P", cursive',
    },
    welcomeContainer: {
      maxWidth: '800px',
      margin: '0 auto',
      padding: '60px 40px',
      textAlign: 'center',
    },
    welcomeTitle: {
      fontSize: '2rem',
      margin: '0 0 20px 0',
      color: theme.accent,
      fontWeight: 'normal',
      lineHeight: '1.5',
    },
    welcomeSubtitle: {
      fontSize: '1rem',
      margin: '0 0 10px 0',
      color: theme.accentSecondary,
      fontWeight: 'normal',
      lineHeight: '1.5',
    },
    authorCredit: {
      fontSize: '0.6rem',
      margin: '0 0 40px 0',
      color: theme.textSecondary,
      fontWeight: 'normal',
      fontStyle: 'italic',
      letterSpacing: '1px',
    },
    welcomeContent: {
      backgroundColor: theme.bgSecondary,
      padding: '40px',
      border: theme.pixelBorder,
      marginBottom: '40px',
      boxShadow: '8px 8px 0 ' + theme.border,
      textAlign: 'left',
    },
    welcomeText: {
      fontSize: '0.7rem',
      lineHeight: '1.8',
      marginBottom: '20px',
      color: theme.text,
    },
    welcomeList: {
      fontSize: '0.7rem',
      lineHeight: '2',
      marginBottom: '20px',
      marginLeft: '40px',
      color: theme.text,
    },
    startButton: {
      fontSize: '1rem',
      padding: '20px 60px',
      backgroundColor: theme.accent,
      color: theme.bgTertiary,
      border: '3px solid ' + theme.border,
      borderRadius: '0',
      cursor: 'pointer',
      fontWeight: 'normal',
      boxShadow: '6px 6px 0 ' + theme.border,
      transition: 'transform 0.1s',
      fontFamily: '"Press Start 2P", cursive',
    },
    header: {
      textAlign: 'center',
      marginBottom: '30px',
      paddingBottom: '20px',
      borderBottom: theme.pixelBorder,
    },
    mainTitle: {
      fontSize: '1.5rem',
      margin: '0 0 10px 0',
      color: theme.textBright,
      lineHeight: '1.5',
    },
    subtitle: {
      fontSize: '0.7rem',
      color: theme.textSecondary,
      margin: '0 0 8px 0',
      lineHeight: '1.5',
    },
    authorCreditSmall: {
      fontSize: '0.5rem',
      color: theme.textSecondary,
      margin: 0,
      fontStyle: 'italic',
      letterSpacing: '1px',
      opacity: 0.7,
    },
    controlPanel: {
      backgroundColor: theme.bgSecondary,
      border: theme.pixelBorder,
      padding: '20px',
      marginBottom: '30px',
      boxShadow: '6px 6px 0 ' + theme.border,
    },
    controlTitle: {
      color: theme.textSecondary,
      fontSize: '0.8rem',
      marginTop: 0,
      marginBottom: '15px',
    },
    stepButtons: {
      marginBottom: '20px',
    },
    actionButtons: {
      marginBottom: 0,
    },
    buttonGroup: {
      display: 'flex',
      gap: '10px',
      flexWrap: 'wrap',
    },
    button: {
      padding: '12px 24px',
      fontSize: '0.7rem',
      fontWeight: 'normal',
      border: '3px solid transparent',
      borderRadius: '0',
      cursor: 'pointer',
      transition: 'all 0.1s',
      flex: '1',
      minWidth: '180px',
      fontFamily: '"Press Start 2P", cursive',
      boxShadow: '4px 4px 0 rgba(0,0,0,0.3)',
    },
    step1Button: {
      backgroundColor: '#3b82f6',
      color: 'white',
      border: '3px solid #2563eb',
    },
    step2Button: {
      backgroundColor: '#f59e0b',
      color: 'white',
      border: '3px solid #d97706',
    },
    step3Button: {
      backgroundColor: '#8b5cf6',
      color: 'white',
      border: '3px solid #7c3aed',
    },
    trainButton: {
      backgroundColor: '#10b981',
      color: 'white',
      border: '3px solid #059669',
    },
    kernelButton: {
      backgroundColor: '#ec4899',
      color: 'white',
      border: '3px solid #db2777',
    },
    activeButton: {
      transform: 'scale(1.05)',
      boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)',
    },
    loadingBox: {
      backgroundColor: theme.bgSecondary,
      border: theme.pixelBorder,
      padding: '30px',
      textAlign: 'center',
      marginBottom: '20px',
      boxShadow: '6px 6px 0 ' + theme.border,
    },
    spinner: {
      border: '4px solid ' + theme.border,
      borderTop: '4px solid #3b82f6',
      borderRadius: '0',
      width: '50px',
      height: '50px',
      animation: 'spin 1s linear infinite',
      margin: '0 auto 15px',
    },
    errorBox: {
      backgroundColor: isDarkMode ? '#7f1d1d' : '#fee2e2',
      border: '3px solid #dc2626',
      padding: '15px 20px',
      marginBottom: '20px',
      color: isDarkMode ? '#fecaca' : '#991b1b',
      boxShadow: '4px 4px 0 #991b1b',
    },
    resultsContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
    },
    sceneContainer: {
      marginBottom: '20px',
    },
    sceneTitle: {
      color: theme.textBright,
      marginTop: 0,
      marginBottom: '15px',
      fontSize: '1rem',
    },
    sceneActionButtons: {
      display: 'flex',
      gap: '10px',
      marginBottom: '15px',
      width: '100%',
    },
    smallButton: {
      padding: '12px 24px',
      fontSize: '0.7rem',
      fontWeight: 'normal',
      border: '3px solid transparent',
      borderRadius: '0',
      cursor: 'pointer',
      transition: 'all 0.1s',
      flex: '1',
      fontFamily: '"Press Start 2P", cursive',
      boxShadow: '4px 4px 0 rgba(0,0,0,0.3)',
    },
    instructions: {
      backgroundColor: theme.bgSecondary,
      border: theme.pixelBorder,
      padding: '30px',
      maxWidth: '800px',
      margin: '0 auto',
      boxShadow: '6px 6px 0 ' + theme.border,
    },
    instructionsList: {
      textAlign: 'left',
      color: theme.text,
      lineHeight: '1.8',
      fontSize: '0.7rem',
    },
    note: {
      marginTop: '20px',
      padding: '15px',
      backgroundColor: theme.bgTertiary,
      border: '3px solid #3b82f6',
      color: theme.textSecondary,
      fontSize: '0.7rem',
      boxShadow: '4px 4px 0 #2563eb',
    },
    footer: {
      textAlign: 'center',
      marginTop: '60px',
      paddingTop: '30px',
      paddingBottom: '20px',
      borderTop: theme.pixelBorder,
    },
    footerText: {
      fontSize: '0.5rem',
      color: theme.textSecondary,
      margin: '5px 0',
      lineHeight: '1.5',
      opacity: 0.7,
    },
  };
};

export default App;

