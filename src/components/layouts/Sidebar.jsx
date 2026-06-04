import React from 'react'
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  useTheme,
  useMediaQuery,
  IconButton,
  Collapse,
} from '@mui/material'
import * as MuiIcons from '@mui/icons-material'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import { useState } from 'react'

export const Sidebar = ({
  menuItems = [],
  onClose,
  open = true,
  variant = 'permanent',
  user,
  onLogout,
}) => {
  const theme = useTheme()
  const location = useLocation()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [expandedItems, setExpandedItems] = useState({})

  const getIcon = (iconName) => {
    const Icon = MuiIcons[`${iconName.charAt(0).toUpperCase() + iconName.slice(1)}`]
    return Icon ? <Icon /> : <MuiIcons.Dashboard />
  }

  const handleToggle = (index) => {
    setExpandedItems(prev => ({
      ...prev,
      [index]: !prev[index],
    }))
  }

  const sidebarContent = (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: theme.palette.background.paper,
      }}
    >
      {/* Logo Section */}
      <Box sx={{ p: 3, textAlign: 'center', borderBottom: `1px solid ${theme.palette.divider}` }}>
        <Box
          sx={{
            fontSize: '1.5rem',
            fontWeight: 700,
            color: theme.palette.primary.main,
          }}
        >
          🎓 EduCore
        </Box>
        <Box sx={{ fontSize: '0.75rem', color: 'text.secondary', mt: 0.5 }}>
          School Management
        </Box>
      </Box>

      {/* Menu Items */}
      <List sx={{ flex: 1, py: 2, overflowY: 'auto' }}>
        {menuItems.map((item, index) => {
          const isActive = location.pathname === item.path
          const isExpanded = expandedItems[index]

          return (
            <Box key={index}>
              <ListItemButton
                component={item.submenu ? 'button' : RouterLink}
                to={item.path}
                onClick={() => item.submenu && handleToggle(index)}
                selected={isActive}
                sx={{
                  mx: 1,
                  mb: 0.5,
                  borderRadius: '8px',
                  color: isActive ? theme.palette.primary.main : 'text.primary',
                  backgroundColor: isActive ? theme.palette.action.selected : 'transparent',
                  '&:hover': {
                    backgroundColor: theme.palette.action.hover,
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 40,
                    color: isActive ? theme.palette.primary.main : 'inherit',
                  }}
                >
                  {getIcon(item.icon)}
                </ListItemIcon>
                <ListItemText primary={item.label} />
                {item.submenu && (
                  <MuiIcons.ExpandMore
                    sx={{
                      transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s',
                    }}
                  />
                )}
              </ListItemButton>

              {item.submenu && (
                <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding>
                    {item.submenu.map((subitem, subindex) => (
                      <ListItemButton
                        key={subindex}
                        component={RouterLink}
                        to={subitem.path}
                        selected={location.pathname === subitem.path}
                        sx={{
                          pl: 4,
                          mx: 1,
                          mb: 0.3,
                          borderRadius: '8px',
                          fontSize: '0.9rem',
                          color: location.pathname === subitem.path ? theme.palette.primary.main : 'text.primary',
                          backgroundColor: location.pathname === subitem.path ? theme.palette.action.selected : 'transparent',
                          '&:hover': {
                            backgroundColor: theme.palette.action.hover,
                          },
                        }}
                      >
                        <ListItemText primary={subitem.label} />
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              )}
            </Box>
          )
        })}
      </List>

      {/* User Section */}
      {user && (
        <>
          <Divider />
          <Box sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  backgroundColor: theme.palette.primary.main,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontWeight: 700,
                }}
              >
                {user.name?.charAt(0)?.toUpperCase() || 'U'}
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ fontSize: '0.875rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {user.name}
                </Box>
                <Box sx={{ fontSize: '0.75rem', color: 'text.secondary', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {user.role}
                </Box>
              </Box>
            </Box>
            <Box
              component="button"
              onClick={onLogout}
              sx={{
                width: '100%',
                py: 1,
                px: 2,
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: '8px',
                backgroundColor: 'transparent',
                cursor: 'pointer',
                fontSize: '0.875rem',
                fontWeight: 600,
                color: 'error.main',
                '&:hover': {
                  backgroundColor: theme.palette.error.light + '20',
                },
              }}
            >
              <MuiIcons.Logout sx={{ mr: 1, fontSize: '1rem' }} />
              Logout
            </Box>
          </Box>
        </>
      )}
    </Box>
  )

  const drawerWidth = 280

  if (isMobile) {
    return (
      <Drawer
        anchor="left"
        open={open}
        onClose={onClose}
        sx={{
          '& .MuiDrawer-paper': {
            width: drawerWidth,
          },
        }}
      >
        {sidebarContent}
      </Drawer>
    )
  }

  return (
    <Box
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        borderRight: `1px solid ${theme.palette.divider}`,
        height: '100vh',
        position: 'sticky',
        top: 0,
      }}
    >
      {sidebarContent}
    </Box>
  )
}

export default Sidebar
