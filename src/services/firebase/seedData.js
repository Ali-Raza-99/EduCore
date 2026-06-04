/**
 * SEED DATA - Example data to populate Firestore collections
 * 
 * Instructions:
 * 1. Create a new file in src/services/firebase/seedData.js
 * 2. Copy this data
 * 3. Run in Firebase Console or use this script to populate the database
 */

// 1. Schools Collection
export const schoolsData = [
  {
    name: 'ABC Senior Secondary School',
    logo: 'https://via.placeholder.com/200?text=ABC+School',
    email: 'admin@abcschool.com',
    phone: '9876543210',
    address: '123 Main Street, City',
    createdAt: new Date(),
    plan: 'premium',
    status: 'active',
    students: 250,
    teachers: 18,
  },
  {
    name: 'XYZ International School',
    logo: 'https://via.placeholder.com/200?text=XYZ+School',
    email: 'admin@xyzschool.com',
    phone: '9876543211',
    address: '456 Park Avenue, City',
    createdAt: new Date(),
    plan: 'basic',
    status: 'active',
    students: 180,
    teachers: 14,
  },
]

// 2. Users Collection
export const usersData = [
  {
    uid: 'admin-001',
    schoolId: 'school-001',
    role: 'super_admin',
    name: 'Super Admin',
    email: 'admin@educore.com',
    photoURL: null,
    createdAt: new Date(),
  },
  {
    uid: 'schooladmin-001',
    schoolId: 'school-001',
    role: 'school_admin',
    name: 'ABC School Admin',
    email: 'schooladmin@abcschool.com',
    photoURL: null,
    createdAt: new Date(),
  },
  {
    uid: 'teacher-001',
    schoolId: 'school-001',
    role: 'teacher',
    name: 'John Smith',
    email: 'john@abcschool.com',
    photoURL: null,
    createdAt: new Date(),
    subjects: ['Mathematics', 'Physics'],
    qualifications: ['B.Tech', 'M.Tech'],
    experience: 5,
  },
  {
    uid: 'student-001',
    schoolId: 'school-001',
    role: 'student',
    name: 'Raj Kumar',
    email: 'raj@abcschool.com',
    photoURL: null,
    createdAt: new Date(),
    class: '10',
    section: 'A',
    rollNumber: '001',
  },
  {
    uid: 'parent-001',
    schoolId: 'school-001',
    role: 'parent',
    name: 'Mr. Kumar',
    email: 'parent@abcschool.com',
    photoURL: null,
    createdAt: new Date(),
    children: ['student-001'],
  },
]

// 3. Students Collection
export const studentsData = [
  {
    name: 'Raj Kumar',
    rollNumber: '001',
    class: '10',
    section: 'A',
    gender: 'male',
    dob: '2008-05-15',
    parentName: 'Mr. Kumar',
    parentPhone: '9876543210',
    address: '123 Main Street, City',
    photoURL: 'https://via.placeholder.com/150?text=Raj+Kumar',
    schoolId: 'school-001',
    createdAt: new Date(),
  },
  {
    name: 'Priya Singh',
    rollNumber: '002',
    class: '10',
    section: 'A',
    gender: 'female',
    dob: '2008-03-22',
    parentName: 'Mrs. Singh',
    parentPhone: '9876543211',
    address: '456 Park Avenue, City',
    photoURL: 'https://via.placeholder.com/150?text=Priya+Singh',
    schoolId: 'school-001',
    createdAt: new Date(),
  },
]

// 4. Teachers Collection
export const teachersData = [
  {
    name: 'John Smith',
    email: 'john@abcschool.com',
    phone: '9876543220',
    gender: 'male',
    dob: '1990-08-10',
    qualification: 'B.Tech',
    experience: 5,
    subjects: ['Mathematics', 'Physics'],
    classes: ['10-A', '10-B'],
    photoURL: 'https://via.placeholder.com/150?text=John+Smith',
    salary: 50000,
    schoolId: 'school-001',
    createdAt: new Date(),
  },
  {
    name: 'Sarah Johnson',
    email: 'sarah@abcschool.com',
    phone: '9876543221',
    gender: 'female',
    dob: '1992-12-05',
    qualification: 'M.A.',
    experience: 3,
    subjects: ['English', 'History'],
    classes: ['10-A', '9-B'],
    photoURL: 'https://via.placeholder.com/150?text=Sarah+Johnson',
    salary: 45000,
    schoolId: 'school-001',
    createdAt: new Date(),
  },
]

// 5. Classes Collection
export const classesData = [
  {
    name: '10-A',
    classLevel: '10',
    section: 'A',
    classTeacher: 'John Smith',
    studentCount: 45,
    capacity: 50,
    schoolId: 'school-001',
    createdAt: new Date(),
  },
  {
    name: '10-B',
    classLevel: '10',
    section: 'B',
    classTeacher: 'Sarah Johnson',
    studentCount: 42,
    capacity: 50,
    schoolId: 'school-001',
    createdAt: new Date(),
  },
]

// 6. Subjects Collection
export const subjectsData = [
  {
    name: 'Mathematics',
    code: 'MATH-01',
    teacher: 'John Smith',
    class: '10-A',
    credits: 4,
    schoolId: 'school-001',
    createdAt: new Date(),
  },
  {
    name: 'Physics',
    code: 'PHY-01',
    teacher: 'John Smith',
    class: '10-A',
    credits: 4,
    schoolId: 'school-001',
    createdAt: new Date(),
  },
  {
    name: 'English',
    code: 'ENG-01',
    teacher: 'Sarah Johnson',
    class: '10-A',
    credits: 3,
    schoolId: 'school-001',
    createdAt: new Date(),
  },
]

// 7. Attendance Collection
export const attendanceData = [
  {
    studentId: 'student-001',
    date: '2024-01-15',
    status: 'present',
    class: '10-A',
    schoolId: 'school-001',
    createdAt: new Date(),
  },
  {
    studentId: 'student-001',
    date: '2024-01-16',
    status: 'absent',
    class: '10-A',
    schoolId: 'school-001',
    createdAt: new Date(),
  },
]

// 8. Results Collection
export const resultsData = [
  {
    studentId: 'student-001',
    examName: 'Mid Term Exam 2024',
    marks: 85,
    totalMarks: 100,
    subject: 'Mathematics',
    grade: 'A',
    class: '10-A',
    schoolId: 'school-001',
    createdAt: new Date(),
  },
  {
    studentId: 'student-001',
    examName: 'Mid Term Exam 2024',
    marks: 78,
    totalMarks: 100,
    subject: 'Physics',
    grade: 'B+',
    class: '10-A',
    schoolId: 'school-001',
    createdAt: new Date(),
  },
]

// 9. Fees Collection
export const feesData = [
  {
    studentId: 'student-001',
    month: '2024-01',
    amount: 5000,
    status: 'paid',
    dueDate: '2024-01-10',
    paidDate: '2024-01-08',
    description: 'Monthly tuition fee',
    schoolId: 'school-001',
    createdAt: new Date(),
  },
  {
    studentId: 'student-001',
    month: '2024-02',
    amount: 5000,
    status: 'pending',
    dueDate: '2024-02-10',
    description: 'Monthly tuition fee',
    schoolId: 'school-001',
    createdAt: new Date(),
  },
]

// 10. Announcements Collection
export const announcementsData = [
  {
    title: 'Annual Sports Day',
    content: 'Annual sports day will be held on 15th February 2024',
    date: '2024-02-15',
    type: 'event',
    schoolId: 'school-001',
    createdAt: new Date(),
    createdBy: 'schooladmin-001',
  },
  {
    title: 'School Holiday',
    content: 'School will remain closed on Republic Day',
    date: '2024-01-26',
    type: 'holiday',
    schoolId: 'school-001',
    createdAt: new Date(),
    createdBy: 'schooladmin-001',
  },
]

// 11. Timetable Collection
export const timetableData = [
  {
    class: '10-A',
    day: 'Monday',
    periods: [
      { period: 1, time: '09:00-09:45', subject: 'English', teacher: 'Sarah Johnson' },
      { period: 2, time: '09:45-10:30', subject: 'Mathematics', teacher: 'John Smith' },
      { period: 3, time: '10:45-11:30', subject: 'Physics', teacher: 'John Smith' },
      { period: 4, time: '11:30-12:15', subject: 'Chemistry', teacher: 'Alex Brown' },
    ],
    schoolId: 'school-001',
    createdAt: new Date(),
  },
]

// 12. Assignments Collection
export const assignmentsData = [
  {
    title: 'Chapter 5 Exercises',
    description: 'Complete all exercises from Chapter 5 of Mathematics textbook',
    subject: 'Mathematics',
    class: '10-A',
    teacher: 'John Smith',
    dueDate: '2024-01-20',
    attachments: [],
    schoolId: 'school-001',
    createdAt: new Date(),
  },
]

/**
 * HOW TO USE THIS SEED DATA:
 * 
 * Option 1: Use Firebase Console
 * 1. Go to Firebase Console
 * 2. Navigate to Firestore Database
 * 3. Create collections manually
 * 4. Add documents using the provided data
 * 
 * Option 2: Use Firebase Admin SDK
 * import { initializeApp, cert } from 'firebase-admin/app';
 * import { getFirestore } from 'firebase-admin/firestore';
 * import * as seedData from './seedData';
 * 
 * const db = getFirestore();
 * 
 * // Add schools
 * seedData.schoolsData.forEach(school => {
 *   db.collection('schools').doc('school-001').set(school);
 * });
 * 
 * // Add other data similarly
 * 
 * Option 3: Modify .env and run import script
 * Create a script that imports this data when app initializes
 */
