// User Roles
export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  SCHOOL_ADMIN: 'school_admin',
  TEACHER: 'teacher',
  STUDENT: 'student',
  PARENT: 'parent',
}

// Attendance Status
export const ATTENDANCE_STATUS = {
  PRESENT: 'present',
  ABSENT: 'absent',
  LEAVE: 'leave',
  LATE: 'late',
}

// Fee Status
export const FEE_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  OVERDUE: 'overdue',
  PARTIAL: 'partial',
}

// Gender
export const GENDER = {
  MALE: 'male',
  FEMALE: 'female',
  OTHER: 'other',
}

// Grade Scale
export const GRADES = ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F']

// Plan Types
export const PLAN_TYPES = {
  FREE: 'free',
  BASIC: 'basic',
  PREMIUM: 'premium',
  ENTERPRISE: 'enterprise',
}

// School Status
export const SCHOOL_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  SUSPENDED: 'suspended',
}

// Navigation Menu Items
export const ADMIN_MENU = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: 'dashboard' },
  { label: 'Schools', path: '/admin/schools', icon: 'school' },
  { label: 'Users', path: '/admin/users', icon: 'people' },
  { label: 'Plans', path: '/admin/plans', icon: 'subscriptions' },
  { label: 'Analytics', path: '/admin/analytics', icon: 'analytics' },
  { label: 'Settings', path: '/admin/settings', icon: 'settings' },
]

export const SCHOOL_ADMIN_MENU = [
  { label: 'Dashboard', path: '/school/dashboard', icon: 'dashboard' },
  { label: 'Students', path: '/school/students', icon: 'people' },
  { label: 'Teachers', path: '/school/teachers', icon: 'person' },
  { label: 'Classes', path: '/school/classes', icon: 'class' },
  { label: 'Subjects', path: '/school/subjects', icon: 'subject' },
  { label: 'Attendance', path: '/school/attendance', icon: 'event_available' },
  { label: 'Results', path: '/school/results', icon: 'grade' },
  { label: 'Fees', path: '/school/fees', icon: 'payment' },
  { label: 'Timetable', path: '/school/timetable', icon: 'schedule' },
  { label: 'Announcements', path: '/school/announcements', icon: 'notifications' },
  { label: 'Reports', path: '/school/reports', icon: 'assessment' },
  { label: 'Settings', path: '/school/settings', icon: 'settings' },
]

export const TEACHER_MENU = [
  { label: 'Dashboard', path: '/teacher/dashboard', icon: 'dashboard' },
  { label: 'My Classes', path: '/teacher/classes', icon: 'class' },
  { label: 'My Subjects', path: '/teacher/subjects', icon: 'subject' },
  { label: 'Attendance', path: '/teacher/attendance', icon: 'event_available' },
  { label: 'Results', path: '/teacher/results', icon: 'grade' },
  { label: 'Assignments', path: '/teacher/assignments', icon: 'assignment' },
  { label: 'Announcements', path: '/teacher/announcements', icon: 'notifications' },
  { label: 'Timetable', path: '/teacher/timetable', icon: 'schedule' },
]

export const STUDENT_MENU = [
  { label: 'Dashboard', path: '/student/dashboard', icon: 'dashboard' },
  { label: 'My Subjects', path: '/student/subjects', icon: 'subject' },
  { label: 'Attendance', path: '/student/attendance', icon: 'event_available' },
  { label: 'Results', path: '/student/results', icon: 'grade' },
  { label: 'Assignments', path: '/student/assignments', icon: 'assignment' },
  { label: 'Announcements', path: '/student/announcements', icon: 'notifications' },
  { label: 'Timetable', path: '/student/timetable', icon: 'schedule' },
  { label: 'Fees', path: '/student/fees', icon: 'payment' },
]

// API Endpoints
export const API_ENDPOINTS = {
  STUDENTS: '/students',
  TEACHERS: '/teachers',
  CLASSES: '/classes',
  SUBJECTS: '/subjects',
  ATTENDANCE: '/attendance',
  RESULTS: '/results',
  FEES: '/fees',
  ANNOUNCEMENTS: '/announcements',
  SCHOOLS: '/schools',
  USERS: '/users',
}

// Firestore Collections
export const COLLECTIONS = {
  SCHOOLS: 'schools',
  USERS: 'users',
  STUDENTS: 'students',
  TEACHERS: 'teachers',
  CLASSES: 'classes',
  SUBJECTS: 'subjects',
  ATTENDANCE: 'attendance',
  RESULTS: 'results',
  FEES: 'fees',
  ANNOUNCEMENTS: 'announcements',
  TIMETABLE: 'timetable',
  ASSIGNMENTS: 'assignments',
}

// Error Messages
export const ERROR_MESSAGES = {
  UNAUTHORIZED: 'You are not authorized to access this resource',
  NOT_FOUND: 'The requested resource was not found',
  INTERNAL_ERROR: 'An internal server error occurred',
  VALIDATION_ERROR: 'Please check your input and try again',
  NETWORK_ERROR: 'Network error. Please check your connection',
  FIREBASE_ERROR: 'Firebase error occurred',
}

// Success Messages
export const SUCCESS_MESSAGES = {
  CREATED: 'Record created successfully',
  UPDATED: 'Record updated successfully',
  DELETED: 'Record deleted successfully',
  LOGGED_IN: 'Logged in successfully',
  LOGGED_OUT: 'Logged out successfully',
  PASSWORD_RESET: 'Password reset email sent successfully',
}
