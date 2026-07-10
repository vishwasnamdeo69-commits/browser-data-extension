/**
 * Background service worker
 * Required by Manifest V3
 */

// Initialize extension
chrome.runtime.onInstalled.addListener(() => {
  console.log('Browser Storage Explorer installed');
});

// Optional: Handle extension uninstall
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === chrome.runtime.OnInstalledReason.UNINSTALLED) {
    console.log('Browser Storage Explorer uninstalled');
  }
});
