# Quick Start Testing Guide

## Installation (2 minutes)

1. **Open Chrome Extensions**
   ```
   chrome://extensions/
   ```

2. **Enable Developer Mode**
   - Toggle "Developer mode" in top-right corner

3. **Load Extension**
   - Click "Load unpacked"
   - Select the `extension` folder from this directory
   - Extension loads instantly

4. **Pin to Toolbar** (Optional)
   - Click puzzle icon in toolbar
   - Pin "Browser Storage Explorer"

## Test Scenarios (5-10 minutes)

### Test 1: Local Storage (2 minutes)

1. Open https://github.com (or any website)
2. Right-click → Inspect (or press F12)
3. Go to Console tab
4. Paste this:
   ```javascript
   localStorage.setItem('user_name', 'John Doe');
   localStorage.setItem('theme', 'dark');
   localStorage.setItem('api_key', 'sk-123456abcdef');
   ```
5. Click the Storage Explorer icon
6. **Expected**: See 3 items under "Local Storage"
7. **Verify**: Each shows key, value, size in bytes

### Test 2: Session Storage (2 minutes)

1. In same Console, paste:
   ```javascript
   sessionStorage.setItem('session_id', 'sess_abc123');
   sessionStorage.setItem('temp_data', 'temporary value here');
   ```
2. Refresh the extension or click icon again
3. **Expected**: See items under "Session Storage"
4. **Note**: Session Storage is only visible when tab is open

### Test 3: Cookies (1 minute)

1. Most websites have cookies already
2. Click extension icon
3. **Expected**: "Cookies" section appears with domain cookies
4. **See**: Cookie name, value, expiration, secure flag, etc.

### Test 4: Search Feature (2 minutes)

1. With data from above tests showing
2. Click in the search box (or press Ctrl+K)
3. Type: `user`
   - **Expected**: Only items with "user" in key/value show
4. Type: `dark`
   - **Expected**: Shows items containing "dark"
5. Type: `Local`
   - **Expected**: Shows only Local Storage items
6. Clear search (press Escape)
   - **Expected**: All items show again

### Test 5: Size Display (1 minute)

1. Look at any storage item
2. **Verify Right Side**: Shows size (e.g., "45 B", "1.2 KB")
3. **Verify Footer**: Shows total count and size
4. **Expected**: Sizes are calculated correctly in bytes

### Test 6: Keyboard Navigation (2 minutes)

1. Press **Ctrl+K** (or Cmd+K on Mac)
   - **Expected**: Search input gets focus (see cursor)
2. Press **Escape**
   - **Expected**: Search clears and input unfocuses
3. Press **Tab**
   - **Expected**: Can navigate through items

### Test 7: Restricted Pages (1 minute)

1. Click extension icon on `chrome://extensions`
2. **Expected**: Error message appears
3. **Message**: "This page does not support storage inspection..."
4. Try on other chrome:// pages
5. **Expected**: Graceful error handling

### Test 8: Responsive Design (1 minute)

1. Open DevTools (F12)
2. Toggle Device Toolbar (Ctrl+Shift+M)
3. Try mobile sizes (375px, 480px)
4. **Expected**: Extension UI stays clean and readable
5. **Expected**: All content accessible without horizontal scroll

### Test 9: Empty State (1 minute)

1. Open a new private/incognito tab
2. Visit a minimal website (e.g., about:blank or very simple site)
3. Click extension icon
4. **Expected**: See "📭 No Storage Found" message
5. **Expected**: Clean, helpful empty state

### Test 10: Dark Theme (1 minute)

1. Look at the overall design
2. **Verify**: Dark background (#0f0f0f)
3. **Verify**: Light text for readability
4. **Verify**: Subtle colors - not bright/harsh
5. **Verify**: Professional appearance

## Visual Verification Checklist

- [ ] Extension loads without console errors
- [ ] Header shows correct domain name
- [ ] Storage items grouped by type (Local, Session, Cookies)
- [ ] Each item shows Key, Type badge, and Size
- [ ] Search works in real-time (no lag)
- [ ] Empty states show helpful messages
- [ ] Error handling is graceful
- [ ] UI is responsive on different window sizes
- [ ] Keyboard shortcuts work
- [ ] Colors are muted and professional
- [ ] Animations are subtle (no flashing)
- [ ] All text is readable with good contrast

## Expected Output Example

```
Storage Explorer
github.com

Search: [________] 🔍

💾 Local Storage (3 items)
  
  user_name
  Local
  14 B
  ┌─────────────────────┐
  │ John Doe            │
  └─────────────────────┘

  theme
  Local
  5 B
  ┌─────────────────────┐
  │ dark                │
  └─────────────────────┘

🔒 Session Storage (1 item)

  session_id
  Session
  12 B
  ┌─────────────────────┐
  │ sess_abc123         │
  └─────────────────────┘

🍪 Cookies (8 items)

  _octo
  Cookie
  52 B
  ┌─────────────────────┐
  │ GH1.1.123456789...  │
  └─────────────────────┘

---

12 entries • 342 B total • 3 local • 1 session • 8 cookies
```

## Troubleshooting

**"Extension icon not visible"**
- Refresh page
- Pin extension in toolbar (puzzle icon)

**"No storage data appearing"**
- Make sure you set data first (see Test 1-3)
- Try a different website
- Check DevTools console for errors

**"Search not working"**
- Click in search box to focus
- Try typing plain text first
- Check for typos

**"Error message on chrome:// pages"**
- This is expected and correct!
- Browser security feature
- Try on regular websites

**"Size showing 0 B"**
- Empty values have minimal size
- This is correct behavior

## Performance Notes

- **Search Response**: < 100ms (debounced)
- **Data Loading**: < 500ms for most pages
- **UI Rendering**: Instant
- **Memory Usage**: Minimal (no frameworks)

## Success Criteria

All tests pass if:
1. ✅ Storage data loads correctly
2. ✅ Search filters in real-time
3. ✅ UI is responsive and clean
4. ✅ No console errors
5. ✅ Error handling is graceful
6. ✅ Keyboard navigation works
7. ✅ Mobile layout works
8. ✅ All text is readable

---

**Estimated Time**: 10-15 minutes for full testing
**Difficulty**: Easy - just click and type
**Browser**: Chrome, Edge, or Chromium-based

Enjoy exploring your browser storage! 🚀
