# EduCore API Reference

Complete API documentation for all services and utilities in EduCore.

## Table of Contents

1. [Authentication Service](#authentication-service)
2. [Firestore Service](#firestore-service)
3. [Cloudinary Service](#cloudinary-service)
4. [Custom Hooks](#custom-hooks)
5. [Contexts](#contexts)
6. [Components](#components)

---

## Authentication Service

**File**: `src/services/firebase/auth.js`

### registerUser(email, password, userProfile)

Register a new user account.

**Parameters:**
- `email` (string): User email address
- `password` (string): User password (minimum 6 characters)
- `userProfile` (object): User profile data
  - `name` (string): User's full name
  - `role` (string): User role (super_admin, school_admin, teacher, student, parent)
  - `schoolId` (string, optional): Associated school ID

**Returns:** `Promise<{success: boolean, data: object, error: string}>`

**Example:**
```javascript
const result = await authService.registerUser(
  'admin@school.com',
  'SecurePassword@123',
  {
    name: 'John Admin',
    role: 'school_admin',
    schoolId: 'school-001'
  }
)
if (result.success) {
  console.log('User registered:', result.data)
}
```

### loginUser(email, password)

Authenticate user with email and password.

**Parameters:**
- `email` (string): User email
- `password` (string): User password

**Returns:** `Promise<{success: boolean, data: object, error: string}>`

**Example:**
```javascript
const result = await authService.loginUser('admin@school.com', 'password123')
if (result.success) {
  // User is authenticated
}
```

### getUserProfile(uid)

Fetch user profile from Firestore.

**Parameters:**
- `uid` (string): Firebase user ID

**Returns:** `Promise<{success: boolean, data: object, error: string}>`

**Example:**
```javascript
const profile = await authService.getUserProfile(user.uid)
console.log(profile.data.name, profile.data.role)
```

### sendPasswordReset(email)

Send password reset email.

**Parameters:**
- `email` (string): User's email address

**Returns:** `Promise<{success: boolean, error: string}>`

**Example:**
```javascript
await authService.sendPasswordReset('user@school.com')
```

### logoutUser()

Sign out current user.

**Returns:** `Promise<{success: boolean, error: string}>`

**Example:**
```javascript
await authService.logoutUser()
```

### updateUserProfile(uid, updates)

Update user profile in Firestore.

**Parameters:**
- `uid` (string): Firebase user ID
- `updates` (object): Fields to update

**Returns:** `Promise<{success: boolean, error: string}>`

**Example:**
```javascript
await authService.updateUserProfile(uid, {
  name: 'Updated Name',
  phone: '9876543210'
})
```

---

## Firestore Service

**File**: `src/services/firebase/firestore.js`

### createDocument(collectionName, data, schoolId)

Create a new document.

**Parameters:**
- `collectionName` (string): Collection name
- `data` (object): Document data
- `schoolId` (string): School ID for data isolation

**Returns:** `Promise<{success: boolean, data: object, error: string}>`

**Example:**
```javascript
const student = {
  name: 'Raj Kumar',
  rollNumber: '001',
  class: '10-A',
  section: 'A'
}
const result = await firestoreService.createDocument(
  'students',
  student,
  'school-001'
)
```

### getDocument(collectionName, docId)

Get a single document.

**Parameters:**
- `collectionName` (string): Collection name
- `docId` (string): Document ID

**Returns:** `Promise<{success: boolean, data: object, error: string}>`

**Example:**
```javascript
const result = await firestoreService.getDocument('students', 'doc-123')
console.log(result.data)
```

### getDocumentsBySchool(collectionName, schoolId)

Get all documents in a collection filtered by schoolId.

**Parameters:**
- `collectionName` (string): Collection name
- `schoolId` (string): School ID

**Returns:** `Promise<{success: boolean, data: array, error: string}>`

**Example:**
```javascript
const students = await firestoreService.getDocumentsBySchool('students', schoolId)
```

### getDocumentsWithFilters(collectionName, filters)

Get documents with custom filters.

**Parameters:**
- `collectionName` (string): Collection name
- `filters` (array): Array of filter objects
  - `field` (string): Field name
  - `operator` (string): Operator (==, <, >, <=, >=, !=, array-contains, etc.)
  - `value` (any): Filter value

**Returns:** `Promise<{success: boolean, data: array, error: string}>`

**Example:**
```javascript
const results = await firestoreService.getDocumentsWithFilters('students', [
  { field: 'schoolId', operator: '==', value: 'school-001' },
  { field: 'class', operator: '==', value: '10-A' }
])
```

### updateDocument(collectionName, docId, updates)

Update a document.

**Parameters:**
- `collectionName` (string): Collection name
- `docId` (string): Document ID
- `updates` (object): Fields to update

**Returns:** `Promise<{success: boolean, error: string}>`

**Example:**
```javascript
await firestoreService.updateDocument('students', 'doc-123', {
  name: 'Updated Name',
  class: '11-A'
})
```

### deleteDocument(collectionName, docId)

Delete a document.

**Parameters:**
- `collectionName` (string): Collection name
- `docId` (string): Document ID

**Returns:** `Promise<{success: boolean, error: string}>`

**Example:**
```javascript
await firestoreService.deleteDocument('students', 'doc-123')
```

### batchDeleteDocuments(collectionName, docIds)

Delete multiple documents.

**Parameters:**
- `collectionName` (string): Collection name
- `docIds` (array): Array of document IDs

**Returns:** `Promise<{success: boolean, error: string}>`

**Example:**
```javascript
await firestoreService.batchDeleteDocuments('students', ['doc-1', 'doc-2', 'doc-3'])
```

### onDocumentsSnapshot(collectionName, schoolId, callback)

Listen to real-time changes in a collection.

**Parameters:**
- `collectionName` (string): Collection name
- `schoolId` (string): School ID
- `callback` (function): Callback function receiving array of documents

**Returns:** Unsubscribe function

**Example:**
```javascript
const unsubscribe = firestoreService.onDocumentsSnapshot(
  'students',
  schoolId,
  (students) => {
    console.log('Students updated:', students)
  }
)

// Later, to stop listening:
unsubscribe()
```

### searchDocuments(collectionName, schoolId, searchField, searchValue)

Search documents by field.

**Parameters:**
- `collectionName` (string): Collection name
- `schoolId` (string): School ID
- `searchField` (string): Field to search in
- `searchValue` (string): Search value

**Returns:** `Promise<{success: boolean, data: array, error: string}>`

**Example:**
```javascript
const results = await firestoreService.searchDocuments(
  'students',
  'school-001',
  'name',
  'raj'
)
```

### batchUpdateDocuments(collectionName, updates)

Update multiple documents.

**Parameters:**
- `collectionName` (string): Collection name
- `updates` (array): Array of update objects
  - `docId` (string): Document ID
  - `data` (object): Fields to update

**Returns:** `Promise<{success: boolean, error: string}>`

**Example:**
```javascript
await firestoreService.batchUpdateDocuments('students', [
  { docId: 'doc-1', data: { status: 'active' } },
  { docId: 'doc-2', data: { status: 'active' } }
])
```

---

## Cloudinary Service

**File**: `src/services/cloudinary/upload.js`

### uploadImage(file, folder)

Upload an image to Cloudinary.

**Parameters:**
- `file` (File): Image file object
- `folder` (string): Folder path in Cloudinary (e.g., 'educore/students')

**Returns:** `Promise<{success: boolean, url: string, publicId: string, error: string}>`

**Example:**
```javascript
const file = event.target.files[0]
const result = await cloudinaryService.uploadImage(file, 'educore/students')
if (result.success) {
  console.log('Image URL:', result.url)
}
```

### deleteImage(publicId)

Delete an image from Cloudinary.

**Parameters:**
- `publicId` (string): Cloudinary public ID

**Returns:** `Promise<{success: boolean, error: string}>`

**Example:**
```javascript
await cloudinaryService.deleteImage('educore/students/abc123')
```

### generateUrl(publicId, options)

Generate a Cloudinary URL with transformations.

**Parameters:**
- `publicId` (string): Cloudinary public ID
- `options` (object):
  - `width` (number): Image width
  - `height` (number): Image height
  - `crop` (string): Crop mode (fill, fit, pad, etc.)
  - `gravity` (string): Gravity (face, auto, center, etc.)

**Returns:** String (URL)

**Example:**
```javascript
const url = cloudinaryService.generateUrl('educore/students/abc123', {
  width: 300,
  height: 300,
  crop: 'fill',
  gravity: 'face'
})
```

### uploadVideo(file, folder)

Upload a video to Cloudinary.

**Parameters:**
- `file` (File): Video file object
- `folder` (string): Folder path

**Returns:** `Promise<{success: boolean, url: string, publicId: string, error: string}>`

**Example:**
```javascript
const result = await cloudinaryService.uploadVideo(file, 'educore/videos')
```

---

## Custom Hooks

**File**: `src/hooks/useCustom.js`

### useLocalStorage(key, initialValue)

Persist state to localStorage.

**Parameters:**
- `key` (string): Storage key
- `initialValue` (any): Initial value

**Returns:** `[value, setValue, remove]`

**Example:**
```javascript
const [theme, setTheme, removeTheme] = useLocalStorage('theme', 'light')
```

### useDebounce(value, delay)

Debounce a value.

**Parameters:**
- `value` (any): Value to debounce
- `delay` (number): Delay in milliseconds (default: 500)

**Returns:** Debounced value

**Example:**
```javascript
const searchQuery = useDebounce(inputValue, 300)
```

### useWindowSize()

Get window dimensions.

**Returns:** `{width: number, height: number}`

**Example:**
```javascript
const { width, height } = useWindowSize()
```

### useAsync(asyncFunction, immediate)

Handle async operations.

**Parameters:**
- `asyncFunction` (function): Async function to execute
- `immediate` (boolean): Execute immediately

**Returns:** `{status, value, error}`

**Example:**
```javascript
const { status, value, error } = useAsync(fetchData)
```

### useFetch(url)

Fetch data from URL.

**Parameters:**
- `url` (string): URL to fetch

**Returns:** `{data, isLoading, error}`

**Example:**
```javascript
const { data, isLoading } = useFetch('/api/students')
```

### useClickOutside(ref, callback)

Detect clicks outside element.

**Parameters:**
- `ref` (React.ref): Element reference
- `callback` (function): Callback function

**Example:**
```javascript
const ref = useRef()
useClickOutside(ref, () => setOpen(false))
```

### useMediaQuery(query)

Check media query.

**Parameters:**
- `query` (string): Media query string

**Returns:** Boolean

**Example:**
```javascript
const isMobile = useMediaQuery('(max-width: 600px)')
```

### useIsMobile()

Check if device is mobile.

**Returns:** Boolean

**Example:**
```javascript
const isMobile = useIsMobile()
```

### useIsTablet()

Check if device is tablet.

**Returns:** Boolean

**Example:**
```javascript
const isTablet = useIsTablet()
```

---

## Contexts

### AuthContext

**File**: `src/context/AuthContext.jsx`

**Hook**: `useAuth()`

**Returns:**
```javascript
{
  user: FirebaseUser | null,           // Firebase auth user
  userProfile: UserProfile | null,     // User profile from Firestore
  loading: boolean,                     // Loading state
  error: string | null,                 // Error message
  isAuthenticated: boolean,             // Is user logged in
  isAdmin: boolean                      // Is user admin
}
```

**Example:**
```javascript
const { user, userProfile, isAuthenticated } = useAuth()
```

### ThemeContext

**File**: `src/context/ThemeContext.jsx`

**Hook**: `useTheme()`

**Returns:**
```javascript
{
  isDarkMode: boolean,
  toggleTheme: () => void
}
```

**Example:**
```javascript
const { isDarkMode, toggleTheme } = useTheme()
```

---

## Components

### Button Component

**File**: `src/components/common/Button.jsx`

**Props:**
- `variant` (string): 'contained' | 'outlined' | 'text'
- `color` (string): 'primary' | 'secondary' | 'error' | 'success'
- `size` (string): 'small' | 'medium' | 'large'
- `loading` (boolean): Show loading state
- `disabled` (boolean): Disable button
- `onClick` (function): Click handler
- `children` (ReactNode): Button text/content

**Example:**
```javascript
<Button variant="contained" loading={isLoading} onClick={handleClick}>
  Click Me
</Button>
```

### Card Component

**File**: `src/components/common/Card.jsx`

**Props:**
- `title` (string): Card title
- `subtitle` (string): Card subtitle
- `loading` (boolean): Show loading state
- `action` (ReactNode): Action component
- `children` (ReactNode): Card content

**Example:**
```javascript
<Card title="Students" loading={false}>
  {/* Content */}
</Card>
```

### Modal Component

**File**: `src/components/common/Modal.jsx`

**Props:**
- `open` (boolean): Open/close state
- `title` (string): Modal title
- `onClose` (function): Close handler
- `onConfirm` (function): Confirm handler
- `actions` (array): Custom actions
- `children` (ReactNode): Modal content

**Example:**
```javascript
<Modal
  open={open}
  title="Add Student"
  onClose={() => setOpen(false)}
  onConfirm={handleConfirm}
>
  {/* Form content */}
</Modal>
```

### DataTable Component

**File**: `src/components/common/DataTable.jsx`

**Props:**
- `columns` (array): Column definitions
- `rows` (array): Table rows
- `loading` (boolean): Loading state
- `selectable` (boolean): Enable row selection
- `onRowClick` (function): Row click handler
- `onSelectionChange` (function): Selection change handler
- `pagination` (object): Pagination config

**Example:**
```javascript
<DataTable
  columns={[
    { id: 'name', label: 'Name' },
    { id: 'email', label: 'Email' }
  ]}
  rows={students}
  loading={false}
/>
```

---

## Utility Functions

**File**: `src/utils/helpers.js`

### formatDate(date)
Format date to DD/MM/YYYY

### formatDateTime(date)
Format date and time

### formatTime(date)
Format time to HH:MM

### calculateAge(birthDate)
Calculate age from birth date

### capitalizeFirstLetter(string)
Capitalize first letter

### slugify(string)
Convert to URL slug

### generateId()
Generate unique ID

### isValidEmail(email)
Validate email format

### isValidPhoneNumber(phone)
Validate phone number

### truncateText(text, length)
Truncate text with ellipsis

### formatCurrency(amount)
Format amount as currency

### formatPercentage(number)
Format as percentage

### getInitials(name)
Get name initials

### delay(ms)
Promise-based delay

### downloadCSV(data, filename)
Download CSV file

### generatePassword(length)
Generate random password

### getGradeFromMarks(marks, totalMarks)
Get grade from marks

### getAttendancePercentage(present, total)
Calculate attendance percentage

---

## Constants

**File**: `src/constants/index.js`

### ROLES
```javascript
{
  SUPER_ADMIN: 'super_admin',
  SCHOOL_ADMIN: 'school_admin',
  TEACHER: 'teacher',
  STUDENT: 'student',
  PARENT: 'parent'
}
```

### ATTENDANCE_STATUS
```javascript
{
  PRESENT: 'present',
  ABSENT: 'absent',
  LATE: 'late',
  LEAVE: 'leave'
}
```

### GENDER
```javascript
{
  MALE: 'male',
  FEMALE: 'female',
  OTHER: 'other'
}
```

### FEE_STATUS
```javascript
{
  PAID: 'paid',
  PENDING: 'pending',
  OVERDUE: 'overdue'
}
```

---

## Error Handling Pattern

All services follow this pattern:

```javascript
{
  success: boolean,
  data: any | null,
  error: string | null
}
```

**Example:**
```javascript
const result = await authService.loginUser(email, password)

if (result.success) {
  // Handle success
  console.log(result.data)
} else {
  // Handle error
  console.error(result.error)
}
```

---

**Last Updated**: June 2026
