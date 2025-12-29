// Clean refactored Dashboard.tsx
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store/store';
import { Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { 
  Box, 
  CircularProgress, 
  Container, 
  Typography
} from '@mui/material';

// Imported sub-components
import DashboardStats from '../components/DashboardStats';
import DashboardActions from '../components/DashboardActions';

function Dashboard() {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);
  const initilized: boolean = useSelector((state: RootState) => state.auth.isInitialized);
  const { loading, error } = useSelector((state: RootState) => state.tickets);
  const [forceHideLoading, setForceHideLoading] = useState(false);

  // Safety mechanism: if loading persists for more than 10 seconds, force hide it
  useEffect(() => {
    if (loading) {
      const loadingTimeout = setTimeout(() => {
        console.warn('Dashboard loading timeout - forcing hide');
        setForceHideLoading(true);
      }, 10000);
      
      return () => clearTimeout(loadingTimeout);
    } else {
      setForceHideLoading(false);
    }
  }, [loading]);

  if (initilized && !user) {
    console.log("login is required!!")
    return <Navigate to="/login" replace />;
  }

  const shouldShowLoading = loading && !forceHideLoading;

  return (
    <Box sx={{ 
      flexGrow: 1,
      display: 'flex',
      flexDirection: 'column'
    }}>
      {shouldShowLoading &&
        <Box sx={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10,
          backgroundColor: 'rgba(255, 255, 255, 0.7)',
          backdropFilter: 'blur(4px)',
        }}>
          <CircularProgress />
        </Box>
      }
      
      <Container maxWidth="xl" sx={{ pb: 3, pt: 2 }}>
        <Box sx={{ mb: 4 }}>
          <Typography 
            variant="h3" 
            sx={{ 
              fontWeight: 800,
              color: '#1A2A35',
              fontFamily: 'Inter, sans-serif',
              mb: 1
            }}
          >
            Dashboard
          </Typography>
          <Typography 
            variant="body1" 
            color="text.secondary"
            sx={{ fontSize: '1.1rem' }}
          >
            Welcome back, {user?.name}! Here's your support overview.
          </Typography>
        </Box>

        <DashboardStats />

        <DashboardActions 
          user={user}
          isInitialized={initilized}
        />
      </Container>
    </Box>
  );
}

export default Dashboard;