# Quick Start Guide - 5 Minutes to Running EduCore

Get EduCore running locally in 5 minutes! This guide assumes you have Node.js installed.

## Prerequisites Check ✓

```bash
node --version      # Should be 16+
npm --version       # Should be 8+
git --version       # Should be present
```

## Step 1: Clone & Setup (2 minutes)

```bash
# Clone repository
git clone https://github.com/yourusername/EduCore.git
cd EduCore

# Install dependencies
npm install

# This installs all required packages (React, Firebase, MUI, etc.)
```

## Step 2: Environment Setup (1 minute)

```bash
# Create .env file from example
cp .env.example .env

# Edit .env with your credentials (see below)
# Use provided credentials or update with your own
```

### Sample .env (For Testing)
```env
VITE_FIREBASE_API_KEY=AIzaSyDfjshUUUI8sdjfsdhsdhsd
VITE_FIREBASE_AUTH_DOMAIN=educore-test.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=educore-test
VITE_FIREBASE_STORAGE_BUCKET=educore-test.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdefghijklmnop
VITE_FIREBASE_MEASUREMENT_ID=G-ABCDEFGHIJ

VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_API_KEY=your_api_key
VITE_CLOUDINARY_UPLOAD_PRESET=educore_preset
```

## Step 3: Start Development Server (1 minute)

```bash
npm run dev
```

**Output will show:**
```
VITE v5.0.0  ready in 150 ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

## Step 4: Login (1 minute)

1. Open browser to `http://localhost:5173`
2. You'll see the login page
3. Use demo credentials:
   - **Email**: `admin@educore.com`
   - **Password**: `Admin@123`

**Or Register** as a new school admin:
- Click "Create Account"
- Fill in school details
- Login with your credentials

## Step 5: Explore Dashboard

After login, you'll see your role-specific dashboard:

### 👑 Super Admin
```
http://localhost:5173/admin/dashboard
- View all schools
- Manage school admins
- System analytics
```

### 🏫 School Admin
```
http://localhost:5173/school/dashboard
- Student management
- Attendance tracking
- Teacher management (coming soon)
```

### 👨‍🏫 Teacher
```
http://localhost:5173/teacher/dashboard
- Class information
- Mark attendance
- Post assignments
```

### 👨‍🎓 Student
```
http://localhost:5173/student/dashboard
- View results
- Check attendance
- Download certificates
```

### 👨‍👩‍👧 Parent
```
http://localhost:5173/parent/dashboard
- Child progress
- Fee payment
- Communications
```

---

## Useful Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Format code (if prettier installed)
npm run format

# Lint code (if eslint installed)
npm run lint
```

---

## File Structure Quick Reference

```
src/
├── pages/               # Page components (dashboards, modules)
├── components/          # Reusable UI components
├── services/           # Firebase and API services
├── context/            # Global state (Auth, Theme)
├── hooks/              # Custom React hooks
├── constants/          # App-wide constants
├── utils/              # Helper functions
└── themes/             # MUI theme definitions
```

---

## Common Tasks

### Add New Student
```
1. Login as School Admin
2. Navigate: School Dashboard → Students
3. Click "Add Student" button
4. Fill form and submit
```

### Mark Attendance
```
1. Navigate: School Dashboard → Attendance
2. Select date and class
3. Choose Present/Absent for each student
4. Click "Save Attendance"
```

### View Dashboard Charts
```
1. Check Super Admin Dashboard
2. See students/teachers/fees statistics
3. Charts update in real-time
```

### Switch Theme
```
1. Click theme toggle icon (☀️/🌙) in header
2. Theme saves to browser localStorage
```

---

## API Examples

### Use Authentication
```javascript
import { authService } from '@/services/firebase/auth'

// Login
const result = await authService.loginUser('email@school.com', 'password')

// Logout
await authService.logoutUser()
```

### Fetch Data
```javascript
import { useAuth } from '@/context/AuthContext'
import { firestoreService } from '@/services/firebase/firestore'

const { userProfile } = useAuth()
const students = await firestoreService.getDocumentsBySchool(
  'students',
  userProfile.schoolId
)
```

### Upload Image
```javascript
import cloudinaryService from '@/services/cloudinary/upload'

const result = await cloudinaryService.uploadImage(
  file,
  'educore/students'
)
console.log(result.url)
```

---

## Testing the App

### Create Test Data
1. Go to Super Admin Dashboard
2. Create a test school
3. Create school admin user
4. Create students and teachers

### Test Different Roles
```bash
# Create different user accounts with different roles
- super_admin: Full system access
- school_admin: School management
- teacher: Class and attendance
- student: View grades
- parent: View child progress
```

### Check Real-Time Sync
1. Open app in two browser windows (different roles)
2. Make changes in one window
3. See updates instantly in the other

---

## Troubleshooting

### "Firebase is not initialized"
- Check `.env` file has Firebase credentials
- Verify `VITE_FIREBASE_PROJECT_ID` is not empty
- Restart dev server: `npm run dev`

### "Cannot read property 'schoolId'"
- Login with correct role
- Ensure user has schoolId in database
- Check Firestore rules are deployed

### Images Not Uploading
- Verify Cloudinary credentials in `.env`
- Check upload preset name matches
- Ensure upload preset is unsigned type

### Port 5173 Already in Use
```bash
# Use different port
npm run dev -- --port 3000
```

### Dependencies Not Installing
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## Next Steps After Setup

1. **Read Documentation**
   - [README.md](README.md) - Full features overview
   - [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md) - Development patterns

2. **Explore Code**
   - Check `src/pages/schooladmin/Students.jsx` for CRUD example
   - Review `src/services/firebase/firestore.js` for API usage

3. **Make First Changes**
   - Edit `src/constants/index.js` to customize app
   - Modify colors in `src/themes/theme.js`
   - Add your school logo to Sidebar

4. **Deploy**
   - See [SETUP_GUIDE.md](SETUP_GUIDE.md) for deployment options
   - Firebase Hosting recommended for beginners

---

## Key Features to Try

✅ **Authentication**
- Register new school
- Login with different roles
- Password reset

✅ **Data Management**
- Add students (with photo)
- Mark attendance
- View student list
- Search students

✅ **UI/UX**
- Dark/Light theme toggle
- Responsive mobile view
- Smooth animations
- Toast notifications

✅ **Real-Time**
- Data updates live
- Real-time listeners
- Instant feedback

---

## Performance Tips

- **First Load**: ~2 seconds (Vite optimizes)
- **Hot Reload**: <500ms (Vite magic)
- **Image Loading**: Cloudinary CDN (optimized)
- **Database**: Firestore real-time (indexed)

---

## Debugging Tips

### Enable Console Logs
```javascript
// In any service file
console.log('Debug info:', data)
```

### Check Firestore Console
```
Firebase Console → Firestore Database
See live data changes
```

### Inspect Network
```
Browser DevTools → Network tab
Check API calls and response times
```

### Check React Profiler
```
Browser DevTools → React DevTools
Profile component renders
```

---

## Common Errors & Fixes

| Error | Solution |
|-------|----------|
| `VITE_* is not defined` | Add to `.env` and restart |
| `Cannot find module '@/'` | Check `vite.config.js` alias |
| `Firestore permission denied` | Check `firestore.rules` |
| `Image upload fails` | Verify Cloudinary credentials |
| `Port 5173 in use` | Use `--port` flag |
| `Black screen on load` | Check browser console for errors |

---

## Support Resources

- **Docs**: Check `/docs` folder (README, SETUP_GUIDE, etc.)
- **Issues**: GitHub Issues for bug reports
- **Code Comments**: Services have detailed comments
- **Examples**: Look at existing pages/components

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `h` | Show Vite help |
| `r` | Restart dev server |
| `u` | Show modules |
| `c` | Clear console |
| `q` | Quit dev server |

---

## Next Quick Links

- [Full Setup Guide](SETUP_GUIDE.md)
- [Developer Guide](DEVELOPER_GUIDE.md)
- [API Reference](API_REFERENCE.md)
- [Roadmap](ROADMAP.md)

---

**Congratulations! 🎉 You're now running EduCore locally!**

Time to start building. Happy coding! 💻

---

**Last Updated**: June 2026  
**Version**: 1.0.0
