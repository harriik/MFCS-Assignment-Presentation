# Troubleshooting Guide 🔧

## 🚨 Common Issues and Solutions

### 1. Firebase Not Defined Error

**Error Message**: `Uncaught ReferenceError: firebase is not defined`

**Causes**:
- Running from `file://` instead of a server
- Firebase config not loaded
- Internet connection issues

**Solutions**:
```bash
# Option 1: Python
python -m http.server 8000

# Option 2: Node.js
npx http-server

# Option 3: VS Code Live Server
Install "Live Server" extension and click "Go Live"
```

**Then access**: `http://localhost:8000/index.html`

---

### 2. Admin Cannot Login

**Error Message**: `Invalid credentials` or `User not found`

**Causes**:
- User not created in Firebase
- Wrong email/password
- Authentication not enabled

**Solutions**:

1. **Check Firebase Console**:
   - Go to Authentication > Users
   - Verify user exists
   - Check email is correct

2. **Create User**:
   ```
   Firebase Console → Authentication → Users → Add User
   Email: admin@mfcs.com
   Password: [your-password]
   ```

3. **Enable Authentication**:
   ```
   Firebase Console → Authentication → Sign-in method
   Enable "Email/Password"
   ```

4. **Check Browser Console**:
   - Press F12
   - Look for error messages
   - Check network tab

---

### 3. Files Not Uploading

**Error Message**: `Upload failed` or `Permission denied`

**Causes**:
- Storage not enabled
- Wrong storage rules
- File too large
- Not authenticated

**Solutions**:

1. **Enable Storage**:
   ```
   Firebase Console → Storage → Get Started
   ```

2. **Check Storage Rules**:
   ```javascript
   rules_version = '2';
   service firebase.storage {
     match /b/{bucket}/o {
       match /resources/{allPaths=**} {
         allow read: if true;
         allow write: if request.auth != null;
       }
     }
   }
   ```

3. **Check File Size**:
   - Keep files under 10MB
   - Compress large files
   - Split into smaller parts

4. **Verify Login**:
   - Logout and login again
   - Check session is active
   - Clear browser cache

---

### 4. Files Not Showing for Students

**Error Message**: No error, files just don't appear

**Causes**:
- Firestore not enabled
- Wrong Firestore rules
- Network issues
- Cache issues

**Solutions**:

1. **Enable Firestore**:
   ```
   Firebase Console → Firestore Database → Create Database
   ```

2. **Check Firestore Rules**:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /resources/{document=**} {
         allow read: if true;
         allow write: if request.auth != null;
       }
     }
   }
   ```

3. **Verify Data**:
   - Go to Firestore Console
   - Check `resources` collection
   - Verify documents exist

4. **Clear Cache**:
   - Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
   - Clear browser cache
   - Try incognito mode

---

### 5. Venn Diagram Not Computing

**Error Message**: No results or incorrect results

**Causes**:
- Invalid input format
- Sets not subsets of universe
- JavaScript errors

**Solutions**:

1. **Check Input Format**:
   ```
   Correct: 1, 2, 3, 4, 5
   Wrong: 1 2 3 4 5
   Wrong: [1, 2, 3, 4, 5]
   ```

2. **Verify Universe**:
   - Universe must contain all elements from A, B, C
   - Example:
     ```
     A: 1, 2, 3
     B: 3, 4, 5
     U: 1, 2, 3, 4, 5, 6  ✓
     U: 1, 2, 3           ✗ (missing 4, 5)
     ```

3. **Check Browser Console**:
   - Press F12
   - Look for JavaScript errors
   - Check error messages

---

### 6. Module Import Errors

**Error Message**: `Cannot use import statement outside a module`

**Causes**:
- Script tag missing `type="module"`
- Browser doesn't support modules
- CORS issues

**Solutions**:

1. **Check Script Tags**:
   ```html
   <!-- Correct -->
   <script type="module" src="script.js"></script>
   
   <!-- Wrong -->
   <script src="script.js"></script>
   ```

2. **Use Modern Browser**:
   - Chrome 61+
   - Firefox 60+
   - Safari 11+
   - Edge 16+

3. **Run on Server**:
   - Must use http:// or https://
   - Cannot use file://

---

### 7. Firebase Config Not Working

**Error Message**: `Firebase: Error (auth/invalid-api-key)`

**Causes**:
- Wrong API key
- Config not updated
- Typo in config

**Solutions**:

1. **Get Correct Config**:
   ```
   Firebase Console → Project Settings → General
   Scroll to "Your apps"
   Copy firebaseConfig object
   ```

2. **Update firebase-config.js**:
   ```javascript
   export const firebaseConfig = {
       apiKey: "YOUR_ACTUAL_API_KEY",  // Not "YOUR_API_KEY"
       authDomain: "your-project.firebaseapp.com",
       projectId: "your-project",
       storageBucket: "your-project.appspot.com",
       messagingSenderId: "123456789",
       appId: "1:123456789:web:abc123"
   };
   ```

3. **Check for Typos**:
   - No extra spaces
   - No missing quotes
   - Correct commas

---

### 8. CORS Errors

**Error Message**: `Access to fetch blocked by CORS policy`

**Causes**:
- Running from file://
- Wrong Firebase config
- Browser security

**Solutions**:

1. **Use Local Server**:
   ```bash
   python -m http.server 8000
   ```

2. **Check Firebase Config**:
   - Verify domain is authorized
   - Check Firebase Console → Authentication → Settings

3. **Add Domain**:
   ```
   Firebase Console → Authentication → Settings
   Authorized domains → Add domain
   ```

---

### 9. Slow Loading

**Symptoms**: Pages load slowly, files take time to appear

**Causes**:
- Large files
- Slow internet
- Too many requests
- No caching

**Solutions**:

1. **Optimize Files**:
   - Compress PDFs
   - Reduce image sizes
   - Use appropriate formats

2. **Enable Caching**:
   ```javascript
   // In firebase.json
   {
     "hosting": {
       "headers": [{
         "source": "**/*.@(js|css)",
         "headers": [{
           "key": "Cache-Control",
           "value": "max-age=31536000"
         }]
       }]
     }
   }
   ```

3. **Check Network**:
   - Use faster internet
   - Check Firebase status
   - Monitor usage

---

### 10. Mobile Issues

**Symptoms**: Site doesn't work well on mobile

**Causes**:
- Responsive design issues
- Touch events not working
- Small screen problems

**Solutions**:

1. **Test Responsive Design**:
   - Use Chrome DevTools
   - Test on actual devices
   - Check all breakpoints

2. **Fix Touch Events**:
   ```css
   /* Add to styles.css */
   button, a {
       -webkit-tap-highlight-color: transparent;
       touch-action: manipulation;
   }
   ```

3. **Adjust for Mobile**:
   ```css
   @media (max-width: 768px) {
       /* Mobile-specific styles */
   }
   ```

---

## 🔍 Debugging Steps

### Step 1: Check Browser Console
```
1. Press F12 (or Cmd+Option+I on Mac)
2. Go to Console tab
3. Look for red error messages
4. Read error carefully
5. Google the error if needed
```

### Step 2: Check Network Tab
```
1. Press F12
2. Go to Network tab
3. Reload page
4. Look for failed requests (red)
5. Check status codes
6. Verify Firebase calls
```

### Step 3: Check Firebase Console
```
1. Go to console.firebase.google.com
2. Select your project
3. Check Authentication → Users
4. Check Firestore → Data
5. Check Storage → Files
6. Check Usage tab
```

### Step 4: Verify Configuration
```
1. Check firebase-config.js
2. Verify all values are correct
3. No placeholder text
4. Proper quotes and commas
5. Export statement present
```

### Step 5: Test in Incognito
```
1. Open incognito/private window
2. Test functionality
3. If works, clear cache in normal browser
4. If doesn't work, issue is not cache-related
```

---

## 📋 Diagnostic Checklist

### Before Asking for Help

- [ ] Checked browser console for errors
- [ ] Verified Firebase config is correct
- [ ] Confirmed running on local server (not file://)
- [ ] Tested in different browser
- [ ] Cleared browser cache
- [ ] Checked Firebase Console for issues
- [ ] Verified internet connection
- [ ] Read error messages carefully
- [ ] Tried solutions in this guide
- [ ] Checked Firebase status page

### Information to Provide

When asking for help, include:
- [ ] Exact error message
- [ ] Browser and version
- [ ] Operating system
- [ ] Steps to reproduce
- [ ] Screenshots of error
- [ ] Console log output
- [ ] What you've already tried

---

## 🆘 Emergency Fixes

### Quick Reset
```bash
# Clear all browser data
1. Ctrl+Shift+Delete (Windows) or Cmd+Shift+Delete (Mac)
2. Select "All time"
3. Check all boxes
4. Clear data

# Restart browser
5. Close all browser windows
6. Reopen browser
7. Try again
```

### Firebase Reset
```bash
# Re-deploy Firestore rules
1. Go to Firestore → Rules
2. Copy rules from SETUP_GUIDE.md
3. Publish

# Re-deploy Storage rules
4. Go to Storage → Rules
5. Copy rules from SETUP_GUIDE.md
6. Publish

# Verify Authentication
7. Go to Authentication
8. Check Email/Password is enabled
9. Verify admin user exists
```

### Code Reset
```bash
# Re-download project
1. Download fresh copy
2. Update firebase-config.js
3. Test locally
4. Deploy if working
```

---

## 📞 Getting Help

### Resources
1. **Firebase Documentation**: https://firebase.google.com/docs
2. **Stack Overflow**: Search for your error
3. **Firebase Support**: https://firebase.google.com/support
4. **GitHub Issues**: Check project issues

### Community
1. **Firebase Discord**: Join Firebase community
2. **Reddit**: r/Firebase
3. **Stack Overflow**: Tag with `firebase`

### Professional Help
1. **Firebase Support**: For paid plans
2. **Hire Developer**: For complex issues
3. **Consult Documentation**: Most answers are there

---

## ✅ Prevention Tips

### Regular Maintenance
- [ ] Keep Firebase SDK updated
- [ ] Monitor usage regularly
- [ ] Backup important data
- [ ] Test after changes
- [ ] Document custom changes

### Best Practices
- [ ] Use version control (Git)
- [ ] Test before deploying
- [ ] Keep backups
- [ ] Monitor errors
- [ ] Update documentation

### Security
- [ ] Change default passwords
- [ ] Enable 2FA on Firebase
- [ ] Review security rules
- [ ] Monitor authentication logs
- [ ] Keep credentials private

---

## 🎯 Success Indicators

Your setup is working correctly when:
- ✅ No console errors
- ✅ Admin can login
- ✅ Files upload successfully
- ✅ Students see uploaded files
- ✅ Venn diagrams compute correctly
- ✅ MCQs work properly
- ✅ Mobile responsive
- ✅ Fast loading times

---

**Still Having Issues?**

1. Re-read SETUP_GUIDE.md carefully
2. Check each step was completed
3. Verify Firebase configuration
4. Test in different browser
5. Ask for help with detailed information

**Remember**: Most issues are configuration-related! 🔧

---

**Last Updated**: January 2025
**Version**: 1.0.0
