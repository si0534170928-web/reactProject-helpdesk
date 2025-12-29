
import { useDispatch, useSelector } from 'react-redux'
import type { User } from '../types/types'
import type { RootState } from '../store/store'
import MyButton from './MyButton';
import { logout } from '../store/AuthSlice';
import { useNavigate, Link } from 'react-router-dom';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Avatar, 
  Stack, 
  Box, 
  IconButton,
  Button 
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';

function Header() {
  const navigate = useNavigate();
  const user: User = useSelector((state: RootState) => state.auth.user) as User;
  const dispatch = useDispatch();

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getUserRole = (user: User) => {
    // You can modify this logic based on your user object structure
    return user.email?.includes('admin') ? 'Administrator' : 'Support Agent';
  };

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #E0E6ED',
        boxShadow: '0px 2px 12px rgba(0, 98, 255, 0.08)',
        backdropFilter: 'blur(10px)',
        zIndex: 1200
      }}
    >
      <Toolbar sx={{ 
        justifyContent: 'space-between', 
        minHeight: '72px !important',
        px: { xs: 2, md: 4 }
      }}>
        
        {/* Logo Section - Left */}
        <Box 
          component={Link} 
          to="/
          "
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            textDecoration: 'none',
            transition: 'transform 0.2s ease',
            '&:hover': {
              transform: 'scale(1.02)'
            }
          }}
        >
          <Avatar sx={{ 
            width: 48, 
            height: 48, 
            background: 'linear-gradient(135deg, #0062FF 0%, #4B0082 100%)',
            marginRight: 2,
            fontSize: '1.2rem',
            fontWeight: 700,
            boxShadow: '0px 4px 16px rgba(0, 98, 255, 0.3)'
          }}>
            HD
          </Avatar>
          <Typography 
            variant="h6" 
            sx={{ 
              fontWeight: 700,
              color: '#1A2A35',
              fontFamily: 'Inter, sans-serif',
              fontSize: '1.25rem'
            }}
          >
            HelpDesk Pro
          </Typography>
        </Box>

        {/* Navigation Menu - Center */}
        {user && (
          <Stack direction="row" spacing={2} sx={{ display: { xs: 'none', md: 'flex' } }}>
            <Button
              component={Link}
              to="/tickets"
              sx={{
                color: '#5A6B7D',
                fontWeight: 600,
                textTransform: 'none',
                px: 3,
                py: 1.5,
                borderRadius: 2,
                '&:hover': {
                  backgroundColor: 'rgba(0, 98, 255, 0.08)',
                  color: '#0062FF'
                }
              }}
            >
              Tickets
            </Button>
            <Button
              component={Link}
              to="/faq"
              startIcon={<HelpOutlineIcon />}
              sx={{
                color: '#5A6B7D',
                fontWeight: 600,
                textTransform: 'none',
                px: 3,
                py: 1.5,
                borderRadius: 2,
                border: '1px solid transparent',
                position: 'relative',
                '&:hover': {
                  backgroundColor: 'rgba(0, 98, 255, 0.08)',
                  color: '#0062FF',
                  borderColor: 'rgba(0, 98, 255, 0.2)',
                  transform: 'translateY(-1px)',
                  boxShadow: '0px 4px 12px rgba(0, 98, 255, 0.15)',
                  '& .MuiSvgIcon-root': {
                    color: '#0062FF'
                  }
                },
                '&::after': {
                  content: '"Need help? Find answers here"',
                  position: 'absolute',
                  top: '100%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  marginTop: '8px',
                  padding: '6px 12px',
                  backgroundColor: '#1A2A35',
                  color: 'white',
                  fontSize: '0.75rem',
                  borderRadius: '6px',
                  whiteSpace: 'nowrap',
                  opacity: 0,
                  visibility: 'hidden',
                  transition: 'all 0.2s ease',
                  zIndex: 1000,
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: '-4px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 0,
                    height: 0,
                    borderLeft: '4px solid transparent',
                    borderRight: '4px solid transparent',
                    borderBottom: '4px solid #1A2A35'
                  }
                },
                '&:hover::after': {
                  opacity: 1,
                  visibility: 'visible'
                },
                transition: 'all 0.2s ease'
              }}
            >
              Help Center
            </Button>
          </Stack>
        )}

        {/* User Profile Section - Right */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {user ? (
            <Stack direction="row" spacing={2} alignItems="center">
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Avatar sx={{ 
                  width: 40, 
                  height: 40,
                  background: 'linear-gradient(135deg, #FF4500 0%, #FF7733 100%)',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  boxShadow: '0px 3px 12px rgba(255, 69, 0, 0.25)'
                }}>
                  {getInitials(user.name)}
                </Avatar>
                <Stack spacing={0}>
                  <Typography 
                    variant="subtitle2" 
                    sx={{ 
                      fontWeight: 600,
                      color: '#1A2A35',
                      fontSize: '0.875rem',
                      lineHeight: 1.2
                    }}
                  >
                    {user.name}
                  </Typography>
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      color: '#5A6B7D',
                      fontSize: '0.75rem',
                      fontWeight: 500
                    }}
                  >
                    {getUserRole(user)}
                  </Typography>
                </Stack>
              </Stack>
              
              <IconButton
                onClick={() => { 
                  dispatch(logout()); 
                  navigate('/login'); 
                }}
                sx={{
                  background: 'linear-gradient(135deg, #F8F9FA 0%, #E9ECEF 100%)',
                  border: '1px solid #DEE2E6',
                  width: 40,
                  height: 40,
                  '&:hover': {
                    background: 'linear-gradient(135deg, #FF4757 0%, #FF3742 100%)',
                    borderColor: '#FF4757',
                    '& .MuiSvgIcon-root': {
                      color: 'white'
                    }
                  },
                  transition: 'all 0.2s ease'
                }}
              >
                <LogoutIcon sx={{ fontSize: '1.1rem', color: '#6C757D' }} />
              </IconButton>
            </Stack>
          ) : (
            <Stack direction="row" spacing={1.5}>
              <MyButton 
                onClick={() => navigate('/register')}
                variant="outlined"
                sx={{
                  borderColor: '#0062FF',
                  color: '#0062FF',
                  fontWeight: 600,
                  px: 3,
                  py: 1,
                  borderRadius: 2,
                  textTransform: 'none',
                  '&:hover': {
                    borderColor: '#0046B3',
                    backgroundColor: 'rgba(0, 98, 255, 0.04)'
                  }
                }}
              >
                Register
              </MyButton>
              <MyButton 
                onClick={() => navigate('/login')}
                variant="contained"
                sx={{
                  background: 'linear-gradient(135deg, #0062FF 0%, #4D8AFF 100%)',
                  color: 'white',
                  fontWeight: 600,
                  px: 3,
                  py: 1,
                  borderRadius: 2,
                  textTransform: 'none',
                  boxShadow: '0px 4px 16px rgba(0, 98, 255, 0.3)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #0046B3 0%, #0062FF 100%)',
                    transform: 'translateY(-1px)',
                    boxShadow: '0px 6px 20px rgba(0, 98, 255, 0.4)',
                  }
                }}
              >
                Login
              </MyButton>
            </Stack>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
