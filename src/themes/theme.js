import { createTheme } from '@mui/material/styles'

// Light Theme Colors
export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2563EB',
      light: '#3B82F6',
      dark: '#1E40AF',
    },
    secondary: {
      main: '#0EA5E9',
      light: '#38BDF8',
      dark: '#0284C7',
    },
    background: {
      default: '#F8FAFC',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#0F172A',
      secondary: '#64748B',
    },
    success: {
      main: '#10B981',
    },
    error: {
      main: '#EF4444',
    },
    warning: {
      main: '#F59E0B',
    },
    info: {
      main: '#06B6D4',
    },
  },
  typography: {
    fontFamily: '"Poppins", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 700,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
    },
    body1: {
      fontSize: '1rem',
      fontWeight: 400,
    },
    body2: {
      fontSize: '0.875rem',
      fontWeight: 400,
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0 1px 2px rgba(0, 0, 0, 0.05)',
    '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
    '0 4px 6px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06)',
    '0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)',
    '0 20px 25px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.04)',
    '0 25px 50px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.04)',
    '0 25px 50px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.1)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: '8px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '8px',
          },
        },
      },
    },
  },
})

// Dark Theme Colors
export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#3B82F6',
      light: '#60A5FA',
      dark: '#1E40AF',
    },
    secondary: {
      main: '#38BDF8',
      light: '#7DD3FC',
      dark: '#0284C7',
    },
    background: {
      default: '#0F172A',
      paper: '#1E293B',
    },
    text: {
      primary: '#F8FAFC',
      secondary: '#94A3B8',
    },
    success: {
      main: '#10B981',
    },
    error: {
      main: '#EF4444',
    },
    warning: {
      main: '#F59E0B',
    },
    info: {
      main: '#06B6D4',
    },
  },
  typography: {
    fontFamily: '"Poppins", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 700,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
    },
    body1: {
      fontSize: '1rem',
      fontWeight: 400,
    },
    body2: {
      fontSize: '0.875rem',
      fontWeight: 400,
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0 1px 2px rgba(0, 0, 0, 0.3)',
    '0 1px 3px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(0, 0, 0, 0.2)',
    '0 4px 6px rgba(0, 0, 0, 0.3), 0 2px 4px rgba(0, 0, 0, 0.2)',
    '0 10px 15px rgba(0, 0, 0, 0.3), 0 4px 6px rgba(0, 0, 0, 0.15)',
    '0 20px 25px rgba(0, 0, 0, 0.3), 0 10px 10px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.3), 0 10px 10px rgba(0, 0, 0, 0.1)',
    '0 25px 50px rgba(0, 0, 0, 0.3)',
    '0 25px 50px rgba(0, 0, 0, 0.3)',
    '0 25px 50px rgba(0, 0, 0, 0.3)',
    '0 25px 50px rgba(0, 0, 0, 0.3)',
    '0 25px 50px rgba(0, 0, 0, 0.3)',
    '0 25px 50px rgba(0, 0, 0, 0.3)',
    '0 25px 50px rgba(0, 0, 0, 0.3)',
    '0 25px 50px rgba(0, 0, 0, 0.3)',
    '0 25px 50px rgba(0, 0, 0, 0.3)',
    '0 25px 50px rgba(0, 0, 0, 0.3)',
    '0 25px 50px rgba(0, 0, 0, 0.3)',
    '0 25px 50px rgba(0, 0, 0, 0.3)',
    '0 25px 50px rgba(0, 0, 0, 0.3)',
    '0 25px 50px rgba(0, 0, 0, 0.3)',
    '0 25px 50px rgba(0, 0, 0, 0.3)',
    '0 25px 50px rgba(0, 0, 0, 0.3)',
    '0 25px 50px rgba(0, 0, 0, 0.3)',
    '0 25px 50px rgba(0, 0, 0, 0.3)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: '8px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(0, 0, 0, 0.2)',
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '8px',
          },
        },
      },
    },
  },
})
