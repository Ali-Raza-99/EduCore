import React, { useState } from 'react'
import { Box, useTheme, useMediaQuery } from '@mui/material'
import Sidebar from './Sidebar'
import Header from './Header'
import { motion } from 'framer-motion'

const MotionBox = motion(Box)

export const MainLayout = ({
  children,
  menuItems = [],
  user,
  onLogout,
}) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile)

  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        backgroundColor: theme.palette.background.default,
      }}
    >
      {/* Sidebar */}
      <Sidebar
        menuItems={menuItems}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        user={user}
        onLogout={onLogout}
        variant={isMobile ? 'temporary' : 'permanent'}
      />

      {/* Main Content */}
      <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Header */}
        <Header
          onSidebarToggle={() => setSidebarOpen(!sidebarOpen)}
          user={user}
        />

        {/* Page Content */}
        <MotionBox
          component="main"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          sx={{
            flex: 1,
            p: { xs: 2, md: 3 },
            overflowY: 'auto',
          }}
        >
          {children}
        </MotionBox>
      </Box>
    </Box>
  )
}

export default MainLayout
