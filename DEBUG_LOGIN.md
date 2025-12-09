# 🔍 Debug Login Issue

## Quick Fix Steps:

### Step 1: Check Browser Console
1. Press **F12** (or right-click → Inspect)
2. Go to **Console** tab
3. Try to login
4. Look for RED error messages
5. Tell me what error you see

### Step 2: Verify Supabase Setup

#### A. Check if user exists:
1. Go to https://supabase.com
2. Open your project
3. Go to **Authentication** → **Users**
4. Verify user `admin@mfcs.com` exists
5. If not, create it:
   - Click "Add user"
   - Email: `admin@mfcs.com`
   - Password: (choose one)
   - Click "Create user"

#### B. Confirm user email:
1. In Supabase → Authentication → Users
2. Click on the user
3. Check if **"Email Confirmed"** is ✅ YES
4. If NO, click the user → Click "Confirm email"

### Step 3: Test with Console

1. Open http://localhost:8000/admin.html
2. Press **F12** → **Console** tab
3. Paste this code and press Enter:
```javascript
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const supabase = createClient('https://rfncrzrlmgfepqvmjhbm.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJmbmNyenJsbWdmZXBxdm1qaGJtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUyNTUzNDYsImV4cCI6MjA4MDgzMTM0Nn0.Uh6R5vrlKeiNbyKQSl_GArQ3iVSDJbGO3N6fPX8ficA');
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'admin@mfcs.com',
  password: 'YOUR_PASSWORD_HERE'
});
console.log('Result:', data, error);
```
4. Replace `YOUR_PASSWORD_HERE` with your actual password
5. Check the result

## Common Issues:

### Issue 1: "Invalid login credentials"
**Fix:** 
- User doesn't exist OR wrong password
- Go to Supabase → Authentication → Users
- Verify user exists
- Try resetting password

### Issue 2: "Email not confirmed"
**Fix:**
- Go to Supabase → Authentication → Users
- Click on user
- Click "Confirm email"

### Issue 3: No error, nothing happens
**Fix:**
- Check browser console (F12)
- Look for JavaScript errors
- Verify you're on http://localhost:8000 (not file://)

### Issue 4: CORS error
**Fix:**
- Make sure you're using http://localhost:8000
- Not file:///

## Quick Test:

Run this in browser console on admin.html page:
```javascript
console.log('Testing Supabase connection...');
```

If you see the message, JavaScript is working.

## What to check:

1. ✅ Supabase config has correct URL and key
2. ✅ User exists in Supabase Authentication
3. ✅ User email is confirmed
4. ✅ Running on http://localhost:8000 (not file://)
5. ✅ No errors in browser console

## Tell me:

1. What error do you see in console (F12)?
2. Does user exist in Supabase → Authentication?
3. Is email confirmed?
