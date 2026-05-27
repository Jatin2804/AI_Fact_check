/**
 * Utility helper functions
 */

/**
 * Format file size to human-readable format
 * @param {number} bytes - File size in bytes
 * @returns {string} - Formatted file size
 */
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

/**
 * Validate if file is a PDF
 * @param {File} file - File to validate
 * @returns {boolean} - True if valid PDF
 */
export const isValidPDF = (file) => {
  return file && file.type === 'application/pdf';
};

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} - Truncated text
 */
export const truncateText = (text, maxLength = 100) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Get status color class
 * @param {string} status - Status type
 * @returns {object} - Color classes for the status
 */
export const getStatusColors = (status) => {
  const colors = {
    VERIFIED: {
      border: 'border-emerald-500/50',
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-400',
      shadow: 'shadow-[0_0_15px_rgba(16,185,129,0.1)]',
    },
    FALSE: {
      border: 'border-rose-500/50',
      bg: 'bg-rose-500/10',
      text: 'text-rose-400',
      shadow: 'shadow-[0_0_15px_rgba(244,63,94,0.1)]',
    },
    INACCURATE: {
      border: 'border-amber-500/50',
      bg: 'bg-amber-500/10',
      text: 'text-amber-400',
      shadow: 'shadow-[0_0_15px_rgba(245,158,11,0.1)]',
    },
    PENDING: {
      border: 'border-slate-500/50',
      bg: 'bg-slate-500/10',
      text: 'text-slate-400',
      shadow: 'shadow-[0_0_15px_rgba(148,163,184,0.1)]',
    },
  };
  
  return colors[status] || colors.PENDING;
};

/**
 * Format date to readable string
 * @param {Date|string} date - Date to format
 * @returns {string} - Formatted date string
 */
export const formatDate = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} - Debounced function
 */
export const debounce = (func, wait = 300) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};
