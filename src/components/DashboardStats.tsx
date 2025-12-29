import React from 'react';
import { 
  Paper, 
  Grid, 
  Stack,
  Avatar,
  Typography,
  Box 
} from '@mui/material';
import { 
  ConfirmationNumber as TicketIcon, 
  Schedule as ClockIcon, 
  TrendingUp as TrendingUpIcon
} from '@mui/icons-material';

// Type definition for props
interface DashboardStatsProps {
 
  activeTickets?: number;
  avgResponse?: string;
  satisfaction?: string;
}

const DashboardStats: React.FC<DashboardStatsProps> = ({
  activeTickets = 12,
  avgResponse = "14m",
  satisfaction = "94%"
}) => {
  return (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      {/* Active Tickets Card */}
      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
        <Paper 
          elevation={0}
          sx={{ 
            p: 3, 
            borderRadius: '16px',
            border: '1px solid #E0E0E0',
            borderTop: '4px solid #0062FF',
            backgroundColor: '#FFFFFF',
            transition: 'all 0.2s ease',
            '&:hover': {
              boxShadow: '0px 4px 20px rgba(0, 98, 255, 0.1)',
              transform: 'translateY(-2px)'
            }
          }}
        >
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ 
              backgroundColor: 'rgba(0, 98, 255, 0.1)', 
              color: '#0062FF',
              width: 48,
              height: 48
            }}>
              <TicketIcon />
            </Avatar>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#1A2A35' }}>
                {activeTickets}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Active Tickets
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Grid>

      {/* Average Response Card */}
      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
        <Paper 
          elevation={0}
          sx={{ 
            p: 3, 
            borderRadius: '16px',
            border: '1px solid #E0E0E0',
            borderTop: '4px solid #FF4500',
            backgroundColor: '#FFFFFF',
            transition: 'all 0.2s ease',
            '&:hover': {
              boxShadow: '0px 4px 20px rgba(255, 69, 0, 0.1)',
              transform: 'translateY(-2px)'
            }
          }}
        >
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ 
              backgroundColor: 'rgba(255, 69, 0, 0.1)', 
              color: '#FF4500',
              width: 48,
              height: 48
            }}>
              <ClockIcon />
            </Avatar>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#1A2A35' }}>
                {avgResponse}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Avg Response
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Grid>

      {/* Satisfaction Rate Card */}
      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
        <Paper 
          elevation={0}
          sx={{ 
            p: 3, 
            borderRadius: '16px',
            border: '1px solid #E0E0E0',
            borderTop: '4px solid #00C851',
            backgroundColor: '#FFFFFF',
            transition: 'all 0.2s ease',
            '&:hover': {
              boxShadow: '0px 4px 20px rgba(0, 200, 81, 0.1)',
              transform: 'translateY(-2px)'
            }
          }}
        >
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ 
              backgroundColor: 'rgba(0, 200, 81, 0.1)', 
              color: '#00C851',
              width: 48,
              height: 48
            }}>
              <TrendingUpIcon />
            </Avatar>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#1A2A35' }}>
                {satisfaction}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Satisfaction
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default DashboardStats;