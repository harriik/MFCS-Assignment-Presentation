# MFCS Learning Portal - Complete Setup Guide

## 🚀 Features
- ✅ Admin login and file upload system
- ✅ Firebase cloud storage (accessible anywhere)
- ✅ 2-variable and 3-variable Venn diagram visualizer
- ✅ MCQ practice with instant feedback
- ✅ Dynamic resource management
- ✅ Fully responsive design

## 📋 Prerequisites
- A modern web browser (Chrome, Firefox, Edge)
- A Google account (for Firebase)
- Basic understanding of HTML/CSS/JavaScript

## 🔧 Setup Instructions

### Step 1: Firebase Setup

1. **Create Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Add project"
   - Enter project name: "mfcs-learning-portal"
   - Disable Google Analytics (optional)
   - Click "Create project"

2. **Enable Authentication**
   - In Firebase Console, go to "Authentication"
   - Click "Get started"
   - Click "Email/Password" under Sign-in method
   - Enable "Email/Password"
   - Click "Save"

3. **Create Admin User**
   - Go to "Authentication" > "Users" tab
   - Click "Add user"
   - Enter email: `admin@mfcs.com` (or your preferred email)
   - Enter password: (choose a strong password)
   - Click "Add user"

4. **Enable Firestore Database**
   - Go to "Firestore Database"
   - Click "Create database"
   - Select "Start in production mode"
   - Choose location (closest to you)
   - Click "Enable"

5. **Configure Firestore Rules**
   - Go to "Firestore Database" > "Rules" tab
   - Replace with:
   ```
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
   - Click "Publish"

6. **Enable Storage**
   - Go to "Storage"
   - Click "Get started"
   - Select "Start in production mode"
   - Click "Next" and "Done"

7. **Configure Storage Rules**
   - Go to "Storage" > "Rules" tab
   - Replace with:
   ```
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
   - Click "Publish"

8. **Get Firebase Configuration**
   - Go to Project Settings (gear icon)
   - Scroll down to "Your apps"
   - Click the web icon (</>)
   - Register app with nickname: "MFCS Portal"
   - Copy the firebaseConfig object

9. **Update firebase-config.js**
   - Open `firebase-config.js`
   - Replace the placeholder values with your Firebase config:
   ```javascript
   export const firebaseConfig = {
       apiKey: "YOUR_ACTUAL_API_KEY",
       authDomain: "your-project-id.firebaseapp.com",
       projectId: "your-project-id",
       storageBucket: "your-project-id.appspot.com",
       messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
       appId: "YOUR_APP_ID"
   };
   ```

### Step 2: Local Testing

1. **Install a Local Server**
   - Option 1: VS Code Live Server extension
   - Option 2: Python: `python -m http.server 8000`
   - Option 3: Node.js: `npx http-server`

2. **Run the Application**
   - Open `index.html` using the local server
   - Navigate to `admin.html` for admin panel

3. **Test Admin Login**
   - Go to `http://localhost:8000/admin.html`
   - Login with the admin credentials you created
   - Upload a test file

4. **Test Student View**
   - Go to `http://localhost:8000/index.html`
   - Navigate to Resources section
   - Verify uploaded files appear

### Step 3: Hosting (Free Options)

#### Option A: Firebase Hosting (Recommended)

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase Hosting**
   ```bash
   firebase init hosting
   ```
   - Select your project
   - Set public directory: `.` (current directory)
   - Configure as single-page app: No
   - Don't overwrite existing files

4. **Deploy**
   ```bash
   firebase deploy --only hosting
   ```

5. **Access Your Site**
   - Your site will be live at: `https://your-project-id.web.app`

#### Option B: Netlify

1. Go to [Netlify](https://www.netlify.com/)
2. Sign up/Login
3. Drag and drop your project folder
4. Site will be live instantly

#### Option C: Vercel

1. Go to [Vercel](https://vercel.com/)
2. Sign up/Login
3. Import your project from GitHub or upload directly
4. Deploy

#### Option D: GitHub Pages

1. Create a GitHub repository
2. Push your code
3. Go to Settings > Pages
4. Select branch and folder
5. Save and access at `https://username.github.io/repo-name`

## 📱 Usage Guide

### For Admin (Teacher)

1. **Login**
   - Navigate to `admin.html`
   - Enter admin credentials
   - Click "Login"

2. **Upload Resources**
   - Select topic (Set Theory, Relations, Functions)
   - Enter file title
   - Select file type (PDF, PPT, DOC)
   - Choose file from computer
   - Click "Upload"

3. **Manage Files**
   - View all uploaded files below the form
   - Click "Delete" to remove files

4. **Logout**
   - Click "Logout" button when done

### For Students

1. **Home Page**
   - View course overview
   - See available topics

2. **MCQ Practice**
   - Click "MCQ Practice" in navigation
   - Select a topic from dropdown
   - Answer questions
   - Get instant feedback

3. **Resources**
   - Click "Resources" in navigation
   - Select a topic from dropdown
   - View/download uploaded files

4. **Venn Diagram Visualizer**
   - Click "Visualizer" in navigation
   - Choose 2 or 3 sets
   - Enter comma-separated values
   - Click "Compute" to see results
   - View set operations and intersections

## 🎨 Customization

### Change Colors
Edit `styles.css`:
```css
/* Primary gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Change to your preferred colors */
background: linear-gradient(135deg, #YOUR_COLOR1 0%, #YOUR_COLOR2 100%);
```

### Add More Topics
Edit `script.js`:
```javascript
// Add to mcqData object
yourTopic: [
    {
        question: "Your question?",
        options: ["A", "B", "C", "D"],
        correct: 0
    }
]
```

### Modify Admin Email
In Firebase Console:
- Go to Authentication > Users
- Add/modify user emails

## 🔒 Security Notes

1. **Never commit firebase-config.js with real credentials to public repos**
2. **Use environment variables for production**
3. **Regularly update Firebase rules**
4. **Use strong admin passwords**
5. **Enable 2FA on Firebase account**

## 🐛 Troubleshooting

### Issue: "Firebase not defined"
- Ensure you're running on a local server (not file://)
- Check firebase-config.js has correct values

### Issue: "Permission denied"
- Check Firestore and Storage rules
- Verify admin is logged in

### Issue: "Files not appearing"
- Check browser console for errors
- Verify Firebase configuration
- Check internet connection

### Issue: "Cannot upload files"
- Verify Storage is enabled
- Check Storage rules
- Ensure file size is under 10MB

## 📞 Support

For issues or questions:
1. Check Firebase Console for errors
2. Review browser console logs
3. Verify all setup steps completed
4. Check Firebase documentation

## 🎓 Project Structure

```
project/
├── index.html              # Main student portal
├── admin.html              # Admin upload portal
├── script.js               # Main JavaScript
├── admin.js                # Admin JavaScript
├── styles.css              # Main styles
├── admin-styles.css        # Admin styles
├── firebase-config.js      # Firebase configuration
├── res/                    # Local resources folder
└── SETUP_GUIDE.md         # This file
```

## ✅ Checklist

- [ ] Firebase project created
- [ ] Authentication enabled
- [ ] Admin user created
- [ ] Firestore enabled and rules set
- [ ] Storage enabled and rules set
- [ ] firebase-config.js updated
- [ ] Local testing successful
- [ ] Admin can upload files
- [ ] Students can view files
- [ ] Venn diagrams working (2 & 3 sets)
- [ ] Site deployed and accessible

## 🎉 You're Done!

Your MFCS Learning Portal is now ready to use. Share the URL with your students and start uploading resources!
