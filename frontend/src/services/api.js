/**
 * API Service Layer
 * Handles all communication with the Django backend
 */

import axios from 'axios';

const API_BASE = 'http://localhost:8000/api';

export const api = {
  /**
   * Generate dataset for a specific tutorial step
   * @param {string|number} step - Tutorial step (1, 2, or 3)
   * @param {number} nSamples - Number of data points to generate
   * @param {number} seed - Random seed for reproducibility
   * @returns {Promise} Response with points and metadata
   */
  generateDataset: async (step, nSamples = 50, seed = 42) => {
    try {
      const response = await axios.post(`${API_BASE}/dataset/${step}`, {
        n_samples: nSamples,
        seed: seed
      });
      return response.data;
    } catch (error) {
      console.error('Error generating dataset:', error);
      throw error;
    }
  },

  /**
   * Train SVM on provided data points
   * @param {Array} points - Array of data points with x, y, label
   * @param {string} kernel - Kernel type: 'linear', 'poly', 'rbf'
   * @param {number} C - Regularization parameter
   * @param {string|number} gamma - Kernel coefficient
   * @param {number} step - Tutorial step number
   * @returns {Promise} Response with hyperplane, support vectors, etc.
   */
  trainSVM: async (points, kernel = 'linear', C = 1.0, gamma = 'scale', step = 1) => {
    try {
      const response = await axios.post(`${API_BASE}/svm/train`, {
        points,
        kernel,
        C,
        gamma,
        step
      });
      return response.data;
    } catch (error) {
      console.error('Error training SVM:', error);
      throw error;
    }
  },

  /**
   * Apply kernel trick to transform 2D data to 3D
   * @param {Array} points - Array of 2D data points
   * @param {string} kernel - Kernel type: 'poly' or 'rbf'
   * @param {number} gamma - Kernel coefficient
   * @param {number} degree - Polynomial degree (for poly kernel)
   * @returns {Promise} Response with transformed points and 3D hyperplane
   */
  applyKernelTrick: async (points, kernel = 'poly', gamma = 0.5, degree = 3) => {
    try {
      const response = await axios.post(`${API_BASE}/svm/kernel-transform`, {
        points,
        kernel,
        gamma,
        degree
      });
      return response.data;
    } catch (error) {
      console.error('Error applying kernel trick:', error);
      throw error;
    }
  },

  /**
   * Get experiment history for a user
   * @param {number} userId - User ID (optional)
   * @returns {Promise} Array of experiments
   */
  getExperiments: async (userId = null) => {
    try {
      const url = userId 
        ? `${API_BASE}/experiments/${userId}` 
        : `${API_BASE}/experiments/`;
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error('Error fetching experiments:', error);
      throw error;
    }
  },

  /**
   * Get detailed information about a specific experiment
   * @param {number} experimentId - Experiment ID
   * @returns {Promise} Experiment details
   */
  getExperimentDetail: async (experimentId) => {
    try {
      const response = await axios.get(`${API_BASE}/experiment/${experimentId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching experiment detail:', error);
      throw error;
    }
  }
};

export default api;
