import React, { useState } from 'react'
import {
  Box,
  Container,
  TextField,
  Typography,
  Link,
  Paper,
  useTheme,
  Alert,
  InputAdornment,
} from '@mui/material'
import { useNavigate, Link as RouterLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import * as MuiIcons from '@mui/icons-material'
import { authService } from '../../services/firebase/auth'
import Button from '../../components/common/Button'
import toast from 'react-hot-toast'

const MotionContainer = motion(Container)
const MotionPaper = motion(Paper)

export const Login = () => {
  const theme = useTheme()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!formData.email || !formData.password) {
      setError('Please fill in all fields')
      setLoading(false)
      return
    }

    try {
      const result = await authService.loginUser(formData.email, formData.password)
      
      if (result.success) {
        toast.success('Login successful!')
        // The router will handle redirect based on user role through AuthContext
        navigate('/dashboard')
      } else {
        setError(result.error || 'Login failed')
        toast.error(result.error || 'Login failed')
      }
    } catch (err) {
      setError(err.message)
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
        py: 4,
      }}
    >
      <MotionContainer
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        maxWidth="sm"
      >
        <MotionPaper
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          sx={{
            p: 4,
            borderRadius: '16px',
            backdropFilter: 'blur(10px)',
            backgroundColor: theme.palette.background.paper,
            boxShadow: theme.shadows[10],
          }}
        >
          {/* Header */}
          <Box sx={{ mb: 4, textAlign: 'center' }}>
            <Box sx={{ fontSize: '3rem', mb: 1 }}>🎓</Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
              EduCore
            </Typography>
            <Typography variant="body2" color="textSecondary">
              School Management System
            </Typography>
          </Box>

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {/* Login Form */}
          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField
              name="email"
              type="email"
              label="Email"
              fullWidth
              value={formData.email}
              onChange={handleChange}
              placeholder="admin@educore.com"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <MuiIcons.Email sx={{ color: theme.palette.primary.main }} />
                  </InputAdornment>
                ),
              }}
              disabled={loading}
            />

            <TextField
              name="password"
              type={showPassword ? 'text' : 'password'}
              label="Password"
              fullWidth
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <MuiIcons.Lock sx={{ color: theme.palette.primary.main }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <MuiIcons.IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <MuiIcons.VisibilityOff /> : <MuiIcons.Visibility />}
                    </MuiIcons.IconButton>
                  </InputAdornment>
                ),
              }}
              disabled={loading}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              loading={loading}
              sx={{ py: 1.5, fontSize: '1rem', fontWeight: 600 }}
            >
              Login
            </Button>
          </Box>

          {/* Links */}
          <Box sx={{ mt: 3, textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <Link
              component={RouterLink}
              to="/auth/forgot-password"
              sx={{
                color: theme.palette.primary.main,
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: 500,
                '&:hover': {
                  textDecoration: 'underline',
                },
              }}
            >
              Forgot Password?
            </Link>

            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', fontSize: '0.9rem' }}>
              <Typography variant="body2">Don't have an account?</Typography>
              <Link
                component={RouterLink}
                to="/auth/register"
                sx={{
                  color: theme.palette.primary.main,
                  textDecoration: 'none',
                  fontWeight: 600,
                  '&:hover': {
                    textDecoration: 'underline',
                  },
                }}
              >
                Register
              </Link>
            </Box>
          </Box>

          {/* Demo Credentials */}
          <Box sx={{ mt: 4, pt: 3, borderTop: `1px solid ${theme.palette.divider}` }}>
            <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 1.5 }}>
              Demo Credentials:
            </Typography>
            <Box sx={{ fontSize: '0.8rem', color: 'text.secondary', fontFamily: 'monospace' }}>
              <Box>Email: admin@educore.com</Box>
              <Box>Password: Admin@123</Box>
            </Box>
          </Box>
        </MotionPaper>
      </MotionContainer>
    </Box>
  )
}

export default Login
