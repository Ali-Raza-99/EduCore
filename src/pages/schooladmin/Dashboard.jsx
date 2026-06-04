import React from 'react'
import {
  Box,
  Grid,
  Typography,
  useTheme,
  Card,
  CardContent,
  LinearProgress,
} from '@mui/material'
import * as MuiIcons from '@mui/icons-material'
import { motion } from 'framer-motion'
import MainLayout from '../../components/layouts/MainLayout'
import { useAuth } from '../../context/AuthContext'
import { SCHOOL_ADMIN_MENU } from '../../constants'

const MotionCard = motion(Card)

const StatCard = ({ title, value, subtitle, icon: Icon, color, progress }) => {
  const theme = useTheme()
  
  return (
    <MotionCard
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      sx={{
        borderRadius: '12px',
        background: `linear-gradient(135deg, ${color}20 0%, ${color}10 100%)`,
        borderLeft: `4px solid ${color}`,
      }}
    >
      <CardContent sx={{ py: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box>
            <Typography color="textSecondary" sx={{ fontSize: '0.875rem', mb: 0.5 }}>
              {title}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
              {value}
            </Typography>
            {subtitle && (
              <Typography color="textSecondary" sx={{ fontSize: '0.75rem' }}>
                {subtitle}
              </Typography>
            )}
          </Box>
          <Box
            sx={{
              p: 1.5,
              borderRadius: '8px',
              backgroundColor: `${color}20`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: color,
            }}
          >
            <Icon />
          </Box>
        </Box>
        {progress && (
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography sx={{ fontSize: '0.75rem' }}>Progress</Typography>
              <Typography sx={{ fontSize: '0.75rem', fontWeight: 600 }}>{progress}%</Typography>
            </Box>
            <LinearProgress variant="determinate" value={progress} />
          </Box>
        )}
      </CardContent>
    </MotionCard>
  )
}

export const SchoolAdminDashboard = () => {
  const theme = useTheme()
  const { userProfile } = useAuth()

  const stats = [
    {
      title: 'Total Students',
      value: '250',
      subtitle: 'Active students',
      icon: MuiIcons.People,
      color: theme.palette.primary.main,
    },
    {
      title: 'Total Teachers',
      value: '18',
      subtitle: 'Teaching staff',
      icon: MuiIcons.Person,
      color: theme.palette.secondary.main,
    },
    {
      title: 'Attendance Rate',
      value: '92%',
      subtitle: 'Today',
      icon: MuiIcons.EventAvailable,
      color: theme.palette.success.main,
      progress: 92,
    },
    {
      title: 'Pending Fees',
      value: '₹45,000',
      subtitle: '12 students',
      icon: MuiIcons.Payment,
      color: theme.palette.warning.main,
    },
  ]

  return (
    <MainLayout menuItems={SCHOOL_ADMIN_MENU} user={userProfile}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
          School Dashboard 🏫
        </Typography>
        <Typography color="textSecondary">
          Monitor your school's performance and activities
        </Typography>
      </Box>

      {/* Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <StatCard {...stat} />
          </Grid>
        ))}
      </Grid>

      {/* Dashboard Sections */}
      <Grid container spacing={3}>
        {/* Student Growth */}
        <Grid item xs={12} md={6}>
          <MotionCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            sx={{ borderRadius: '12px' }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                📈 Student Growth
              </Typography>
              <Box sx={{ height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography color="textSecondary">Chart will be displayed here</Typography>
              </Box>
            </CardContent>
          </MotionCard>
        </Grid>

        {/* Attendance Analytics */}
        <Grid item xs={12} md={6}>
          <MotionCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            sx={{ borderRadius: '12px' }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                📊 Attendance Analytics
              </Typography>
              <Box sx={{ height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography color="textSecondary">Chart will be displayed here</Typography>
              </Box>
            </CardContent>
          </MotionCard>
        </Grid>

        {/* Fee Collection */}
        <Grid item xs={12}>
          <MotionCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            sx={{ borderRadius: '12px' }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                💰 Fee Collection Analytics
              </Typography>
              <Box sx={{ height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography color="textSecondary">Chart will be displayed here</Typography>
              </Box>
            </CardContent>
          </MotionCard>
        </Grid>
      </Grid>
    </MainLayout>
  )
}

export default SchoolAdminDashboard
