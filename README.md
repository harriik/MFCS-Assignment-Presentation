# MFCS Learning Portal 🎓

A comprehensive web-based learning platform for Mathematical Foundations of Computer Science (MFCS) with admin file management, interactive visualizers, and practice questions.

## ✨ Features

### For Students
- 📚 **Interactive Learning**: Browse resources by topic (Set Theory, Relations, Functions)
- 🎯 **MCQ Practice**: Test knowledge with instant feedback
- 📊 **Set Theory Visualizer**: 
  - Interactive Venn diagrams (2 or 3 sets)
  - Set identity verification with truth tables
  - Visual comparison of set expressions
  - Quick access to common set theory laws
- 🔢 **Mathematical Induction Tool**:
  - Step-by-step induction proof assistant
  - Base case verification
  - Inductive step validation
  - Numeric pattern testing
  - Quick examples for common formulas
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile

### For Admin (Teachers)
- 🔐 **Secure Login**: Firebase authentication
- ☁️ **Cloud Storage**: Upload files accessible anywhere
- 📤 **Easy Upload**: Drag-and-drop file upload interface
- 🗂️ **File Management**: View and delete uploaded resources
- 🌐 **Multi-topic Support**: Organize files by subject

## 🚀 Quick Start

1. **Clone/Download** this repository
2. **Follow** the [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed instructions
3. **Configure** Firebase (free tier is sufficient)
4. **Deploy** to any hosting platform

## 📸 Screenshots

### Student Portal
- Home page with topic cards
- MCQ practice with color-coded feedback
- Resource library with downloadable files
- Advanced Set Theory Visualizer with identity verification
- Mathematical Induction proof assistant

### Admin Portal
- Secure login page
- File upload interface
- Uploaded files management

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Firebase
  - Authentication (Email/Password)
  - Firestore Database
  - Cloud Storage
- **Hosting**: Firebase Hosting / Netlify / Vercel / GitHub Pages

## 📦 Project Structure

```
mfcs-learning-portal/
├── index.html              # Student portal
├── set_theory.html         # Set Theory Visualizer
├── induct.html             # Mathematical Induction Tool
├── admin.html              # Admin portal
├── supabase-script.js      # Main application logic
├── admin.js                # Admin functionality
├── styles.css              # Main styles
├── admin-styles.css        # Admin styles
├── supabase-config.js      # Supabase configuration
├── res/                    # Local resources
├── SETUP_GUIDE.md         # Detailed setup instructions
└── README.md              # This file
```

## 🔧 Configuration

### Firebase Setup (Required)
1. Create a Firebase project
2. Enable Authentication, Firestore, and Storage
3. Update `firebase-config.js` with your credentials

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for step-by-step instructions.

## 🎨 Customization

### Change Theme Colors
Edit `styles.css`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Add More MCQs
Edit `script.js` and add to the `mcqData` object:
```javascript
yourTopic: [
    {
        question: "Your question?",
        options: ["Option A", "Option B", "Option C", "Option D"],
        correct: 0  // Index of correct answer
    }
]
```

### Add More Topics
1. Update navigation in `index.html` and `admin.html`
2. Add topic data in `script.js`
3. Update topic selectors in forms

## 📖 Usage

### Admin Access
1. Navigate to `admin.html`
2. Login with admin credentials
3. Upload files by topic
4. Manage existing files

### Student Access
1. Navigate to `index.html`
2. Browse topics from navigation
3. Practice MCQs
4. Download resources
5. Use Set Theory Visualizer to:
   - Verify set identities
   - Compare set expressions
   - View truth tables
   - Explore set theory laws
6. Use Mathematical Induction Tool to:
   - Verify induction proofs
   - Test base cases
   - Check inductive steps
   - Explore common formulas

## 🔒 Security

- Firebase Authentication for admin access
- Firestore security rules for data protection
- Storage rules for file access control
- No sensitive data in client-side code

## 🌐 Deployment

### Firebase Hosting
```bash
firebase init hosting
firebase deploy
```

### Netlify
Drag and drop project folder to Netlify dashboard

### Vercel
```bash
vercel
```

### GitHub Pages
Push to GitHub and enable Pages in repository settings

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📧 Support

For setup help, refer to [SETUP_GUIDE.md](SETUP_GUIDE.md)

## 🎯 Roadmap

- [ ] Add more topics (Graph Theory, Logic, etc.)
- [ ] Implement progress tracking
- [ ] Add quiz timer and scoring
- [ ] Export quiz results
- [ ] Dark mode support
- [ ] Multi-language support

## 🙏 Acknowledgments

Built for MFCS education with modern web technologies.

---

**Made with ❤️ for MFCS Students**
