# Troubleshooting Blank Page Issue for User and Store Owner

## Issue Description
When logging in as a normal user or store owner, the page appears blank but works fine for admin.

## Root Causes
This is usually caused by:
1. **Browser cache** holding old JavaScript modules
2. **Vite development server** not properly reloading
3. **Module import errors** that aren't visible
4. **CORS issues** preventing API calls

## Solution Steps

### Step 1: Clear Browser Cache and Reload

**Option A: Hard Refresh**
- **Windows/Linux**: Press `Ctrl + Shift + R` or `Ctrl + F5`
- **Mac**: Press `Cmd + Shift + R`

**Option B: Clear Cache Completely**
1. Open Browser DevTools (F12)
2. Right-click the refresh button
3. Select "Empty Cache and Hard Reload"

### Step 2: Restart Frontend Development Server

1. **Stop the frontend server**:
   - Go to the terminal running `npm run dev`
   - Press `Ctrl + C`

2. **Clear Vite cache and node modules**:
   ```bash
   cd frontend
   rm -rf node_modules/.vite
   rm -rf dist
   ```

   **On Windows:**
   ```powershell
   cd frontend
   rmdir /s /q node_modules\.vite
   rmdir /s /q dist
   ```

3. **Restart the frontend**:
   ```bash
   npm run dev
   ```

4. **Open a fresh browser window** (not just a new tab)
   - Use Incognito/Private mode if possible
   - Navigate to `http://localhost:5173`

### Step 3: Check Backend is Running

1. Open backend terminal
2. Make sure you see: `Server is running on http://localhost:5000`
3. Test backend directly in browser: `http://localhost:5000/api/health`
4. Should return: `{"status":"OK","message":"Store Rating API is running"}`

### Step 4: Test API Endpoints

**Test User Stores Endpoint:**
```bash
# Login first to get token
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"user1@example.com\",\"password\":\"User1@Pass!\"}"

# Copy the token from response, then:
curl http://localhost:5000/api/user/stores \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**On Windows PowerShell:**
```powershell
# Login
$response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" -Method Post -Body '{"email":"user1@example.com","password":"User1@Pass!"}' -ContentType "application/json"
$token = $response.token

# Test stores endpoint
Invoke-RestMethod -Uri "http://localhost:5000/api/user/stores" -Headers @{ Authorization = "Bearer $token" }
```

### Step 5: Check Browser Console for Errors

1. Open browser DevTools (F12)
2. Go to Console tab
3. Login as user or store owner
4. Look for error messages

**Common Errors and Solutions:**

**Error**: `Failed to fetch` or `Network Error`
- **Solution**: Backend not running. Start backend server.

**Error**: `401 Unauthorized`
- **Solution**: Token issue. Clear localStorage and login again.

**Error**: `CORS policy` error
- **Solution**: Make sure backend CORS is set to `http://localhost:5173`

**Error**: `Cannot read property 'map' of undefined`
- **Solution**: API returning unexpected data format. Check backend logs.

### Step 6: Verify localhost Port

Make sure you're accessing the correct URLs:
- **Frontend**: `http://localhost:5173` (NOT 5174 or other ports)
- **Backend**: `http://localhost:5000`

If Vite started on a different port (like 5174), either:
- Use that port, OR
- Stop other processes and restart Vite

### Step 7: Check for Multiple Browser Tabs

Close all other tabs showing the application and open a fresh one.

### Step 8: Try a Different Browser

If the issue persists:
1. Try Chrome (if you're using Firefox)
2. Try Firefox (if you're using Chrome)
3. Try Edge or Safari

### Step 9: Nuclear Option - Full Reinstall

If nothing works:

```bash
# Stop both servers (Ctrl+C)

# Backend
cd backend
rm -rf node_modules
rm package-lock.json
npm install
npm run dev

# Frontend (in new terminal)
cd frontend
rm -rf node_modules
rm -rf .vite
rm package-lock.json
npm install
npm run dev
```

**On Windows:**
```powershell
# Backend
cd backend
rmdir /s /q node_modules
del package-lock.json
npm install
npm run dev

# Frontend
cd frontend
rmdir /s /q node_modules
rmdir /s /q .vite
del package-lock.json
npm install
npm run dev
```

## Quick Fix (Most Common Solution)

**90% of blank page issues are solved by:**

1. **Stop frontend** (Ctrl+C)
2. **Clear Vite cache**:
   ```bash
   cd frontend
   rm -rf node_modules/.vite
   ```
   Windows:
   ```powershell
   rmdir /s /q node_modules\.vite
   ```
3. **Restart frontend**:
   ```bash
   npm run dev
   ```
4. **Hard refresh browser**: `Ctrl + Shift + R`

## Verify It's Working

After applying fixes:

1. **Login as User** (user1@example.com / User1@Pass!)
   - Should see "Browse Stores" page
   - Should see 2 stores listed
   - Each store should show star ratings

2. **Login as Store Owner** (owner1@example.com / Owner1@Pass!)
   - Should see "Store Owner Dashboard"
   - Should see your store name and address
   - Should see average rating
   - Should see list of customers who rated

## Still Not Working?

### Check Backend Logs

Look at the backend terminal for error messages when you try to access user/store owner pages.

### Check Frontend Build

Make sure frontend compiled successfully:
- Look for `✓ built in` message
- No red error messages
- Vite shows local URL

### Test Direct API Call

Open browser console (F12) and run:

```javascript
fetch('http://localhost:5000/api/user/stores', {
  headers: {
    'Authorization': 'Bearer ' + localStorage.getItem('token')
  }
})
.then(r => r.json())
.then(console.log)
```

This will show if the API is working properly.

## Prevention

To avoid this issue in the future:
1. Always use hard refresh after code changes
2. Keep browser DevTools open to see errors immediately
3. Check backend logs when frontend shows blank pages
4. Use Incognito mode for testing to avoid cache issues

## Additional Help

If you're still experiencing issues:
1. Check INSTALLATION.md for complete setup steps
2. See README.md for system requirements
3. Review backend logs for API errors
4. Check that MySQL is running and database exists
