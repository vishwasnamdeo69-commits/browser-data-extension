/**
 * Retrieve cookies for the active tab's domain
 */

/**
 * Get cookies for the active tab
 * @param {string} url - Tab URL
 * @returns {Promise} Promise containing cookies array
 */
export async function getTabCookies(url) {
  try {
    // Validate URL first
    if (!url || typeof url !== 'string') {
      console.warn('Invalid URL for cookies:', url);
      return [];
    }

    const urlObj = new URL(url);
    
    // Use the full URL for chrome.cookies.getAll()
    const cookies = await chrome.cookies.getAll({ url });
    
    // Ensure we always return an array
    return Array.isArray(cookies) ? cookies : [];
  } catch (error) {
    console.warn('Error retrieving cookies:', error.message);
    // Return empty array instead of failing - don't let cookies break the extension
    return [];
  }
}

/**
 * Format cookie data into storage entry format
 * @param {Array} cookies - Cookies array from chrome.cookies.getAll
 * @returns {Array} Formatted entries
 */
export function formatCookieEntries(cookies) {
  try {
    if (!Array.isArray(cookies) || cookies.length === 0) {
      return [];
    }

    return cookies.map((cookie) => {
      try {
        // Defensive: ensure cookie properties exist
        const value = cookie.value || '';
        const domain = cookie.domain || '';
        const path = cookie.path || '';
        const expirationDate = cookie.expirationDate
          ? new Date(cookie.expirationDate * 1000).toLocaleString()
          : 'Session';
        const secure = Boolean(cookie.secure);
        const httpOnly = Boolean(cookie.httpOnly);
        const sameSite = cookie.sameSite || 'None';

        // Format cookie value with metadata
        const cookieInfo = `Value: ${value}
Domain: ${domain}
Path: ${path}
Expires: ${expirationDate}
Secure: ${secure}
HttpOnly: ${httpOnly}
SameSite: ${sameSite}`;

        return {
          key: cookie.name || 'unnamed',
          value: cookieInfo,
          storageType: 'Cookies',
          storageTypeShort: 'cookies',
          cookieData: cookie,
        };
      } catch (itemError) {
        console.warn('Error formatting individual cookie:', itemError, cookie);
        // Return a safe fallback entry for this cookie
        return {
          key: cookie?.name || 'error-cookie',
          value: 'Error reading cookie data',
          storageType: 'Cookies',
          storageTypeShort: 'cookies',
        };
      }
    });
  } catch (error) {
    console.error('Error formatting cookie entries:', error);
    return [];
  }
}

/**
 * Get cookie size estimate
 * @param {Object} cookie - Cookie object
 * @returns {number} Approximate size in bytes
 */
export function getCookieSize(cookie) {
  const name = cookie.name || '';
  const value = cookie.value || '';
  const domain = cookie.domain || '';
  const path = cookie.path || '';

  // Rough estimation: name + value + domain + path + overhead
  return name.length + value.length + domain.length + path.length + 50;
}
