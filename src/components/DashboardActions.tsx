import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Paper,
  Typography,
  Stack,
  Avatar,
  Box
} from '@mui/material';
import { 
  HelpOutline as HelpCircleIcon
} from '@mui/icons-material';
import MyButton from '../components/MyButton';
import AddUserModal from '../components/AddUserModel';
import type { User } from '../types/types';

// Type definition for props
interface DashboardActionsProps {
  user: User | null;
  isInitialized: boolean;
}

const DashboardActions: React.FC<DashboardActionsProps> = ({
  user,
  isInitialized
}) => {
  const navigate = useNavigate();

  return (
    <Paper 
      elevation={0}
      sx={{ 
        p: 4, 
        borderRadius: '16px',
        border: '1px solid #E0E0E0',
        backgroundColor: '#FFFFFF',
        mb: 3
      }}
    >
      <Typography 
        variant="h5" 
        sx={{ 
          fontWeight: 700,
          color: '#1A2A35',
          mb: 3
        }}
      >
        Quick Actions
      </Typography>

      {user?.role === 'customer' || user?.role === 'admin' || (isInitialized && user) ? (
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          {user?.role === 'customer' && (
            <MyButton
              onClick={() => navigate('/tickets/new')}
              variant="contained"
              sx={{ 
                background: 'linear-gradient(135deg, #0062FF 0%, #4D8AFF 100%)',
                color: 'white',
                fontWeight: 600,
                px: 4,
                py: 1.5,
                borderRadius: 2,
                textTransform: 'none',
                boxShadow: '0px 6px 20px rgba(0, 98, 255, 0.3)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #0046B3 0%, #0062FF 100%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0px 8px 25px rgba(0, 98, 255, 0.4)',
                }
              }}
            >
              Create New Ticket
            </MyButton>
          )}
          
          {user?.role === 'admin' && (
            <AddUserModal />
          )}
          
          {(isInitialized && user) && (
            <MyButton
              onClick={() => navigate('/tickets')}
              variant="contained"
              sx={{ 
                background: 'linear-gradient(135deg, #FF4500 0%, #FF7733 100%)',
                color: 'white',
                fontWeight: 600,
                px: 4,
                py: 1.5,
                borderRadius: 2,
                textTransform: 'none',
                boxShadow: '0px 6px 20px rgba(255, 69, 0, 0.3)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #CC3700 0%, #FF4500 100%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0px 8px 25px rgba(255, 69, 0, 0.4)',
                }
              }}
            >
              View All Tickets
            </MyButton>
          )}
        </Stack>
      ) : (
        /* Modern Empty State */
        <Box sx={{ 
          display: 'flex', 
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          py: 6,
          textAlign: 'center'
        }}>
          <Avatar sx={{ 
            width: 80, 
            height: 80, 
            backgroundColor: 'rgba(90, 107, 125, 0.1)',
            color: '#5A6B7D',
            mb: 3
          }}>
            <HelpCircleIcon sx={{ fontSize: '2rem' }} />
          </Avatar>
          <Typography 
            variant="h6" 
            sx={{ 
              fontWeight: 600,
              color: '#1A2A35',
              mb: 1
            }}
          >
            Welcome to HelpDesk Pro
          </Typography>
          <Typography 
            variant="body1" 
            color="text.secondary"
            sx={{ maxWidth: 400 }}
          >
            Your support dashboard is ready. Create your first ticket or browse existing ones to get started.
          </Typography>
        </Box>
      )}
    </Paper>
  );
};

export default DashboardActions;