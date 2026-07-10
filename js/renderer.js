/**
 * Render storage data to the UI
 */

import { calculateStringSize, formatBytes, groupBy, escapeHtml } from './utils.js';

/**
 * Render all storage entries grouped by type
 * @param {Array} entries - Storage entries to render
 * @param {HTMLElement} container - Container element
 */
export function renderStorageEntries(entries, container) {
  try {
    if (!entries || entries.length === 0) {
      renderEmptyState(container);
      return;
    }

    // Group by storage type
    const grouped = groupBy(entries, 'storageType');
    container.innerHTML = '';

    // Render each group with proper order
    const order = ['Local Storage', 'Session Storage', 'Cookies'];
    order.forEach((type) => {
      if (grouped[type]) {
        const section = createStorageSection(type, grouped[type]);
        container.appendChild(section);
      }
    });
  } catch (error) {
    console.error('Error rendering storage entries:', error);
    container.innerHTML = `
      <div class="error-state">
        <p>Error rendering storage entries. Please try again.</p>
      </div>
    `;
  }
}

/**
 * Create a storage section for a storage type
 * @param {string} type - Storage type (e.g., "Local Storage")
 * @param {Array} items - Storage items of this type
 * @returns {HTMLElement} Section element
 */
function createStorageSection(type, items) {
  try {
    const section = document.createElement('div');
    section.className = 'storage-section';
    section.setAttribute('role', 'region');
    section.setAttribute('aria-label', `${type} entries`);

    // Section header
    const header = document.createElement('div');
    header.className = 'storage-section-header';

    const icon = document.createElement('span');
    icon.className = 'storage-section-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = getStorageIcon(type);

    const title = document.createElement('h2');
    title.className = 'storage-section-title';
    title.textContent = type;

    const count = document.createElement('span');
    count.className = 'storage-section-count';
    count.textContent = `${items.length} ${items.length === 1 ? 'item' : 'items'}`;

    header.appendChild(icon);
    header.appendChild(title);
    header.appendChild(count);

    // Storage items
    const itemsContainer = document.createElement('div');
    itemsContainer.className = 'storage-items';

    items.forEach((item) => {
      const itemElement = createStorageItem(item);
      itemsContainer.appendChild(itemElement);
    });

    section.appendChild(header);
    section.appendChild(itemsContainer);

    return section;
  } catch (error) {
    console.error('Error creating storage section:', error, type, items);
    // Return a safe fallback section
    const fallback = document.createElement('div');
    fallback.className = 'storage-section';
    fallback.innerHTML = `<div class="storage-section-header"><h2>${type}</h2></div>`;
    return fallback;
  }
}

/**
 * Create a single storage item element
 * @param {Object} item - Storage item data
 * @returns {HTMLElement} Item element
 */
function createStorageItem(item) {
  try {
    const itemEl = document.createElement('div');
    itemEl.className = 'storage-item';
    itemEl.setAttribute('role', 'article');

    // Defensive: ensure item properties exist
    const key = item.key ? String(item.key) : '';
    const value = item.value ? String(item.value) : '';
    const storageType = item.storageType || 'Unknown';
    const storageTypeShort = item.storageTypeShort || 'unknown';

    const size = calculateStringSize(key + value);

    // Header section
    const header = document.createElement('div');
    header.className = 'item-header';

    const keyWrapper = document.createElement('div');
    keyWrapper.className = 'item-key-wrapper';

    const keyEl = document.createElement('div');
    keyEl.className = 'item-key';
    keyEl.textContent = key;
    keyEl.setAttribute('title', key);

    const typeEl = document.createElement('span');
    typeEl.className = `item-storage-type ${storageTypeShort}`;
    typeEl.textContent = getStorageTypeBadge(storageType);

    const sizeEl = document.createElement('div');
    sizeEl.className = 'item-size';
    sizeEl.textContent = formatBytes(size);
    sizeEl.setAttribute('title', `${size} bytes`);

    keyWrapper.appendChild(keyEl);
    keyWrapper.appendChild(typeEl);

    header.appendChild(keyWrapper);
    header.appendChild(sizeEl);

    // Value section
    const valueContainer = document.createElement('div');
    valueContainer.className = 'item-value';
    valueContainer.setAttribute('aria-label', `Value: ${value}`);

    // Truncate very long values for display but keep full in title
    const displayValue =
      value.length > 500 ? value.substring(0, 500) + '\n...' : value;
    valueContainer.textContent = displayValue;
    valueContainer.setAttribute('title', value);

    itemEl.appendChild(header);
    itemEl.appendChild(valueContainer);

    return itemEl;
  } catch (error) {
    console.error('Error creating storage item:', error, item);
    // Return a safe fallback element
    const fallback = document.createElement('div');
    fallback.className = 'storage-item';
    fallback.innerHTML = '<div class="item-key">Error rendering item</div>';
    return fallback;
  }
}

/**
 * Render empty state
 * @param {HTMLElement} container - Container element
 */
function renderEmptyState(container) {
  container.innerHTML = `
    <div class="empty-state">
      <div class="empty-state-icon">🔍</div>
      <h2 class="empty-state-title">No Storage Found</h2>
      <p class="empty-state-description">
        This page does not have any local storage, session storage, or cookies.
      </p>
    </div>
  `;
}

/**
 * Render no search results state
 * @param {HTMLElement} container - Container element
 * @param {string} query - Search query
 */
export function renderNoResults(container, query) {
  container.innerHTML = `
    <div class="no-results">
      <div class="no-results-icon">🎯</div>
      <h2 class="no-results-title">No Results</h2>
      <p class="no-results-description">
        No storage entries match "<strong>${escapeHtml(query)}</strong>"
      </p>
    </div>
  `;
}

/**
 * Get storage type icon
 * @param {string} type - Storage type
 * @returns {string} Icon emoji
 */
function getStorageIcon(type) {
  const icons = {
    'Local Storage': '💾',
    'Session Storage': '🔒',
    Cookies: '🍪',
  };
  return icons[type] || '📦';
}

/**
 * Get storage type badge text
 * @param {string} type - Storage type
 * @returns {string} Badge text
 */
function getStorageTypeBadge(type) {
  const badges = {
    'Local Storage': 'Local',
    'Session Storage': 'Session',
    Cookies: 'Cookie',
  };
  return badges[type] || type;
}

/**
 * Update stats footer
 * @param {Array} entries - All entries
 * @param {number} totalSize - Total size in bytes
 * @param {HTMLElement} footer - Footer element
 */
export function updateStats(entries, footer) {
  if (!entries || entries.length === 0) {
    footer.textContent = 'No storage data';
    return;
  }

  let totalSize = 0;
  entries.forEach((entry) => {
    totalSize += calculateStringSize(entry.key + entry.value);
  });

  const localStorage = entries.filter((e) => e.storageType === 'Local Storage').length;
  const sessionStorage = entries.filter((e) => e.storageType === 'Session Storage').length;
  const cookies = entries.filter((e) => e.storageType === 'Cookies').length;

  footer.textContent = `${entries.length} entries • ${formatBytes(totalSize)} total ${localStorage > 0 ? `• ${localStorage} local` : ''} ${sessionStorage > 0 ? `• ${sessionStorage} session` : ''} ${cookies > 0 ? `• ${cookies} cookies` : ''}`;
}

/**
 * Show error message
 * @param {string} message - Error message
 * @param {HTMLElement} container - Error container element
 */
export function showError(message, container) {
  container.textContent = message;
  container.classList.remove('hidden');
}

/**
 * Hide error message
 * @param {HTMLElement} container - Error container element
 */
export function hideError(container) {
  container.classList.add('hidden');
}
