# MFCS Portal - Supabase Setup (No Payment Required!)

## ✨ Why Supabase?
- ✅ **100% FREE** - No credit card needed
- ✅ **Easy Setup** - 10 minutes
- ✅ **500MB Storage** - Free tier
- ✅ **Unlimited API requests**
- ✅ **Built-in Authentication**

## 🚀 Quick Setup (10 Minutes)

### Step 1: Create Supabase Account
1. Go to https://supabase.com
2. Click "Start your project"
3. Sign up with GitHub/Google (FREE, no payment)
4. Create new organization (any name)

### Step 2: Create Project
1. Click "New Project"
2. Name: `mfcs-portal`
3. Database Password: (choose strong password - SAVE THIS!)
4. Region: Choose closest to you
5. Click "Create new project" (wait 2 minutes)

### Step 3: Get Your Credentials
1. Go to Project Settings (gear icon)
2. Click "API" tab
3. Copy these values:
   - **Project URL**
   - **anon public key**

### Step 4: Update Configuration
Open `supabase-config.js` and paste your values:
```javascript
export const supabaseConfig = {
    url: 'YOUR_PROJECT_URL',
    key: 'YOUR_ANON_KEY'
};
```

### Step 5: Create Storage Bucket
1. Go to "Storage" in left menu
2. Click "Create bucket"
3. Name: `resources`
4. Public bucket: ✅ YES
5. Click "Create bucket"

### Step 6: Create Database Table
1. Go to "SQL Editor" in left menu
2. Click "New query"
3. Paste this code:
```sql
CREATE TABLE resources (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  topic TEXT NOT NULL,
  title TEXT NOT NULL,
  file_type TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_name TEXT NOT NULL,
  uploaded_at TIMESTAMP DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;

-- Allow everyone to read
CREATE POLICY "Public read access" ON resources
  FOR SELECT USING (true);

-- Allow authenticated users to insert/delete
CREATE POLICY "Authenticated insert" ON resources
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated delete" ON resources
  FOR DELETE USING (auth.role() = 'authenticated');
```
4. Click "Run" (bottom right)

### Step 7: Create Admin User
1. Go to "Authentication" in left menu
2. Click "Add user" > "Create new user"
3. Email: `admin@mfcs.com`
4. Password: (choose strong password)
5. Click "Create user"

### Step 8: Test Locally
```bash
python -m http.server 8000
```
Open: http://localhost:8000/index.html

## ✅ Done! No Payment Required!

Your portal is ready. Files are stored in Supabase (free 500MB).
