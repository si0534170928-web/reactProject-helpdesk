import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

interface RouteLoaderProps {
  message?: string;
}

const RouteLoader: React.FC<RouteLoaderProps> = ({ 
  message = "Loading..." 
}) => {
  return (
    <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      backgroundColor: 'transparent',
      gap: 2
    }}>
      <CircularProgress 
        size={40}
        sx={{ 
          color: '#0062FF',
          '& .MuiCircularProgress-circle': {
            strokeLinecap: 'round',
          }
        }}
      />
      <Typography 
        variant="body1" 
        color="text.secondary"
        sx={{ 
          fontWeight: 500,
          fontSize: '1rem'
        }}
      >
        {message}
      </Typography>
    </Box>
  );
};

export default RouteLoader;