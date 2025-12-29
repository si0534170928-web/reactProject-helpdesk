import { createTheme } from '@mui/material/styles';

export const telecomTheme = createTheme({
  palette: {
    primary: {
      main: '#0062FF',
      light: '#4D8AFF',
      dark: '#0046B3',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#4B0082',
      light: '#7A4CAE',
      dark: '#33005C',
      contrastText: '#FFFFFF',
    },
    error: {
      main: '#FF4500',
      light: '#FF7733',
      dark: '#CC3700',
    },
    background: {
      default: '#FFFFFF',
      paper: '#F4F7FA',
    },
    grey: {
      50: '#F4F7FA',
      100: '#E8EDF4',
      200: '#D1DCE8',
      300: '#A8B8CC',
      400: '#7A8BA0',
      500: '#5A6B7D',
      600: '#4A5A6B',
      700: '#3A4A59',
      800: '#2A3A47',
      900: '#1A2A35',
    },
    text: {
      primary: '#1A2A35',
      secondary: '#5A6B7D',
    }
  },
  typography: {
    fontFamily: 'Inter, Roboto, Arial, sans-serif',
    h6: {
      fontWeight: 700,
      fontSize: '1.25rem',
      color: '#1A2A35',
    },
    subtitle1: {
      fontWeight: 600,
      fontSize: '1rem',
      color: '#1A2A35',
    },
    subtitle2: {
      fontWeight: 500,
      fontSize: '0.875rem',
      color: '#5A6B7D',
    },
    body1: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
      color: '#1A2A35',
    },
    body2: {
      fontSize: '0.75rem',
      color: '#5A6B7D',
    },
    caption: {
      fontSize: '0.6875rem',
      color: '#7A8BA0',
      fontWeight: 400,
    }
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0px 2px 4px rgba(26, 42, 53, 0.08)',
    '0px 4px 8px rgba(26, 42, 53, 0.12)',
    '0px 8px 16px rgba(26, 42, 53, 0.16)',
    '0px 12px 24px rgba(26, 42, 53, 0.20)',
    '0px 16px 32px rgba(26, 42, 53, 0.24)',
    '0px 20px 40px rgba(26, 42, 53, 0.28)',
    '0px 24px 48px rgba(26, 42, 53, 0.32)',
    '0px 28px 56px rgba(26, 42, 53, 0.36)',
    '0px 32px 64px rgba(26, 42, 53, 0.40)',
    '0px 36px 72px rgba(26, 42, 53, 0.44)',
    '0px 40px 80px rgba(26, 42, 53, 0.48)',
    '0px 44px 88px rgba(26, 42, 53, 0.52)',
    '0px 48px 96px rgba(26, 42, 53, 0.56)',
    '0px 52px 104px rgba(26, 42, 53, 0.60)',
    '0px 56px 112px rgba(26, 42, 53, 0.64)',
    '0px 60px 120px rgba(26, 42, 53, 0.68)',
    '0px 64px 128px rgba(26, 42, 53, 0.72)',
    '0px 68px 136px rgba(26, 42, 53, 0.76)',
    '0px 72px 144px rgba(26, 42, 53, 0.80)',
    '0px 76px 152px rgba(26, 42, 53, 0.84)',
    '0px 80px 160px rgba(26, 42, 53, 0.88)',
    '0px 84px 168px rgba(26, 42, 53, 0.92)',
    '0px 88px 176px rgba(26, 42, 53, 0.96)',
    '0px 92px 184px rgba(26, 42, 53, 1.00)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 8,
          padding: '10px 20px',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            transform: 'translateY(-1px)',
            boxShadow: '0px 6px 16px rgba(0, 98, 255, 0.25)',
          }
        },
        contained: {
          background: 'linear-gradient(135deg, #0062FF 0%, #4D8AFF 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #0046B3 0%, #0062FF 100%)',
          }
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: '1px solid #E8EDF4',
        }
      }
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 16,
          boxShadow: '0px 24px 48px rgba(26, 42, 53, 0.24)',
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          fontWeight: 500,
        }
      }
    }
  }
});