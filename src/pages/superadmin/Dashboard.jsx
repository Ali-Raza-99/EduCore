import React, { useState, useEffect } from 'react'
import {
  Box,
  Grid,
  Typography,
  useTheme,
  Card,
  CardContent,
} from '@mui/material'
import * as MuiIcons from '@mui/icons-material'
import { motion } from 'framer-motion'
import MainLayout from '../../components/layouts/MainLayout'
import { useAuth } from '../../context/AuthContext'
import { ADMIN_MENU } from '../../constants'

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

export const SuperAdminDashboard = () => {
  const theme = useTheme()
  const { userProfile } = useAuth()

  const stats = [
    {
      title: 'Total Schools',
      value: '24',
      icon: MuiIcons.School,
      color: theme.palette.primary.main,
    },
    {
      title: 'Total Students',
      value: '5,240',
      icon: MuiIcons.People,
      color: theme.palette.secondary.main,
    },
    {
      title: 'Total Teachers',
      value: '320',
      icon: MuiIcons.Person,
      color: theme.palette.success.main,
    },
    {
      title: 'Active Schools',
      value: '22',
      icon: MuiIcons.CheckCircle,
      color: theme.palette.info.main,
    },
  ]

  return (
    <MainLayout menuItems={ADMIN_MENU} user={userProfile}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
          Welcome back, {userProfile?.name}! 👋
        </Typography>
        <Typography color="textSecondary">
          Here's your school system overview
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

      {/* Charts Section */}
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
                Revenue Overview
              </Typography>
              <Box sx={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography color="textSecondary">Chart component will be added here</Typography>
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
                System Analytics
              </Typography>
              <Box sx={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography color="textSecondary">Chart component will be added here</Typography>
              </Box>
            </CardContent>
          </MotionCard>
        </Grid>
      </Grid>
    </MainLayout>
  )
}

export default SuperAdminDashboard
