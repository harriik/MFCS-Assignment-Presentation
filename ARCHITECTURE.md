# MFCS Learning Portal - System Architecture

## 🏗️ System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    MFCS Learning Portal                      │
└─────────────────────────────────────────────────────────────┘
                            │
                ┌───────────┴───────────┐
                │                       │
        ┌───────▼────────┐      ┌──────▼──────┐
        │  Student View  │      │ Admin View  │
        │  (index.html)  │      │(admin.html) │
        └───────┬────────┘      └──────┬──────┘
                │                      │
                └──────────┬───────────┘
                           │
                    ┌──────▼──────┐
                    │   Firebase   │
                    │   Backend    │
                    └──────┬──────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
   ┌────▼────┐      ┌─────▼─────┐     ┌─────▼─────┐
   │  Auth   │      │ Firestore │     │  Storage  │
   │         │      │ Database  │     │   Files   │
   └─────────┘      └───────────┘     └───────────┘
```

## 📊 Component Architecture

### Frontend Layer

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend Components                   │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   Home Page  │  │  MCQ Module  │  │  Resources   │ │
│  │              │  │              │  │   Module     │ │
│  │  - Welcome   │  │  - Questions │  │  - File List │ │
│  │  - Topics    │  │  - Feedback  │  │  - Download  │ │
│  │  - Overview  │  │  - Scoring   │  │  - View      │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
│                                                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │  Visualizer  │  │ Admin Login  │  │ File Upload  │ │
│  │              │  │              │  │              │ │
│  │  - 2-Set     │  │  - Auth      │  │  - Select    │ │
│  │  - 3-Set     │  │  - Session   │  │  - Upload    │ │
│  │  - Compute   │  │  - Logout    │  │  - Delete    │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### Backend Layer (Firebase)

```
┌─────────────────────────────────────────────────────────┐
│                    Firebase Services                     │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │              Authentication Service               │  │
│  │  - Email/Password login                          │  │
│  │  - Session management                            │  │
│  │  - User verification                             │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │              Firestore Database                   │  │
│  │                                                   │  │
│  │  Collection: resources                           │  │
│  │  ├─ Document 1                                   │  │
│  │  │  ├─ topic: "setTheory"                       │  │
│  │  │  ├─ title: "File Title"                      │  │
│  │  │  ├─ fileType: "PDF"                          │  │
│  │  │  ├─ downloadURL: "https://..."               │  │
│  │  │  ├─ fileName: "file.pdf"                     │  │
│  │  │  ├─ storagePath: "resources/..."             │  │
│  │  │  └─ uploadedAt: "2025-01-01..."              │  │
│  │  └─ Document 2...                                │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │              Cloud Storage                        │  │
│  │                                                   │  │
│  │  Bucket: resources/                              │  │
│  │  ├─ setTheory/                                   │  │
│  │  │  ├─ 1234567890_file1.pdf                     │  │
│  │  │  └─ 1234567891_file2.ppt                     │  │
│  │  ├─ relations/                                   │  │
│  │  │  └─ 1234567892_file3.pdf                     │  │
│  │  └─ functions/                                   │  │
│  │     └─ 1234567893_file4.doc                     │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow Diagrams

### Student Resource Access Flow

```
┌─────────┐
│ Student │
└────┬────┘
     │ 1. Opens index.html
     ▼
┌─────────────┐
│  Web Page   │
└─────┬───────┘
      │ 2. Clicks Resources > Topic
      ▼
┌─────────────┐
│  script.js  │
└─────┬───────┘
      │ 3. Query Firestore
      ▼
┌─────────────┐
│  Firestore  │
└─────┬───────┘
      │ 4. Return file metadata
      ▼
┌─────────────┐
│  script.js  │
└─────┬───────┘
      │ 5. Display files
      ▼
┌─────────────┐
│  Web Page   │
└─────┬───────┘
      │ 6. Student clicks "View"
      ▼
┌─────────────┐
│   Storage   │
└─────┬───────┘
      │ 7. Download file
      ▼
┌─────────┐
│ Student │
└─────────┘
```

### Admin Upload Flow

```
┌─────────┐
│  Admin  │
└────┬────┘
     │ 1. Opens admin.html
     ▼
┌─────────────┐
│  Login Page │
└─────┬───────┘
      │ 2. Enter credentials
      ▼
┌─────────────┐
│    Auth     │
└─────┬───────┘
      │ 3. Verify & create session
      ▼
┌─────────────┐
│ Upload Form │
└─────┬───────┘
      │ 4. Fill form & select file
      ▼
┌─────────────┐
│  admin.js   │
└─────┬───────┘
      │ 5. Upload file to Storage
      ▼
┌─────────────┐
│   Storage   │
└─────┬───────┘
      │ 6. Return download URL
      ▼
┌─────────────┐
│  admin.js   │
└─────┬───────┘
      │ 7. Save metadata to Firestore
      ▼
┌─────────────┐
│  Firestore  │
└─────┬───────┘
      │ 8. Confirm success
      ▼
┌─────────┐
│  Admin  │
└─────────┘
```

### Venn Diagram Computation Flow

```
┌─────────┐
│ Student │
└────┬────┘
     │ 1. Enter sets A, B, (C)
     ▼
┌─────────────┐
│ Input Form  │
└─────┬───────┘
      │ 2. Click "Compute"
      ▼
┌─────────────┐
│  script.js  │
└─────┬───────┘
      │ 3. Parse input
      │ 4. Validate sets
      │ 5. Compute operations
      │    - Intersection
      │    - Union
      │    - Difference
      │    - Complement
      ▼
┌─────────────┐
│   Display   │
└─────┬───────┘
      │ 6. Update visual
      │ 7. Show results
      ▼
┌─────────┐
│ Student │
└─────────┘
```

## 🔐 Security Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Security Layers                       │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Layer 1: Frontend Validation                           │
│  ├─ Input sanitization                                  │
│  ├─ Form validation                                     │
│  └─ Client-side checks                                  │
│                                                          │
│  Layer 2: Firebase Authentication                       │
│  ├─ Email/Password verification                         │
│  ├─ Session management                                  │
│  └─ Token-based auth                                    │
│                                                          │
│  Layer 3: Firestore Rules                              │
│  ├─ Read: Public (anyone)                              │
│  ├─ Write: Authenticated only                          │
│  └─ Document-level security                            │
│                                                          │
│  Layer 4: Storage Rules                                │
│  ├─ Read: Public (anyone)                              │
│  ├─ Write: Authenticated only                          │
│  └─ Path-based security                                │
│                                                          │
│  Layer 5: HTTPS/SSL                                    │
│  ├─ Encrypted communication                            │
│  ├─ Secure data transfer                               │
│  └─ Certificate validation                             │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## 📱 Responsive Design Architecture

```
┌─────────────────────────────────────────────────────────┐
│                  Responsive Breakpoints                  │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Desktop (> 768px)                                      │
│  ├─ Full navigation menu                               │
│  ├─ Multi-column layouts                               │
│  ├─ Large Venn diagrams                                │
│  └─ Side-by-side content                               │
│                                                          │
│  Tablet (768px - 480px)                                │
│  ├─ Collapsible navigation                             │
│  ├─ Two-column layouts                                 │
│  ├─ Medium Venn diagrams                               │
│  └─ Stacked content                                    │
│                                                          │
│  Mobile (< 480px)                                      │
│  ├─ Hamburger menu                                     │
│  ├─ Single-column layouts                              │
│  ├─ Small Venn diagrams                                │
│  └─ Vertical stacking                                  │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## 🗂️ File Structure

```
project/
│
├── Frontend Files
│   ├── index.html          (Student portal)
│   ├── admin.html          (Admin portal)
│   ├── start.html          (Landing page)
│   ├── styles.css          (Main styles)
│   └── admin-styles.css    (Admin styles)
│
├── JavaScript Files
│   ├── script.js           (Main logic + Firebase)
│   └── admin.js            (Admin logic + Firebase)
│
├── Configuration
│   ├── firebase-config.js  (Firebase credentials)
│   ├── firebase.json       (Hosting config)
│   └── package.json        (Project metadata)
│
├── Documentation
│   ├── README.md           (Project overview)
│   ├── SETUP_GUIDE.md      (Setup instructions)
│   ├── PROJECT_SUMMARY.md  (Complete summary)
│   ├── ADMIN_QUICK_GUIDE.md (Admin reference)
│   └── ARCHITECTURE.md     (This file)
│
├── Resources
│   └── res/                (Local resource files)
│
└── Configuration
    └── .gitignore          (Git ignore rules)
```

## 🔄 State Management

```
┌─────────────────────────────────────────────────────────┐
│                    Application State                     │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Global State                                           │
│  ├─ currentSection: 'home' | 'mcq' | 'resources' | ... │
│  ├─ mcqData: { topic: [questions] }                    │
│  └─ resources: { topic: [files] }                      │
│                                                          │
│  Session State (Admin)                                  │
│  ├─ isAuthenticated: boolean                           │
│  ├─ currentUser: User object                           │
│  └─ uploadedFiles: Array                               │
│                                                          │
│  UI State                                               │
│  ├─ activeSection: string                              │
│  ├─ selectedTopic: string                              │
│  ├─ vennDiagramMode: 2 | 3                            │
│  └─ computedResults: Object                            │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## 🚀 Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│                  Deployment Options                      │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Option 1: Firebase Hosting                            │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Developer → Firebase CLI → Firebase Hosting     │  │
│  │  URL: https://project-id.web.app                 │  │
│  │  CDN: Global edge locations                      │  │
│  │  SSL: Automatic HTTPS                            │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  Option 2: Netlify                                     │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Developer → Git Push → Netlify Deploy           │  │
│  │  URL: https://site-name.netlify.app              │  │
│  │  CDN: Global CDN                                  │  │
│  │  SSL: Automatic HTTPS                            │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  Option 3: Vercel                                      │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Developer → Vercel CLI → Vercel Deploy          │  │
│  │  URL: https://site-name.vercel.app               │  │
│  │  CDN: Edge network                                │  │
│  │  SSL: Automatic HTTPS                            │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  Option 4: GitHub Pages                                │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Developer → Git Push → GitHub Pages             │  │
│  │  URL: https://username.github.io/repo            │  │
│  │  CDN: GitHub CDN                                  │  │
│  │  SSL: Automatic HTTPS                            │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## 📊 Performance Optimization

```
┌─────────────────────────────────────────────────────────┐
│              Performance Optimizations                   │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Frontend                                               │
│  ├─ Minified CSS/JS                                    │
│  ├─ Lazy loading images                                │
│  ├─ Cached resources                                   │
│  └─ Optimized animations                               │
│                                                          │
│  Backend (Firebase)                                    │
│  ├─ Indexed queries                                    │
│  ├─ Cached data                                        │
│  ├─ Optimized rules                                    │
│  └─ CDN delivery                                       │
│                                                          │
│  Network                                                │
│  ├─ HTTPS/2                                            │
│  ├─ Compression                                        │
│  ├─ CDN caching                                        │
│  └─ Parallel loading                                   │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## 🎯 Scalability

```
Current Capacity (Firebase Free Tier):
├─ Storage: 5 GB
├─ Downloads: 1 GB/day
├─ Firestore Reads: 50K/day
├─ Firestore Writes: 20K/day
└─ Authentication: Unlimited users

Scaling Strategy:
├─ Upgrade to Blaze plan (pay-as-you-go)
├─ Implement caching
├─ Optimize queries
├─ Use CDN for static files
└─ Monitor usage metrics
```

---

**Architecture Version**: 1.0.0
**Last Updated**: January 2025
**Status**: Production Ready ✅
