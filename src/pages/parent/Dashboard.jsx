import React from 'react'
import { Box, Grid, Typography, useTheme, Card, CardContent } from '@mui/material'
import * as MuiIcons from '@mui/icons-material'
import { motion } from 'framer-motion'
import MainLayout from '../../components/layouts/MainLayout'
import { useAuth } from '../../context/AuthContext'

const MotionCard = motion(Card)

const StatCard = ({ title, value, icon: Icon, color }) => {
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
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography color="textSecondary" sx={{ fontSize: '0.875rem', mb: 1 }}>
              {title}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {value}
            </Typography>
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
      </CardContent>
    </MotionCard>
  )
}

const parentMenu = [
  { label: 'Dashboard', path: '/parent/dashboard', icon: 'dashboard' },
  { label: 'My Children', path: '/parent/children', icon: 'people' },
  { label: 'Attendance', path: '/parent/attendance', icon: 'event_available' },
  { label: 'Results', path: '/parent/results', icon: 'grade' },
  { label: 'Fees', path: '/parent/fees', icon: 'payment' },
  { label: 'Announcements', path: '/parent/announcements', icon: 'notifications' },
]

export const ParentDashboard = () => {
  const theme = useTheme()
  const { userProfile } = useAuth()

  const stats = [
    {
      title: 'Children in School',
      value: '2',
      icon: MuiIcons.Family,
      color: theme.palette.primary.main,
    },
    {
      title: 'Avg Attendance',
      value: '90%',
      icon: MuiIcons.EventAvailable,
      color: theme.palette.secondary.main,
    },
    {
      title: 'Pending Fees',
      value: '₹5,000',
      icon: MuiIcons.Payment,
      color: theme.palette.warning.main,
    },
    {
      title: 'Avg Score',
      value: '87',
      icon: MuiIcons.Grade,
      color: theme.palette.success.main,
    },
  ]

  return (
    <MainLayout menuItems={parentMenu} user={userProfile}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
          Parent Dashboard 👨‍👩‍👧‍👦
        </Typography>
        <Typography color="textSecondary">
          Monitor your children's progress
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <StatCard {...stat} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <MotionCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            sx={{ borderRadius: '12px' }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Children's Attendance
              </Typography>
              <Box sx={{ height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography color="textSecondary">Attendance overview will be here</Typography>
              </Box>
            </CardContent>
          </MotionCard>
        </Grid>

        <Grid item xs={12} md={6}>
          <MotionCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            sx={{ borderRadius: '12px' }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Latest Results
              </Typography>
              <Box sx={{ height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography color="textSecondary">Recent results will be here</Typography>
              </Box>
            </CardContent>
          </MotionCard>
        </Grid>
      </Grid>
    </MainLayout>
  )
}

export default ParentDashboard
