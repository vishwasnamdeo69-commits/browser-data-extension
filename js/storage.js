/**
 * Retrieve storage data from the active tab
 */

/**
 * Get localStorage and sessionStorage from active tab
 * @param {number} tabId - Active tab ID
 * @returns {Promise} Promise containing storage data
 */
export async function getTabStorage(tabId) {
  try {
    const results = await chrome.scripting.executeScript({
      target: { tabId },
      function: collectStorageData,
    });

    if (results && results[0]) {
      return results[0].result;
    }
    return { localStorage: [], sessionStorage: [] };
  } catch (error) {
    console.error('Error retrieving storage:', error);
    return { localStorage: [], sessionStorage: [] };
  }
}

/**
 * Collect localStorage and sessionStorage data from the page
 * Runs in the context of the page
 * @returns {Object} Storage data with localStorage and sessionStorage arrays
 */
function collectStorageData() {
  const storageData = {
    localStorage: [],
    sessionStorage: [],
  };

  try {
    // Collect localStorage
    if (typeof Storage !== 'undefined' && localStorage) {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        const value = localStorage.getItem(key);
        storageData.localStorage.push({ key, value });
      }
    }
  } catch (error) {
    console.warn('Cannot access localStorage:', error);
  }

  try {
    // Collect sessionStorage
    if (typeof Storage !== 'undefined' && sessionStorage) {
      for (let i = 0; i < sessionStorage.length; i++) {
        const key = sessionStorage.key(i);
        const value = sessionStorage.getItem(key);
        storageData.sessionStorage.push({ key, value });
      }
    }
  } catch (error) {
    console.warn('Cannot access sessionStorage:', error);
  }

  return storageData;
}

/**
 * Format storage entries into unified format
 * @param {Object} storageData - Raw storage data
 * @returns {Array} Formatted entries with metadata
 */
export function formatStorageEntries(storageData) {
  try {
    const entries = [];

    if (storageData && Array.isArray(storageData.localStorage)) {
      storageData.localStorage.forEach(({ key, value }) => {
        try {
          entries.push({
            key: key || 'unnamed',
            value: value || '',
            storageType: 'Local Storage',
            storageTypeShort: 'localStorage',
          });
        } catch (itemError) {
          console.warn('Error formatting localStorage entry:', itemError);
        }
      });
    }

    if (storageData && Array.isArray(storageData.sessionStorage)) {
      storageData.sessionStorage.forEach(({ key, value }) => {
        try {
          entries.push({
            key: key || 'unnamed',
            value: value || '',
            storageType: 'Session Storage',
            storageTypeShort: 'sessionStorage',
          });
        } catch (itemError) {
          console.warn('Error formatting sessionStorage entry:', itemError);
        }
      });
    }

    return entries;
  } catch (error) {
    console.error('Error formatting storage entries:', error);
    return [];
  }
}

/**
 * Check if a tab URL is restricted
 * @param {string} url - Tab URL
 * @returns {boolean} True if URL is restricted
 */
export function isRestrictedUrl(url) {
  const restrictedPrefixes = [
    'chrome://',
    'chrome-extension://',
    'edge://',
    'about:',
    'moz-extension://',
  ];

  return restrictedPrefixes.some((prefix) => url.startsWith(prefix));
}
