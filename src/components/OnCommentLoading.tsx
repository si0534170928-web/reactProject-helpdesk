import { Box, Stack, Skeleton, Avatar, Paper } from '@mui/material';

const OnCommentLoading = () => {
  return (
    <Paper 
      elevation={0}
      sx={{ 
        p: 2, 
        mb: 2, 
        borderRadius: 3,
        border: '1px solid #F0F4F8',
        backgroundColor: '#FAFBFC'
      }}
    >
      <Stack direction="row" spacing={2}>
        {/* Avatar skeleton */}
        <Skeleton 
          variant="circular" 
          width={40} 
          height={40}
          sx={{ bgcolor: 'rgba(0, 98, 255, 0.1)' }}
        />
        
        {/* Comment content */}
        <Box sx={{ flexGrow: 1 }}>
          {/* Author name and timestamp */}
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
            <Skeleton 
              variant="text" 
              width={120} 
              height={20}
              sx={{ 
                borderRadius: 1,
                bgcolor: 'rgba(26, 42, 53, 0.1)'
              }}
            />
            <Skeleton 
              variant="text" 
              width={80} 
              height={16}
              sx={{ 
                borderRadius: 1,
                bgcolor: 'rgba(90, 107, 125, 0.08)'
              }}
            />
          </Stack>
          
          {/* Comment text lines */}
          <Stack spacing={0.5}>
            <Skeleton 
              variant="text" 
              width="95%" 
              height={18}
              sx={{ 
                borderRadius: 1,
                bgcolor: 'rgba(90, 107, 125, 0.1)'
              }}
            />
            <Skeleton 
              variant="text" 
              width="85%" 
              height={18}
              sx={{ 
                borderRadius: 1,
                bgcolor: 'rgba(90, 107, 125, 0.1)'
              }}
            />
            <Skeleton 
              variant="text" 
              width="60%" 
              height={18}
              sx={{ 
                borderRadius: 1,
                bgcolor: 'rgba(90, 107, 125, 0.1)'
              }}
            />
          </Stack>
        </Box>
      </Stack>
    </Paper>
  );
};




export default OnCommentLoading