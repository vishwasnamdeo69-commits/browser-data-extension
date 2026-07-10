/**
 * Search functionality for storage entries
 */

import { matchesSearch } from './utils.js';
import { renderStorageEntries, renderNoResults } from './renderer.js';

/**
 * Filter entries based on search query
 * @param {Array} entries - Storage entries
 * @param {string} query - Search query
 * @returns {Array} Filtered entries
 */
export function filterEntries(entries, query) {
  if (!query || query.trim() === '') {
    return entries;
  }

  return entries.filter((entry) => {
    return (
      matchesSearch(entry.key, query) ||
      matchesSearch(entry.value, query) ||
      matchesSearch(entry.storageType, query)
    );
  });
}

/**
 * Setup search functionality
 * @param {HTMLElement} searchInput - Search input element
 * @param {HTMLElement} container - Results container element
 * @param {Array} allEntries - All storage entries
 */
export function setupSearch(searchInput, container, allEntries) {
  let debounceTimer;

  searchInput.addEventListener('input', (event) => {
    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {
      const query = event.target.value;
      const filtered = filterEntries(allEntries, query);

      if (filtered.length === 0 && query.trim() !== '') {
        renderNoResults(container, query);
      } else {
        renderStorageEntries(filtered, container);
      }
    }, 100); // Debounce for 100ms
  });

  // Setup keyboard shortcuts
  setupKeyboardShortcuts(searchInput);
}

/**
 * Setup keyboard shortcuts
 * @param {HTMLElement} searchInput - Search input element
 */
function setupKeyboardShortcuts(searchInput) {
  // Focus search with Ctrl+K or Cmd+K
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
      event.preventDefault();
      searchInput.focus();
      searchInput.select();
    }

    // Clear search with Escape if focused
    if (event.key === 'Escape' && document.activeElement === searchInput) {
      searchInput.value = '';
      searchInput.blur();
      // Dispatch input event to update results
      searchInput.dispatchEvent(new Event('input'));
    }
  });
}
