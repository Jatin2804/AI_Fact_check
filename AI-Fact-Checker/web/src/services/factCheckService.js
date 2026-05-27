import apiClient from './api';

/**
 * Fact Check Service
 * Handles all API calls related to fact-checking operations
 */

/**
 * Upload and verify a PDF document
 * @param {File} file - The PDF file to verify
 * @returns {Promise} - Response containing verification results
 */
export const verifyPDF = async (file) => {
  try {
    const formData = new FormData();
    formData.append('document', file);

    console.log(' API Request: POST /api/verify-pdf');
    console.log('File:', file.name, `(${(file.size / 1024).toFixed(2)} KB)`);

    const response = await apiClient.post('/api/verify-pdf', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    console.log('API Response:', response.status, response.statusText);
    return response.data;
  } catch (error) {
    console.error('API Error:', error.response?.status, error.message);
    
    throw {
      message: error.response?.data?.error || error.message || 'Failed to verify document',
      status: error.response?.status,
      data: error.response?.data,
    };
  }
};

/**
 * Verify a single text claim
 * @param {string} claim - The claim text to verify
 * @returns {Promise} - Response containing verification result
 */
export const verifyClaim = async (claim) => {
  try {
    const response = await apiClient.post('/api/verify-claim', { claim });
    return response.data;
  } catch (error) {
    throw {
      message: error.response?.data?.error || 'Failed to verify claim',
      status: error.response?.status,
      data: error.response?.data,
    };
  }
};

/**
 * Get verification history (if implemented on backend)
 * @returns {Promise} - Response containing verification history
 */
export const getVerificationHistory = async () => {
  try {
    const response = await apiClient.get('/api/history');
    return response.data;
  } catch (error) {
    throw {
      message: error.response?.data?.error || 'Failed to fetch history',
      status: error.response?.status,
      data: error.response?.data,
    };
  }
};

/**
 * Health check for the API
 * @returns {Promise} - Response containing API health status
 */
export const checkAPIHealth = async () => {
  try {
    const response = await apiClient.get('/api/health');
    return response.data;
  } catch (error) {
    throw {
      message: 'API is not responding',
      status: error.response?.status,
    };
  }
};
