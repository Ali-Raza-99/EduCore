import React from 'react'
import { Box, Grid, Typography, useTheme, Card, CardContent } from '@mui/material'
import * as MuiIcons from '@mui/icons-material'
import { motion } from 'framer-motion'
import MainLayout from '../../components/layouts/MainLayout'
import { useAuth } from '../../context/AuthContext'
import { STUDENT_MENU } from '../../constants'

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

export const StudentDashboard = () => {
  const theme = useTheme()
  const { userProfile } = useAuth()

  const stats = [
    {
      title: 'My Attendance',
      value: '92%',
      icon: MuiIcons.EventAvailable,
      color: theme.palette.primary.main,
    },
    {
      title: 'Subjects',
      value: '6',
      icon: MuiIcons.Subject,
      color: theme.palette.secondary.main,
    },
    {
      title: 'Pending Assignments',
      value: '3',
      icon: MuiIcons.Assignment,
      color: theme.palette.warning.main,
    },
    {
      title: 'Average Score',
      value: '85',
      icon: MuiIcons.Grade,
      color: theme.palette.success.main,
    },
  ]

  return (
    <MainLayout menuItems={STUDENT_MENU} user={userProfile}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
          Student Dashboard 📚
        </Typography>
        <Typography color="textSecondary">
          Track your academic progress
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
                Upcoming Exams
              </Typography>
              <Box sx={{ height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography color="textSecondary">Exam schedule will be here</Typography>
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
                Recent Results
              </Typography>
              <Box sx={{ height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography color="textSecondary">Results list will be here</Typography>
              </Box>
            </CardContent>
          </MotionCard>
        </Grid>
      </Grid>
    </MainLayout>
  )
}

export default StudentDashboard
