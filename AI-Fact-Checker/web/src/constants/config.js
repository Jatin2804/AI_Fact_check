/**
 * Application Configuration Constants
 */

export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
  TIMEOUT: 30000, // 30 seconds
};

export const FILE_CONFIG = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_TYPES: ['application/pdf'],
  ALLOWED_EXTENSIONS: ['.pdf'],
};

export const APP_CONFIG = {
  APP_NAME: 'AI Fact-Checker',
  VERSION: '1.0.0',
};

export const STATUS_TYPES = {
  VERIFIED: 'VERIFIED',
  FALSE: 'FALSE',
  INACCURATE: 'INACCURATE',
  PENDING: 'PENDING',
};
