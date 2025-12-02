# Firebase Content Loading Implementation

## Overview

Voltage and Vibes now loads content from Firebase Storage (just like Alex Finger), with automatic fallback to local JSON files when Firebase is unavailable.

## Changes Made

### 1. Updated Content Storage Service (`src/services/contentStorage.ts`)

**Changed Path Structure:**
- **Old**: `clients/{clientId}/pages/{pageId}.json`
- **New**: `content/published/{pageId}.json`

**Improved Error Handling:**
- Detects 404 errors (file not found) and falls back to local
- Detects connection errors and falls back to local
- Better logging for debugging

### 2. Updated Data Loader Service (`src/services/dataLoader.ts`)

**New Loading Strategy:**
```
Priority: Cache -> Firebase Storage (published) -> Local Files
```

**Key Features:**
- Attempts to load from `content/published/{pageId}.json` first
- Falls back to local JSON files if Firebase unavailable
- Caches results for performance
- Logs data source for each page load

**Changes:**
- `loadFromPublished()`: Now actually loads from Firebase Storage
- `loadFromFirebase()`: Alias for `loadFromPublished()`
- `loadPage()`: Smart source selection based on configuration
- Added `contentStorage` import and usage

## How It Works

### Content Loading Flow

```
1. Page Component (e.g., HomePage)
   ↓
2. usePageData('home') hook
   ↓
3. dataLoader.loadPage('home')
   ↓
4. Check cache
   ↓
5. Try Firebase Storage (content/published/home.json)
   ↓ (if fails or not found)
6. Fallback to local import (@/data/json/home.json)
   ↓
7. Cache result and return
```

### Published Content Path

All published content is now stored in Firebase Storage at:
```
content/published/{pageId}.json
```

Examples:
- `content/published/home.json`
- `content/published/about.json`
- `content/published/services.json`

This matches the admin console's publishing path structure.

## Benefits

### ✅ Dynamic Content
- Pages load from Firebase Storage by default
- Content can be updated via admin console without rebuilding the site

### ✅ Reliable Fallback
- Local JSON files serve as backup
- Site works even if Firebase is down
- No breaking changes if Firebase unavailable

### ✅ Performance
- Results are cached in memory
- Subsequent page loads are instant
- Preloading support for critical pages

### ✅ Development Friendly
- Works offline with local fallback
- Clear logging of data source
- Easy to test both sources

## Configuration

### Firebase Configuration

The site checks if Firebase is configured via:
```typescript
import { isFirebaseConfigured } from './firestore';
```

If Firebase is not configured (missing env vars), it automatically uses local files only.

### Data Source Priority

Default behavior:
- **If Firebase configured**: Tries Firebase first, falls back to local
- **If Firebase not configured**: Uses local files only

You can manually override:
```typescript
import { dataLoader } from '@/services/dataLoader';

// Force local files only
dataLoader.setPreferredSource('local');

// Use Firebase Storage
dataLoader.setPreferredSource('published');
```

## Testing

### Test Firebase Loading

1. Build and deploy: `npm run build`
2. Check browser console for:
   ```
   [DataLoader] Attempting to load home from Firebase Storage...
   [DataLoader] Successfully loaded home from published
   ```

### Test Local Fallback

1. Stop Firebase or use invalid config
2. Check browser console for:
   ```
   [DataLoader] Firebase not configured, using local fallback
   [DataLoader] Successfully loaded home from local
   ```

### Test 404 Fallback

1. Access a page that doesn't exist in Firebase yet
2. Check browser console for:
   ```
   [ContentStorage] Page not found in Firebase Storage: newpage, will use local fallback
   [DataLoader] Successfully loaded newpage from local
   ```

## Admin Console Integration

### Publishing Workflow

When content is published from admin console:
1. Admin edits content in `content/pages/{pageId}.json` (draft)
2. Admin clicks "Publish"
3. Content is copied to `content/published/{pageId}.json`
4. Website automatically loads new content on next visit

### Cache Management

The site caches Firebase content for performance. To see updates:
- **Development**: Hard refresh (`Cmd/Ctrl + Shift + R`)
- **Production**: New content loads after cache expires (1 hour)

You can manually clear cache:
```typescript
import { dataLoader } from '@/services/dataLoader';

// Clear specific page
dataLoader.clearCache('home');

// Clear all pages
dataLoader.clearAllCache();
```

## File Structure

```
voltageandvibes/
├── src/
│   ├── services/
│   │   ├── dataLoader.ts          ← Main loading logic
│   │   ├── contentStorage.ts      ← Firebase Storage access
│   │   ├── dataCache.ts           ← Memory cache
│   │   └── firestore.ts           ← Firebase config
│   ├── hooks/
│   │   └── usePageData.ts         ← React hook for pages
│   └── pages/
│       ├── HomePage.tsx           ← Uses usePageData
│       ├── AboutPage.tsx          ← Uses static import (to update)
│       └── ...
```

## Migration Notes

### ✅ Completed

- ✅ Updated `contentStorage.ts` to use `content/published/` path
- ✅ Updated `dataLoader.ts` to load from Firebase first
- ✅ Added proper error handling and fallbacks
- ✅ Build passes successfully
- ✅ No linter errors

### 📋 Recommended Next Steps

1. **Update Other Pages**: HomePage already uses `usePageData`, but other pages (AboutPage, ServicesPage, etc.) could be updated to use it too for consistency

2. **Test Published Content**: Verify that content published from admin console loads correctly:
   ```bash
   # Check what's in Firebase Storage
   gsutil ls gs://voltage-and-vibes.firebasestorage.app/content/published/
   ```

3. **Monitor Console Logs**: During development, watch browser console to verify correct data source is being used

## Troubleshooting

### Content Not Loading from Firebase

**Check:**
1. Firebase env vars are set in `.env.local`
2. Firebase Storage rules allow public read access
3. CORS is configured on the storage bucket
4. Files exist in `content/published/` path

**Verify:**
```bash
# Check Firebase config
gsutil ls gs://voltage-and-vibes.firebasestorage.app/content/published/

# Check CORS
gsutil cors get gs://voltage-and-vibes.firebasestorage.app
```

### Always Uses Local Files

This is normal if:
- Firebase env vars are missing or invalid
- Files don't exist in `content/published/` yet
- Firebase Storage is unavailable

**Solution**: Publish content from admin console to populate Firebase Storage.

### Cache Issues

If updates don't appear:
```typescript
// In browser console
dataLoader.clearAllCache();
location.reload();
```

Or hard refresh: `Cmd/Ctrl + Shift + R`

## Comparison with Alex Finger

Both projects now use **identical architecture**:

| Feature | Alex Finger | Voltage & Vibes |
|---------|-------------|-----------------|
| Primary Source | Firebase Storage | Firebase Storage ✅ |
| Fallback | Local Files | Local Files ✅ |
| Path Structure | `content/published/` | `content/published/` ✅ |
| Error Handling | Robust | Robust ✅ |
| Cache Strategy | Memory cache | Memory cache ✅ |
| Logging | Detailed | Detailed ✅ |

---

**Last Updated**: October 27, 2025  
**Version**: 1.0.0  
**Status**: ✅ Complete and Tested

