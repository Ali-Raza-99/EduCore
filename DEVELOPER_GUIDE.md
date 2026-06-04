# EduCore Developer Guide

## Table of Contents
1. [Adding New Features](#adding-new-features)
2. [Creating New Pages](#creating-new-pages)
3. [Working with Firebase](#working-with-firebase)
4. [Component Guidelines](#component-guidelines)
5. [Styling Guide](#styling-guide)
6. [Testing](#testing)

## Adding New Features

### 1. Database Collections

To add a new data type (e.g., Library Books):

```javascript
// 1. Add collection name to constants/index.js
export const COLLECTIONS = {
  // ... existing
  LIBRARY_BOOKS: 'libraryBooks',
}

// 2. Create service methods in services/firebase/firestore.js
// Use existing methods as templates

// 3. Create Firestore rules in firestore.rules
match /libraryBooks/{document=**} {
  allow read: if isAuth() && canAccessSchoolData();
  allow create: if isAuth() && canAccessSchoolData() && isSchoolAdmin();
  allow update: if isAuth() && canAccessSchoolData() && isSchoolAdmin();
  allow delete: if isAuth() && canAccessSchoolData() && isSchoolAdmin();
}
```

### 2. Create Form Component

```javascript
// components/forms/BookForm.jsx
import React, { useState } from 'react'
import { Box, TextField, ... } from '@mui/material'
import Button from '../common/Button'

export const BookForm = ({ initialData = null, onSubmit, loading = false }) => {
  const [formData, setFormData] = useState(initialData || {
    title: '',
    author: '',
    isbn: '',
    // ... other fields
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ ... }}>
      <TextField
        name="title"
        label="Book Title"
        fullWidth
        value={formData.title}
        onChange={handleChange}
        required
      />
      {/* ... other fields */}
      <Button type="submit" loading={loading}>
        {initialData ? 'Update Book' : 'Add Book'}
      </Button>
    </Box>
  )
}
```

### 3. Create Management Page

```javascript
// pages/schooladmin/Books.jsx
import React, { useState } from 'react'
import { useQuery } from 'react-query'
import MainLayout from '../../components/layouts/MainLayout'
import DataTable from '../../components/common/DataTable'
import Card from '../../components/common/Card'
import Modal from '../../components/common/Modal'
import BookForm from '../../components/forms/BookForm'
import { firestoreService } from '../../services/firebase/firestore'

export const BookManagement = () => {
  const { userProfile } = useAuth()
  const [openModal, setOpenModal] = useState(false)
  const [editingBook, setEditingBook] = useState(null)
  const [loading, setLoading] = useState(false)

  const { data, isLoading, refetch } = useQuery(
    ['books', userProfile?.schoolId],
    () => firestoreService.getDocumentsBySchool('libraryBooks', userProfile?.schoolId)
  )

  const handleAddBook = async (formData) => {
    setLoading(true)
    try {
      if (editingBook) {
        await firestoreService.updateDocument('libraryBooks', editingBook.id, formData)
      } else {
        await firestoreService.createDocument('libraryBooks', formData, userProfile?.schoolId)
      }
      setOpenModal(false)
      refetch()
    } finally {
      setLoading(false)
    }
  }

  // ... render UI
}
```

## Creating New Pages

### Directory Structure
```
pages/schooladmin/
├── Dashboard.jsx
├── Students.jsx
├── Teachers.jsx
├── Classes.jsx
├── Subjects.jsx
├── Attendance.jsx
├── Results.jsx
├── Fees.jsx
└── Settings.jsx
```

### Page Template

```javascript
import React from 'react'
import { Box, Typography, useTheme } from '@mui/material'
import MainLayout from '../../components/layouts/MainLayout'
import { useAuth } from '../../context/AuthContext'
import { SCHOOL_ADMIN_MENU } from '../../constants'

export const PageName = () => {
  const theme = useTheme()
  const { userProfile } = useAuth()

  return (
    <MainLayout menuItems={SCHOOL_ADMIN_MENU} user={userProfile}>
      {/* Your content here */}
    </MainLayout>
  )
}

export default PageName
```

## Working with Firebase

### Authentication

```javascript
import { authService } from '../../services/firebase/auth'

// Login
const result = await authService.loginUser(email, password)

// Register
const result = await authService.registerUser(email, password, {
  name: 'John',
  role: 'student',
  schoolId: 'school-001'
})

// Password Reset
await authService.sendPasswordReset(email)

// Logout
await authService.logoutUser()
```

### Firestore Operations

```javascript
import { firestoreService } from '../../services/firebase/firestore'

// Create
const result = await firestoreService.createDocument('students', data, schoolId)

// Read
const result = await firestoreService.getDocument('students', docId)

// Get all by school
const result = await firestoreService.getDocumentsBySchool('students', schoolId)

// Update
await firestoreService.updateDocument('students', docId, updates)

// Delete
await firestoreService.deleteDocument('students', docId)

// Real-time listener
const unsubscribe = firestoreService.onDocumentsSnapshot('students', schoolId, (data) => {
  console.log('Students updated:', data)
})
```

### Image Upload

```javascript
import cloudinaryService from '../../services/cloudinary/upload'

// Upload image
const result = await cloudinaryService.uploadImage(file, 'educore/students')

// Delete image
await cloudinaryService.deleteImage(publicId)

// Generate URL with transformations
const url = cloudinaryService.generateUrl(publicId, {
  width: 300,
  height: 300,
  crop: 'fill'
})
```

## Component Guidelines

### Creating Reusable Components

```javascript
// components/common/MyComponent.jsx
import React from 'react'
import { Box, useTheme } from '@mui/material'
import { motion } from 'framer-motion'

const MotionBox = motion(Box)

export const MyComponent = ({
  children,
  variant = 'default',
  loading = false,
  ...props
}) => {
  const theme = useTheme()

  return (
    <MotionBox
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      sx={{
        // Styles here
      }}
      {...props}
    >
      {children}
    </MotionBox>
  )
}

export default MyComponent
```

### Props Pattern

```javascript
// Always use TypeScript-like prop documentation
/**
 * Button Component
 * @param {string} variant - 'contained' | 'outlined' | 'text'
 * @param {string} color - 'primary' | 'secondary' | 'error'
 * @param {boolean} loading - Show loading state
 * @param {string} size - 'small' | 'medium' | 'large'
 */
```

## Styling Guide

### Using Theme

```javascript
import { useTheme } from '@mui/material'

export const MyComponent = () => {
  const theme = useTheme()

  return (
    <Box sx={{
      // Colors
      color: theme.palette.text.primary,
      backgroundColor: theme.palette.background.paper,
      
      // Shadows
      boxShadow: theme.shadows[2],
      
      // Breakpoints
      [theme.breakpoints.down('md')]: {
        flexDirection: 'column',
      },
      
      // Spacing
      p: 2,
      gap: 1.5,
      
      // Rounded corners
      borderRadius: '12px',
    }}>
      Content
    </Box>
  )
}
```

### Responsive Design

```javascript
// Mobile-first approach
sx={{
  width: '100%',        // Mobile
  [theme.breakpoints.up('sm')]: {
    width: '80%',       // Small devices
  },
  [theme.breakpoints.up('md')]: {
    width: '60%',       // Medium devices
  },
  [theme.breakpoints.up('lg')]: {
    width: '50%',       // Large devices
  },
}}
```

## Testing

### Unit Tests (Jest)

```javascript
import { render, screen } from '@testing-library/react'
import Button from '../Button'

describe('Button Component', () => {
  it('renders correctly', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('handles click events', () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick}>Click</Button>)
    screen.getByText('Click').click()
    expect(handleClick).toHaveBeenCalled()
  })
})
```

### Firebase Testing

```javascript
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing'

describe('Firestore Rules', () => {
  it('allows school admin to read students', async () => {
    const db = getDatabase(testEnv.authenticatedContext('user123'))
    await assertSucceeds(getDoc(db, 'students/doc1'))
  })

  it('prevents unauthorized access', async () => {
    const db = getDatabase(testEnv.unauthenticatedContext())
    await assertFails(getDoc(db, 'students/doc1'))
  })
})
```

## Best Practices

### 1. Code Organization
- Keep components small and focused
- Extract logic to custom hooks
- Use services for API calls
- Organize imports by type

### 2. Performance
- Use React.memo for expensive components
- Implement lazy loading for routes
- Use React Query for caching
- Debounce search inputs

### 3. Error Handling
```javascript
try {
  const result = await firestoreService.getDocument(...)
  if (result.success) {
    // Handle success
  } else {
    toast.error(result.error)
  }
} catch (error) {
  console.error('Error:', error)
  toast.error('An unexpected error occurred')
}
```

### 4. Type Safety
```javascript
// Use JSDoc for documentation
/**
 * @typedef {Object} Student
 * @property {string} name - Student name
 * @property {string} rollNumber - Roll number
 * @property {string} class - Class name
 */

/**
 * @param {Student} student
 * @returns {void}
 */
function addStudent(student) {
  // Implementation
}
```

### 5. Accessibility
- Use semantic HTML
- Add ARIA labels
- Test with keyboard navigation
- Ensure color contrast

## Deployment Checklist

- [ ] Environment variables configured
- [ ] Firebase rules deployed
- [ ] Cloudinary upload preset created
- [ ] All routes tested
- [ ] Mobile responsive design verified
- [ ] Performance optimized
- [ ] Error handling implemented
- [ ] Security rules tested
- [ ] Build size optimized
- [ ] Documentation updated

## Troubleshooting

### Common Issues

**Issue**: Firestore data not updating
```javascript
// Solution: Ensure schoolId is included
const result = await firestoreService.createDocument(
  'students',
  data,
  userProfile?.schoolId  // ← Important!
)
```

**Issue**: Images not uploading
```javascript
// Solution: Check Cloudinary credentials
console.log('Cloud Name:', import.meta.env.VITE_CLOUDINARY_CLOUD_NAME)
// Ensure unsigned upload preset exists
```

**Issue**: Authentication not working
```javascript
// Solution: Verify Firebase config
console.log('Firebase initialized:', app ? 'Yes' : 'No')
// Check auth provider settings in Firebase Console
```

## Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Material UI Documentation](https://mui.com)
- [React Documentation](https://react.dev)
- [Framer Motion Guide](https://www.framer.com/motion)

---

**Last Updated**: June 2026
