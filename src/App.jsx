import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from 'react-query'
import { Toaster } from 'react-hot-toast'
import { ThemeContextProvider } from './context/ThemeContext'
import { AuthContextProvider, useAuth } from './context/AuthContext'
import ProtectedRoute, { PublicRoute } from './routes/ProtectedRoute'
import { ROLES } from './constants'

// Auth Pages
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'

// Dashboards
import SuperAdminDashboard from './pages/superadmin/Dashboard'
import SchoolAdminDashboard from './pages/schooladmin/Dashboard'
import TeacherDashboard from './pages/teacher/Dashboard'
import StudentDashboard from './pages/student/Dashboard'
import ParentDashboard from './pages/parent/Dashboard'

// School Admin Pages
import StudentManagement from './pages/schooladmin/Students'
import AttendanceManagement from './pages/schooladmin/Attendance'

const queryClient = new QueryClient()

// Landing page
const LandingPage = () => {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? (
    <Navigate to="/dashboard" replace />
  ) : (
    <Navigate to="/auth/login" replace />
  )
}

// Unauthorized page
const UnauthorizedPage = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
      <div style={{ textAlign: 'center' }}>
        <h1>403 - Unauthorized</h1>
        <p>You don't have permission to access this resource.</p>
      </div>
    </div>
  )
}

function App() {
  return (
    <Router>
      <QueryClientProvider client={queryClient}>
        <ThemeContextProvider>
          <AuthContextProvider>
            <Routes>
              {/* Auth Routes */}
              <Route
                path="/auth/login"
                element={
                  <PublicRoute>
                    <Login />
                  </PublicRoute>
                }
              />
              <Route
                path="/auth/register"
                element={
                  <PublicRoute>
                    <Register />
                  </PublicRoute>
                }
              />
              <Route
                path="/auth/forgot-password"
                element={
                  <PublicRoute>
                    <ForgotPassword />
                  </PublicRoute>
                }
              />

              {/* Super Admin Routes */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute requiredRoles={[ROLES.SUPER_ADMIN]}>
                    <SuperAdminDashboard />
                  </ProtectedRoute>
                }
              />

              {/* School Admin Routes */}
              <Route
                path="/school/dashboard"
                element={
                  <ProtectedRoute requiredRoles={[ROLES.SCHOOL_ADMIN]}>
                    <SchoolAdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/school/students"
                element={
                  <ProtectedRoute requiredRoles={[ROLES.SCHOOL_ADMIN]}>
                    <StudentManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/school/attendance"
                element={
                  <ProtectedRoute requiredRoles={[ROLES.SCHOOL_ADMIN]}>
                    <AttendanceManagement />
                  </ProtectedRoute>
                }
              />

              {/* Teacher Routes */}
              <Route
                path="/teacher/dashboard"
                element={
                  <ProtectedRoute requiredRoles={[ROLES.TEACHER]}>
                    <TeacherDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Student Routes */}
              <Route
                path="/student/dashboard"
                element={
                  <ProtectedRoute requiredRoles={[ROLES.STUDENT]}>
                    <StudentDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Parent Routes */}
              <Route
                path="/parent/dashboard"
                element={
                  <ProtectedRoute requiredRoles={[ROLES.PARENT]}>
                    <ParentDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Error Routes */}
              <Route path="/unauthorized" element={<UnauthorizedPage />} />

              {/* Default Route */}
              <Route path="/" element={<LandingPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>

            {/* Toast Notifications */}
            <Toaster
              position="top-right"
              reverseOrder={false}
              gutter={8}
              toastOptions={{
                duration: 4000,
              }}
            />
          </AuthContextProvider>
        </ThemeContextProvider>
      </QueryClientProvider>
    </Router>
  )
}

export default App
