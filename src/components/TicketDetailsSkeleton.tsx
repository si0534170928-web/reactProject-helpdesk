import { Box, Paper, Skeleton, Stack, Divider, Container } from '@mui/material';

const TicketDetailsSkeleton = () => {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper 
        elevation={3} 
        sx={{ 
          p: 4, 
          borderRadius: 3,
          border: '1px solid #E8EDF4',
          background: 'linear-gradient(145deg, #FFFFFF 0%, #F4F7FA 100%)'
        }}
      >
        {/* Header with back button */}
        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
          <Skeleton variant="circular" width={40} height={40} />
          <Skeleton variant="text" width={150} height={24} />
        </Stack>

        {/* Ticket Subject */}
        <Skeleton 
          variant="rectangular" 
          width="70%" 
          height={40} 
          sx={{ borderRadius: 2, mb: 3 }}
        />

        {/* Ticket Info Row */}
        <Stack 
          direction={{ xs: 'column', sm: 'row' }} 
          spacing={3} 
          sx={{ mb: 3 }}
        >
          <Box sx={{ flex: 1 }}>
            <Skeleton variant="text" width={80} height={20} sx={{ mb: 1 }} />
            <Skeleton variant="rounded" width={100} height={24} sx={{ borderRadius: 3 }} />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Skeleton variant="text" width={80} height={20} sx={{ mb: 1 }} />
            <Stack direction="row" spacing={0.5}>
              {[1, 2, 3].map((star) => (
                <Skeleton key={star} variant="circular" width={16} height={16} />
              ))}
            </Stack>
          </Box>
          <Box sx={{ flex: 1 }}>
            <Skeleton variant="text" width={80} height={20} sx={{ mb: 1 }} />
            <Skeleton variant="text" width={120} height={20} />
          </Box>
        </Stack>

        <Divider sx={{ my: 3, borderColor: '#E8EDF4' }} />

        {/* Description */}
        <Box sx={{ mb: 3 }}>
          <Skeleton variant="text" width={100} height={24} sx={{ mb: 2 }} />
          <Stack spacing={1}>
            <Skeleton variant="text" width="100%" height={20} />
            <Skeleton variant="text" width="90%" height={20} />
            <Skeleton variant="text" width="95%" height={20} />
            <Skeleton variant="text" width="75%" height={20} />
          </Stack>
        </Box>

        <Divider sx={{ my: 3, borderColor: '#E8EDF4' }} />

        {/* Action Buttons */}
        <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
          <Skeleton variant="rounded" width={120} height={36} sx={{ borderRadius: 2 }} />
          <Skeleton variant="rounded" width={120} height={36} sx={{ borderRadius: 2 }} />
          <Skeleton variant="rounded" width={120} height={36} sx={{ borderRadius: 2 }} />
        </Stack>

        {/* Comments Section */}
        <Box>
          <Skeleton variant="text" width={150} height={28} sx={{ mb: 2 }} />
          <Skeleton variant="rounded" width={150} height={40} sx={{ borderRadius: 2 }} />
        </Box>
      </Paper>
    </Container>
  );
};

export default TicketDetailsSkeleton;