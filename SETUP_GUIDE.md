# EduCore - Setup & Installation Guide

Complete step-by-step guide to set up EduCore on your local machine and deploy to production.

## Prerequisites

- **Node.js**: 16.x or higher
- **npm**: 8.x or higher (or yarn/pnpm)
- **Git**: Latest version
- **Firebase Account**: [Create free account](https://firebase.google.com)
- **Cloudinary Account**: [Create free account](https://cloudinary.com)

## Step 1: Project Setup

### 1.1 Clone Repository
```bash
git clone https://github.com/yourusername/EduCore.git
cd EduCore
```

### 1.2 Install Dependencies
```bash
npm install
```

This will install all required packages:
- React 18.2
- Vite 5.0
- Material UI
- Firebase
- Framer Motion
- React Query
- And more...

## Step 2: Firebase Setup

### 2.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create Project"
3. Enter project name: `EduCore`
4. Disable Google Analytics (optional)
5. Click "Create Project"

### 2.2 Enable Authentication

1. In Firebase Console, go to **Authentication**
2. Click "Get Started"
3. Click on **Email/Password**
4. Enable both "Email/Password" and "Password Reset"
5. Click "Save"

### 2.3 Enable Firestore

1. In Firebase Console, go to **Firestore Database**
2. Click "Create Database"
3. Select **Start in production mode** (we'll set rules later)
4. Select your region
5. Click "Enable"

### 2.4 Get Firebase Config

1. Click **Project Settings** (gear icon)
2. Scroll to **Your apps** section
3. Click on your web app (or create one if needed)
4. Copy the config object:
```javascript
{
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "...",
  measurementId: "..."
}
```

### 2.5 Deploy Firestore Security Rules

1. Copy the contents of `firestore.rules`
2. Go to **Firestore Database** → **Rules**
3. Replace existing rules with the copied content
4. Click **Publish**

## Step 3: Cloudinary Setup

### 3.1 Get Cloudinary Credentials

1. Go to [Cloudinary Console](https://cloudinary.com/console)
2. Copy your **Cloud Name**
3. Go to **Settings** → **Upload**
4. Create an **Unsigned Upload Preset** named `educore_preset`
5. Copy your **API Key**

## Step 4: Environment Configuration

### 4.1 Create .env File

```bash
cp .env.example .env
```

### 4.2 Update .env with Your Credentials

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=169743926202
VITE_FIREBASE_APP_ID=1:169743926202:web:cd22d3d054afb6c5e05383
VITE_FIREBASE_MEASUREMENT_ID=G-505T8SGNH4

# Cloudinary Configuration
VITE_CLOUDINARY_CLOUD_NAME=dy9yt5pnh
VITE_CLOUDINARY_API_KEY=796165164966391
VITE_CLOUDINARY_API_SECRET=kXwXUxT8q-nHE45HSjOkkhLai0c
VITE_CLOUDINARY_UPLOAD_PRESET=educore_preset
```

## Step 5: Database Initialization

### 5.1 Create Collections

Run the following commands in Firebase Console or use the seed data:

```bash
# Navigate to Firestore Database and create these collections:
- schools
- users
- students
- teachers
- classes
- subjects
- attendance
- results
- fees
- announcements
- timetable
- assignments
```

### 5.2 Add Seed Data (Optional)

1. In Firebase Console, go to **Firestore Database**
2. Click **Start Collection** and create `schools` collection
3. Add sample data using the examples in `src/services/firebase/seedData.js`

### 5.3 Create Test User

1. Go to **Authentication**
2. Click **Add User**
3. Create a user with:
   - Email: `admin@educore.com`
   - Password: `Admin@123`

4. Then in Firestore, create a document in `users` collection:
```
uid: [copied from authentication]
email: admin@educore.com
name: Administrator
role: super_admin
schoolId: null
createdAt: [current date]
```

## Step 6: Development

### 6.1 Start Development Server

```bash
npm run dev
```

The app will start at `http://localhost:5173`

### 6.2 Test Login

1. Navigate to `http://localhost:5173/auth/login`
2. Use credentials:
   - Email: `admin@educore.com`
   - Password: `Admin@123`

### 6.3 Create School

1. After login, go to Super Admin Dashboard
2. Navigate to Schools management
3. Create a new school
4. The system will generate a schoolId automatically

## Step 7: Production Build

### 7.1 Build Optimization

```bash
npm run build
```

This will create an optimized build in the `dist` directory.

### 7.2 Preview Build

```bash
npm run preview
```

## Step 8: Deployment

### Option A: Firebase Hosting

#### 8.1 Install Firebase CLI

```bash
npm install -g firebase-tools
```

#### 8.2 Initialize Firebase

```bash
firebase login
firebase init hosting
```

#### 8.3 Build and Deploy

```bash
npm run build
firebase deploy
```

### Option B: Vercel

#### 8.1 Install Vercel CLI

```bash
npm install -g vercel
```

#### 8.2 Deploy

```bash
vercel
```

Follow the prompts and your app will be deployed.

### Option C: Netlify

#### 8.1 Connect GitHub Repository

1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Set build command: `npm run build`
6. Set publish directory: `dist`
7. Add environment variables
8. Deploy

## Step 9: Post-Deployment Configuration

### 9.1 Update Firebase Firestore Rules

In production, ensure your Firestore rules are properly configured:

```bash
firebase deploy --only firestore:rules
```

### 9.2 Enable Firebase Functions (Optional)

If you want to add backend logic:

```bash
firebase init functions
# Add your functions
firebase deploy --only functions
```

### 9.3 Setup Custom Domain

In Firebase Hosting console:
1. Click **Connect Domain**
2. Enter your domain
3. Update DNS records as instructed
4. Wait for SSL certificate

## Configuration Checklist

- [ ] Firebase project created
- [ ] Firestore database enabled
- [ ] Authentication configured
- [ ] Firestore security rules deployed
- [ ] Cloudinary account created
- [ ] Upload preset created
- [ ] `.env` file created with all credentials
- [ ] Collections created in Firestore
- [ ] Test user created
- [ ] Development server running without errors
- [ ] Login functionality working
- [ ] Build creates dist folder without errors
- [ ] Production deployment tested

## Common Issues

### Issue: "Firebase is not initialized"
**Solution**: Check your `.env` file has correct Firebase credentials

### Issue: "Cannot read property 'schoolId' of undefined"
**Solution**: Ensure user document in Firestore has a schoolId field

### Issue: "Cloudinary upload fails"
**Solution**: 
- Verify upload preset exists and matches `.env`
- Check VITE_CLOUDINARY_CLOUD_NAME is correct
- Ensure cors is enabled in Cloudinary settings

### Issue: "Firestore rules denied write"
**Solution**:
- Check user role in Firestore `users` collection
- Verify schoolId matches in resource and user documents
- Review security rules in `firestore.rules`

### Issue: "Vite build hangs"
**Solution**:
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
npm run build
```

## Environment Variables Reference

### Firebase Variables (Required)
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_FIREBASE_MEASUREMENT_ID`

### Cloudinary Variables (Required)
- `VITE_CLOUDINARY_CLOUD_NAME`
- `VITE_CLOUDINARY_API_KEY`
- `VITE_CLOUDINARY_API_SECRET`
- `VITE_CLOUDINARY_UPLOAD_PRESET`

## Performance Tips

1. **Image Optimization**
   - Cloudinary automatically optimizes images
   - Use responsive images with Cloudinary URLs

2. **Bundle Optimization**
   - Code splitting happens automatically with Vite
   - Lazy load routes using React.lazy()

3. **Database Optimization**
   - Use indexes for frequently queried fields
   - Paginate large datasets
   - Use real-time listeners sparingly

4. **Caching**
   - React Query handles API caching
   - Browser caches assets automatically
   - Consider service workers for offline support

## Monitoring & Debugging

### Enable Debug Logging

```javascript
// In your Firebase services
console.log('User:', currentUser)
console.log('Firestore:', db)
```

### Monitor Firestore Usage

1. Go to Firebase Console
2. **Firestore Database** → **Usage**
3. Monitor reads, writes, and deletes

### Monitor Errors

1. Install Firebase Performance Monitoring (optional)
2. Use Sentry or similar for error tracking
3. Monitor browser console for errors

## Next Steps

1. Create sample data for your schools
2. Customize branding and colors
3. Add additional features from roadmap
4. Set up automated backups
5. Configure email notifications
6. Add SMS notifications (Twilio)
7. Implement video conferencing (Jitsi/Agora)

## Support & Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Material UI Documentation](https://mui.com)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Cloudinary Documentation](https://cloudinary.com/documentation)

## License

MIT License - See LICENSE file for details

---

**Last Updated**: June 2026
**Version**: 1.0.0
