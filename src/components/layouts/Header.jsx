import React, { useState } from 'react'
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Menu,
  MenuItem,
  useTheme,
  useMediaQuery,
  Badge,
  Tooltip,
} from '@mui/material'
import * as MuiIcons from '@mui/icons-material'
import { useTheme as useCustomTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

export const Header = ({ onSidebarToggle, user }) => {
  const theme = useTheme()
  const { isDarkMode, toggleTheme } = useCustomTheme()
  const { logoutUser } = useAuth()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const [anchorEl, setAnchorEl] = useState(null)
  const [notificationAnchor, setNotificationAnchor] = useState(null)

  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget)
  const handleMenuClose = () => setAnchorEl(null)

  const handleNotificationOpen = (e) => setNotificationAnchor(e.currentTarget)
  const handleNotificationClose = () => setNotificationAnchor(null)

  const handleLogout = async () => {
    try {
      await logoutUser()
      handleMenuClose()
      window.location.href = '/'
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: theme.palette.background.paper,
        color: theme.palette.text.primary,
        boxShadow: theme.shadows[2],
        borderBottom: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', px: 2 }}>
        {/* Left Side */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {isMobile && (
            <IconButton onClick={onSidebarToggle} color="inherit">
              <MuiIcons.Menu />
            </IconButton>
          )}
        </Box>

        {/* Right Side */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* Notifications */}
          <Tooltip title="Notifications">
            <IconButton onClick={handleNotificationOpen} color="inherit">
              <Badge badgeContent={3} color="error">
                <MuiIcons.Notifications />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* Notification Menu */}
          <Menu
            anchorEl={notificationAnchor}
            open={Boolean(notificationAnchor)}
            onClose={handleNotificationClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          >
            <MenuItem onClick={handleNotificationClose}>New student registered</MenuItem>
            <MenuItem onClick={handleNotificationClose}>Fee payment reminder</MenuItem>
            <MenuItem onClick={handleNotificationClose}>System update available</MenuItem>
          </Menu>

          {/* Theme Toggle */}
          <Tooltip title={isDarkMode ? 'Light Mode' : 'Dark Mode'}>
            <IconButton onClick={toggleTheme} color="inherit">
              {isDarkMode ? <MuiIcons.Light /> : <MuiIcons.DarkMode />}
            </IconButton>
          </Tooltip>

          {/* User Menu */}
          <Tooltip title="Account">
            <IconButton onClick={handleMenuOpen} color="inherit">
              <MuiIcons.AccountCircle />
            </IconButton>
          </Tooltip>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          >
            <MenuItem disabled sx={{ py: 1.5 }}>
              <Box>
                <Box sx={{ fontWeight: 600, fontSize: '0.9rem' }}>{user?.name || 'User'}</Box>
                <Box sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>
                  {user?.role || 'N/A'}
                </Box>
              </Box>
            </MenuItem>
            <MenuItem>
              <MuiIcons.Person sx={{ mr: 1 }} />
              Profile
            </MenuItem>
            <MenuItem>
              <MuiIcons.Settings sx={{ mr: 1 }} />
              Settings
            </MenuItem>
            <MenuItem>
              <MuiIcons.Help sx={{ mr: 1 }} />
              Help
            </MenuItem>
            <MenuItem onClick={handleLogout}>
              <MuiIcons.Logout sx={{ mr: 1, color: 'error.main' }} />
              <span style={{ color: 'inherit' }}>Logout</span>
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Header
