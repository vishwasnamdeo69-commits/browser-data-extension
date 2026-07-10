/**
 * Utility functions for size calculation and formatting
 */

/**
 * Calculate the approximate size of a string in bytes (UTF-8)
 * @param {string} str - The string to calculate size for
 * @returns {number} Size in bytes
 */
export function calculateStringSize(str) {
  if (typeof str !== 'string') {
    str = String(str);
  }
  return new Blob([str]).size;
}

/**
 * Format bytes into human-readable format
 * @param {number} bytes - Number of bytes
 * @returns {string} Formatted size (e.g., "1.2 KB", "512 B")
 */
export function formatBytes(bytes) {
  if (bytes === 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Extract domain from URL
 * @param {string} url - Full URL
 * @returns {string} Domain name
 */
export function extractDomain(url) {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname;
  } catch (error) {
    return url;
  }
}

/**
 * Check if a string matches a search query (case-insensitive)
 * @param {string} text - Text to search in
 * @param {string} query - Search query
 * @returns {boolean} True if matches
 */
export function matchesSearch(text, query) {
  try {
    if (!query) return true;
    // Convert to string defensively
    const textStr = String(text || '');
    const queryStr = String(query || '');
    return textStr.toLowerCase().includes(queryStr.toLowerCase());
  } catch (error) {
    console.warn('Error in matchesSearch:', error);
    return false;
  }
}

/**
 * Group array of items by a property
 * @param {Array} items - Items to group
 * @param {string} key - Property to group by
 * @returns {Object} Grouped items
 */
export function groupBy(items, key) {
  return items.reduce((result, item) => {
    const group = item[key];
    if (!result[group]) {
      result[group] = [];
    }
    result[group].push(item);
    return result;
  }, {});
}

/**
 * Truncate long strings
 * @param {string} str - String to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated string
 */
export function truncate(str, maxLength = 50) {
  if (str.length <= maxLength) return str;
  return str.substring(0, maxLength) + '...';
}

/**
 * Escape HTML special characters
 * @param {string} str - String to escape
 * @returns {string} Escaped string
 */
export function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/**
 * Deep clone an object
 * @param {Object} obj - Object to clone
 * @returns {Object} Cloned object
 */
export function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}
