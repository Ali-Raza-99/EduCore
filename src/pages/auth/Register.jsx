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
  MenuItem,
  FormControl,
  InputLabel,
  Select,
} from '@mui/material'
import { useNavigate, Link as RouterLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import * as MuiIcons from '@mui/icons-material'
import { authService } from '../../services/firebase/auth'
import { ROLES } from '../../constants'
import Button from '../../components/common/Button'
import toast from 'react-hot-toast'

const MotionContainer = motion(Container)
const MotionPaper = motion(Paper)

export const Register = () => {
  const theme = useTheme()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    schoolName: '',
    role: ROLES.SCHOOL_ADMIN,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const validateForm = () => {
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword || !formData.schoolName) {
      setError('Please fill in all fields')
      return false
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return false
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return false
    }

    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      const result = await authService.registerUser(formData.email, formData.password, {
        name: formData.name,
        role: formData.role,
        schoolId: null, // Will be set during school creation
      })

      if (result.success) {
        toast.success('Registration successful!')
        navigate('/auth/login')
      } else {
        setError(result.error || 'Registration failed')
        toast.error(result.error || 'Registration failed')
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
              Create Your School Account
            </Typography>
          </Box>

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {/* Register Form */}
          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField
              name="name"
              type="text"
              label="Full Name"
              fullWidth
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              disabled={loading}
            />

            <TextField
              name="email"
              type="email"
              label="Email"
              fullWidth
              value={formData.email}
              onChange={handleChange}
              placeholder="admin@school.com"
              disabled={loading}
            />

            <TextField
              name="schoolName"
              type="text"
              label="School Name"
              fullWidth
              value={formData.schoolName}
              onChange={handleChange}
              placeholder="ABC School"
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

            <TextField
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              label="Confirm Password"
              fullWidth
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <MuiIcons.IconButton
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      edge="end"
                    >
                      {showConfirmPassword ? <MuiIcons.VisibilityOff /> : <MuiIcons.Visibility />}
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
              Register
            </Button>
          </Box>

          {/* Links */}
          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', fontSize: '0.9rem' }}>
              <Typography variant="body2">Already have an account?</Typography>
              <Link
                component={RouterLink}
                to="/auth/login"
                sx={{
                  color: theme.palette.primary.main,
                  textDecoration: 'none',
                  fontWeight: 600,
                  '&:hover': {
                    textDecoration: 'underline',
                  },
                }}
              >
                Login
              </Link>
            </Box>
          </Box>
        </MotionPaper>
      </MotionContainer>
    </Box>
  )
}

export default Register
