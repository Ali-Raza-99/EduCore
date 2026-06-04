import React from 'react'
import { Navigate } from 'react-router-dom'
import { Box, CircularProgress } from '@mui/material'
import { useAuth } from '../context/AuthContext'
import { ROLES } from '../constants'

export const ProtectedRoute = ({ children, requiredRoles = [] }) => {
  const { isAuthenticated, userProfile, loading } = useAuth()

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
        }}
      >
        <CircularProgress />
      </Box>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />
  }

  if (requiredRoles.length > 0 && !requiredRoles.includes(userProfile?.role)) {
    return <Navigate to="/unauthorized" replace />
  }

  return children
}

export const PublicRoute = ({ children }) => {
  const { isAuthenticated, userProfile, loading } = useAuth()

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
        }}
      >
        <CircularProgress />
      </Box>
    )
  }

  if (isAuthenticated) {
    // Redirect to appropriate dashboard based on role
    switch (userProfile?.role) {
      case ROLES.SUPER_ADMIN:
        return <Navigate to="/admin/dashboard" replace />
      case ROLES.SCHOOL_ADMIN:
        return <Navigate to="/school/dashboard" replace />
      case ROLES.TEACHER:
        return <Navigate to="/teacher/dashboard" replace />
      case ROLES.STUDENT:
        return <Navigate to="/student/dashboard" replace />
      case ROLES.PARENT:
        return <Navigate to="/parent/dashboard" replace />
      default:
        return <Navigate to="/" replace />
    }
  }

  return children
}

export default ProtectedRoute
