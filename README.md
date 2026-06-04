# EduCore - Multi-Tenant School Management System

A modern, production-ready School Management System built with React.js, Vite, Firebase, and Material UI.

## Features

### 🎓 Core Features
- **Multi-Tenant Architecture**: Completely isolated data for each school
- **Role-Based Access Control**: 5 different roles (Super Admin, School Admin, Teacher, Student, Parent)
- **Complete Student Management**: Add, edit, delete, and manage student profiles
- **Teacher Management**: Manage teacher assignments and qualifications
- **Attendance Tracking**: Daily, weekly, and monthly attendance reports
- **Results Management**: Exam marks, grades, and performance tracking
- **Fee Management**: Fee collection, payment tracking, and receipts
- **Timetable Management**: Class and teacher timetables
- **Announcements**: School-wide notifications and announcements

### 🎨 UI/UX Features
- **Dark/Light Theme**: Seamless theme switching with Material UI
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Smooth Animations**: Framer Motion animations throughout the app
- **Professional Dashboards**: Beautiful, informative dashboards for each role
- **Real-time Updates**: Firebase Firestore real-time listeners
- **Loading States**: Skeleton loaders and progress indicators

### 🔐 Security Features
- **Firebase Authentication**: Secure user authentication
- **Firestore Security Rules**: Role-based access control
- **Data Isolation**: Strict schoolId-based data filtering
- **Password Reset**: Email-based password reset functionality
- **Protected Routes**: Role-based route protection

## Tech Stack

- **Frontend**: React 18.2 + Vite 5.0
- **UI Framework**: Material UI (MUI) 5.14
- **Styling**: Emotion CSS-in-JS
- **State Management**: React Context API
- **Backend**: Firebase & Firestore
- **Authentication**: Firebase Auth
- **Media Storage**: Cloudinary
- **Animations**: Framer Motion
- **Data Fetching**: React Query
- **Charts**: Recharts
- **Notifications**: React Hot Toast
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios

## Project Structure

```
src/
├── assets/              # Static assets and images
├── components/
│   ├── common/         # Reusable components (Button, Card, Modal, etc.)
│   ├── forms/          # Form components (StudentForm, TeacherForm, etc.)
│   └── layouts/        # Layout components (Sidebar, Header, MainLayout)
├── pages/
│   ├── auth/           # Authentication pages (Login, Register, ForgotPassword)
│   ├── superadmin/     # Super Admin pages
│   ├── schooladmin/    # School Admin pages
│   ├── teacher/        # Teacher pages
│   ├── student/        # Student pages
│   └── parent/         # Parent pages
├── routes/             # Routing configuration and protected routes
├── services/
│   ├── firebase/       # Firebase configuration and services
│   ├── cloudinary/     # Cloudinary image upload service
│   └── api/            # API services (if needed)
├── context/            # React Context (ThemeContext, AuthContext)
├── hooks/              # Custom React hooks
├── themes/             # Material UI theme configuration
├── utils/              # Utility functions and helpers
├── constants/          # Constants and configuration values
├── App.jsx             # Main App component
├── main.jsx            # React DOM entry point
└── index.css           # Global styles
```

## Installation

### Prerequisites
- Node.js 16+ and npm/yarn
- Firebase project created
- Cloudinary account

### Setup Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd EduCore
```

2. **Install dependencies**
```bash
npm install
```

3. **Create environment file**
```bash
cp .env.example .env
```

4. **Update .env with your credentials**
```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id

# Cloudinary Configuration
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_API_KEY=your_api_key
VITE_CLOUDINARY_API_SECRET=your_api_secret
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

5. **Start development server**
```bash
npm run dev
```

6. **Build for production**
```bash
npm run build
```

## Firebase Setup

### 1. Create Collections

Create the following Firestore collections:

- `schools` - School information
- `users` - User profiles and roles
- `students` - Student records
- `teachers` - Teacher records
- `classes` - Class information
- `subjects` - Subject information
- `attendance` - Attendance records
- `results` - Exam results and marks
- `fees` - Fee information
- `announcements` - School announcements
- `timetable` - Class timetables
- `assignments` - Teacher assignments

### 2. Apply Security Rules

Create Firestore security rules to ensure data isolation:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Schools collection - Super Admin only
    match /schools/{document=**} {
      allow read, write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'super_admin';
    }
    
    // Users collection - Users can read their own doc, admins can read all
    match /users/{document=**} {
      allow read: if request.auth != null && 
        (request.auth.uid == document || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['super_admin', 'school_admin']);
      allow write: if request.auth != null && request.auth.uid == document;
    }
    
    // School data - Only authenticated users from that school
    match /{collection}/{document} {
      allow read, write: if request.auth != null && 
        resource.data.schoolId == get(/databases/$(database)/documents/users/$(request.auth.uid)).data.schoolId;
    }
  }
}
```

### 3. Enable Authentication Methods

- Email/Password authentication
- Enable password reset emails

## Cloudinary Setup

1. Create a Cloudinary account at [cloudinary.com](https://cloudinary.com)
2. Create an unsigned upload preset for images
3. Add the credentials to your `.env` file

## Usage

### Super Admin
- Access: `http://localhost:5173/admin/dashboard`
- Manage all schools, users, and system-wide settings
- View analytics and revenue reports

### School Admin
- Access: `http://localhost:5173/school/dashboard`
- Manage school's students, teachers, and classes
- Track attendance and fee collection
- Create announcements

### Teacher
- Access: `http://localhost:5173/teacher/dashboard`
- Mark attendance for classes
- Enter exam results and marks
- Create and assign homework
- View class timetable

### Student
- Access: `http://localhost:5173/student/dashboard`
- View attendance and results
- Access timetable and assignments
- View announcements

### Parent
- Access: `http://localhost:5173/parent/dashboard`
- Track children's attendance and results
- View fee status
- Communicate with school

## Demo Credentials

```
Email: admin@educore.com
Password: Admin@123
```

## Key Components

### Core Components
- **Button**: Reusable button with loading state
- **Card**: Motion-enabled card component
- **Modal**: Dialog component for forms and confirmations
- **DataTable**: Advanced table with pagination and selection
- **Sidebar**: Navigation sidebar with role-based menu items
- **Header**: Top navigation with theme toggle and user menu

### Forms
- **StudentForm**: Complete student registration form with photo upload
- **TeacherForm**: Teacher information and subject assignment
- **ClassForm**: Class and section management

### Layouts
- **MainLayout**: Main application layout with sidebar and header
- **AuthLayout**: Layout for authentication pages

## Custom Hooks

- **useAuth()**: Access authentication state and user profile
- **useTheme()**: Access theme state and toggle function
- **useLocalStorage()**: Browser local storage management
- **useDebounce()**: Debounced value for search input
- **useWindowSize()**: Window dimensions for responsive design
- **useIsMobile()**: Mobile device detection
- **useAsync()**: Async function execution with states

## API Services

### Firebase Services
- **authService**: Authentication operations
- **firestoreService**: Firestore CRUD operations
- **cloudinaryService**: Image upload and management

## Styling

The application uses Material UI's theming system with custom colors:

**Light Theme:**
- Primary: #2563EB (Blue)
- Secondary: #0EA5E9 (Cyan)
- Background: #F8FAFC (Light Gray)
- Text: #0F172A (Dark Blue)

**Dark Theme:**
- Primary: #3B82F6 (Light Blue)
- Secondary: #38BDF8 (Light Cyan)
- Background: #0F172A (Dark)
- Cards: #1E293B (Dark Gray)
- Text: #F8FAFC (White)

## Performance Optimization

- Code splitting with React.lazy()
- Image optimization with Cloudinary
- React Query for efficient data fetching
- Memoization of components
- Debouncing search inputs
- Lazy loading of images
- Bundle optimization with Vite

## Security Best Practices

1. **Firestore Rules**: Strict rules ensure data isolation
2. **Environment Variables**: Credentials in .env files
3. **Protected Routes**: Role-based route protection
4. **Password Security**: Firebase handles password encryption
5. **Input Validation**: Form validation on client and server
6. **HTTPS Only**: Deploy with HTTPS

## Deployment

### Deploy to Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase
firebase init

# Build the project
npm run build

# Deploy
firebase deploy
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@educore.com or open an issue on GitHub.

## Roadmap

- [ ] Mobile app (React Native)
- [ ] Video conferencing for online classes
- [ ] Advanced analytics and reports
- [ ] SMS/Email notifications
- [ ] Bulk student import
- [ ] API for third-party integrations
- [ ] Multi-language support
- [ ] Offline mode

## Authors

- **Your Name** - Initial work

## Acknowledgments

- Material UI team for the excellent component library
- Firebase for the backend services
- Framer Motion for smooth animations
- Cloudinary for image hosting

---

**Last Updated**: June 2026
**Version**: 1.0.0
EduCore __ smart school management system 
