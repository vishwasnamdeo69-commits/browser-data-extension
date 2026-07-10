/**
 * Main popup script - orchestrates storage exploration
 */

import { getTabStorage, formatStorageEntries, isRestrictedUrl } from './storage.js';
import { getTabCookies, formatCookieEntries } from './cookies.js';
import { renderStorageEntries, updateStats, showError, hideError } from './renderer.js';
import { setupSearch } from './search.js';
import { extractDomain } from './utils.js';

// DOM Elements
const mainContent = document.getElementById('mainContent');
const searchInput = document.getElementById('searchInput');
const errorState = document.getElementById('errorState');
const currentDomainEl = document.getElementById('currentDomain');
const storageStatsEl = document.getElementById('storageStats');

// State
let allEntries = [];

/**
 * Initialize the popup
 */
async function init() {
  try {
    console.log('[Storage Explorer] Popup initialized');
    hideError(errorState);

    // Get active tab
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    const activeTab = tabs[0];

    if (!activeTab) {
      throw new Error('Could not find active tab');
    }

    console.log('[Storage Explorer] Active tab:', activeTab.url);

    // Check if URL is restricted
    if (isRestrictedUrl(activeTab.url)) {
      throw new Error(
        'This page does not support storage inspection. Some pages (like chrome:// pages) cannot be inspected.'
      );
    }

    // Update domain display
    const domain = extractDomain(activeTab.url);
    currentDomainEl.textContent = domain;

    // Collect storage data - gracefully handle failures
    let storageData = { localStorage: [], sessionStorage: [] };
    let cookies = [];

    try {
      console.log('[Storage Explorer] Fetching storage data...');
      storageData = await getTabStorage(activeTab.id);
      console.log('[Storage Explorer] Storage fetched:', storageData);
    } catch (error) {
      console.error('[Storage Explorer] Failed to get storage:', error);
      storageData = { localStorage: [], sessionStorage: [] };
    }

    try {
      console.log('[Storage Explorer] Fetching cookies...');
      cookies = await getTabCookies(activeTab.url);
      console.log('[Storage Explorer] Cookies fetched:', cookies.length);
    } catch (error) {
      console.error('[Storage Explorer] Failed to get cookies:', error);
      cookies = [];
    }

    // Format entries - ensure they're valid
    const storageEntries = formatStorageEntries(storageData) || [];
    const cookieEntries = formatCookieEntries(cookies) || [];

    // Combine all entries
    allEntries = [...storageEntries, ...cookieEntries];
    console.log('[Storage Explorer] Total entries:', allEntries.length);

    if (allEntries.length === 0) {
      mainContent.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📭</div>
          <h2 class="empty-state-title">No Storage Found</h2>
          <p class="empty-state-description">
            This page does not have any local storage, session storage, or cookies.
          </p>
        </div>
      `;
      storageStatsEl.textContent = 'No storage data';
      console.log('[Storage Explorer] No storage data found');
      return;
    }

    // Render all entries
    console.log('[Storage Explorer] Rendering entries...');
    renderStorageEntries(allEntries, mainContent);

    // Update stats
    console.log('[Storage Explorer] Updating stats...');
    updateStats(allEntries, storageStatsEl);

    // Setup search functionality
    console.log('[Storage Explorer] Setting up search...');
    setupSearch(searchInput, mainContent, allEntries);
    
    console.log('[Storage Explorer] Popup ready!');
  } catch (error) {
    console.error('[Storage Explorer] Error initializing popup:', error);
    showError(`Error: ${error.message}`, errorState);
    mainContent.innerHTML = '';
  }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', init);
