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

export const ForgotPassword = () => {
  const theme = useTheme()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!email) {
      setError('Please enter your email')
      return
    }

    setLoading(true)

    try {
      const result = await authService.sendPasswordReset(email)

      if (result.success) {
        setSuccess(true)
        toast.success('Password reset email sent!')
        setTimeout(() => {
          navigate('/auth/login')
        }, 3000)
      } else {
        setError(result.error || 'Failed to send reset email')
        toast.error(result.error || 'Failed to send reset email')
      }
    } catch (err) {
      setError(err.message)
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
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
              textAlign: 'center',
            }}
          >
            <Box sx={{ fontSize: '4rem', mb: 2 }}>✓</Box>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
              Email Sent Successfully
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
              Please check your email for password reset instructions. Redirecting to login...
            </Typography>
          </MotionPaper>
        </MotionContainer>
      </Box>
    )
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
            <Box sx={{ fontSize: '3rem', mb: 1 }}>🔐</Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
              Forgot Password
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Enter your email to receive reset instructions
            </Typography>
          </Box>

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField
              type="email"
              label="Email"
              fullWidth
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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

            <Button
              type="submit"
              variant="contained"
              fullWidth
              loading={loading}
              sx={{ py: 1.5, fontSize: '1rem', fontWeight: 600 }}
            >
              Send Reset Email
            </Button>
          </Box>

          {/* Links */}
          <Box sx={{ mt: 3, textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <Link
              component={RouterLink}
              to="/auth/login"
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
              Back to Login
            </Link>
          </Box>
        </MotionPaper>
      </MotionContainer>
    </Box>
  )
}

export default ForgotPassword
