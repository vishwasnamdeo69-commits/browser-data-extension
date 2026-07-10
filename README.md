# Browser Storage Explorer

A production-quality Chrome extension that allows you to inspect and manage your website's client-side storage with an intuitive, modern interface.

## Features

- **View All Storage Types**: Inspect localStorage, sessionStorage, and cookies in a unified interface
- **Real-time Search**: Filter across all storage entries by key, value, or storage type
- **Detailed Metrics**: See approximate size of each entry in human-readable format (B, KB, MB)
- **Organized Display**: Storage grouped by type with item counts
- **Modern UI**: Dark theme with premium design inspired by Chrome DevTools and modern design systems
- **Accessibility**: Full keyboard navigation and ARIA labels for screen readers
- **Performance**: Efficient rendering with debounced search
- **Error Handling**: Graceful handling of restricted pages and permission denials

## Folder Structure

```
BrowserStorageExplorer/
├── manifest.json              # Extension manifest (Manifest V3)
├── popup.html                 # Main popup interface
├── README.md                  # This file
├── LICENSE                    # MIT License
├── css/
│   ├── variables.css          # Design tokens and color palette
│   ├── base.css               # Global styles and resets
│   ├── layout.css             # Layout structure
│   ├── components.css         # Component styling
│   └── responsive.css         # Responsive and media queries
├── js/
│   ├── background.js          # Service worker (Manifest V3)
│   ├── popup.js               # Main entry point and orchestration
│   ├── storage.js             # localStorage/sessionStorage collection
│   ├── cookies.js             # Cookie data retrieval
│   ├── renderer.js            # UI rendering functions
│   ├── search.js              # Search functionality
│   └── utils.js               # Utility functions
└── assets/
    └── icons/
        ├── icon-16.png        # 16x16 extension icon
        ├── icon-48.png        # 48x48 extension icon
        └── icon-128.png       # 128x128 extension icon
```

## Permissions Used

The extension requests the following permissions:

- **`activeTab`** - Access the currently active browser tab to inspect its storage
- **`cookies`** - Read cookies for the active domain via `chrome.cookies.getAll()`
- **`scripting`** - Execute scripts to collect localStorage and sessionStorage data
- **`<all_urls>`** - Required to access cookies on any domain

These are the minimum permissions needed to inspect client-side storage.

## How to Load the Extension

### Method 1: Load from Folder (Development)

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top-right corner)
3. Click "Load unpacked"
4. Select the `BrowserStorageExplorer` folder
5. The extension icon will appear in your toolbar

### Method 2: Package for Distribution

1. Navigate to `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Pack extension"
4. Select the `BrowserStorageExplorer` folder
5. A `.crx` file will be created for distribution

## How to Test

### Testing Local Storage
1. Open any website (e.g., https://github.com)
2. Open DevTools (F12) and run in console:
   ```javascript
   localStorage.setItem('theme', 'dark');
   localStorage.setItem('user_id', '12345');
   localStorage.setItem('preferences', JSON.stringify({ lang: 'en' }));
   ```
3. Click the Storage Explorer extension icon
4. You should see your entries listed under "Local Storage"

### Testing Session Storage
1. In DevTools console, run:
   ```javascript
   sessionStorage.setItem('session_token', 'abc123def456');
   sessionStorage.setItem('temp_data', 'some temporary data');
   ```
2. Refresh the extension
3. You should see entries under "Session Storage"

### Testing Cookies
1. Most websites already have cookies set
2. Open Storage Explorer to see them under "Cookies"
3. Or set one manually in console:
   ```javascript
   document.cookie = "test_cookie=value123; path=/";
   ```

### Testing Search
1. Type in the search box to filter entries
2. Search works on:
   - Keys: `theme`, `user_id`, etc.
   - Values: `dark`, `12345`, etc.
   - Storage type: `Local`, `Session`, `Cookie`
3. Case-insensitive matching
4. Press Escape to clear search

### Testing Keyboard Shortcuts
- **Ctrl+K** (Cmd+K on Mac): Focus search input
- **Escape**: Clear search and unfocus

### Testing on Restricted Pages
1. Click extension icon on `chrome://extensions`
2. You should see an error message about restricted pages
3. Works the same for other restricted URLs

## Technical Implementation

### Storage Collection

**localStorage and sessionStorage:**
- Collected via `chrome.scripting.executeScript()` which injects a script into the page context
- Iterates through all keys and retrieves values
- Safe error handling for pages that restrict storage access

**Cookies:**
- Collected via `chrome.cookies.getAll()` with the tab's URL
- Includes cookie metadata: domain, path, expiration, secure/httpOnly flags

### Size Calculation

- Uses `new Blob([string]).size` to get accurate UTF-8 byte count
- Formatted as: B (bytes), KB (kilobytes), MB (megabytes)
- Shows total size of all entries in footer

### Search Implementation

- Real-time filtering with 100ms debounce to prevent jank
- Searches across: keys, values, and storage type
- Case-insensitive matching
- Efficient array filtering without DOM reconstruction

### UI Architecture

- **Single Page Rendering**: All content renders to `#mainContent` once
- **Component-based**: Separate functions for sections, items, and states
- **CSS Variables**: Centralized design tokens for easy theming
- **Flexbox Layout**: Responsive design without media query overload
- **Semantic HTML**: Proper `<h2>`, `<article>`, `role` attributes for accessibility

### Performance Optimizations

- Lazy rendering: Only renders filtered results
- Debounced search to prevent excessive re-renders
- CSS animations use `transform` and `opacity` for GPU acceleration
- Minimal DOM manipulation
- No external dependencies or build tools

## Browser Compatibility

- **Chrome/Chromium**: 88+ (Manifest V3 support required)
- **Edge**: 88+ (Chromium-based)
- **Brave**: Full support
- **Other Chromium-based browsers**: Full support

### Known Limitations

- **Restricted Pages**: Cannot inspect storage on browser system pages (chrome://, about:, etc.)
- **Session Persistence**: Session storage data is only available when the tab is open
- **Cookie Restrictions**: Cannot access cookies from third-party domains directly (browser security)
- **Cross-origin**: Cannot access storage across different origins in the same tab
- **Production Sites**: Some sites may restrict or clear storage in development mode

## Design Inspirations

The UI is inspired by:
- Chrome DevTools (clean, minimal interface)
- Arc Browser (rounded corners, soft shadows)
- Vercel (typography, spacing)
- Linear (focus on readability)
- GitHub (semantic color usage)

### Design Principles

- **Dark-first**: Easy on the eyes
- **Minimal**: Only essential information
- **Accessible**: Full keyboard support, high contrast
- **Performant**: Smooth animations and transitions
- **Consistent**: Unified design language across components

## License

MIT License - See LICENSE file for details

## Troubleshooting

### Extension not appearing in toolbar
1. Make sure it's installed: `chrome://extensions/`
2. If not pinned: Click puzzle icon and pin the extension
3. Try reloading the extension

### No storage data appearing
1. Make sure you're on a website (not a restricted page)
2. Check DevTools console for errors
3. Some websites intentionally restrict storage access
4. Try the test steps above

### Search not working
1. Clear the search box and retype
2. Make sure keyboard focus is in the search input
3. Try refreshing the extension

### Permission denied error
1. This is a browser security feature
2. Some pages don't allow storage access
3. Try on a different website

## Contributing

This is a complete, production-ready implementation. No further development needed for HackWeek 2026 submission.

## Credits

Built for HackWeek 2026 as a premium browser extension for inspecting client-side storage.

---

**Version**: 1.0.0  
**Last Updated**: 2026  
**Status**: Production Ready
