import { Box, Card, CardContent, Skeleton, Stack, Grid } from '@mui/material';

const TicketCardSkeleton = () => {
  return (
    <Card 
      sx={{ 
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 3,
        border: '1px solid #E8EDF4',
        background: 'linear-gradient(145deg, #FFFFFF 0%, #F9FAFB 100%)',
        boxShadow: '0px 2px 8px rgba(0, 98, 255, 0.08)'
      }}
    >
      <CardContent sx={{ 
        flexGrow: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        p: 3 
      }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          {/* Left side content */}
          <Box sx={{ maxWidth: '70%', width: '100%' }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
              {/* Main heading skeleton */}
              <Skeleton 
                variant="rectangular" 
                width={200} 
                height={24} 
                sx={{ 
                  borderRadius: 1,
                  bgcolor: 'rgba(0, 98, 255, 0.1)'
                }} 
              />
              
              {/* Priority stars skeleton */}
              <Box sx={{ display: 'flex', gap: 0.5, ml: 1 }}>
                {[1, 2, 3].map((star) => (
                  <Skeleton 
                    key={star}
                    variant="circular" 
                    width={16} 
                    height={16}
                    sx={{ bgcolor: 'rgba(255, 193, 7, 0.2)' }}
                  />
                ))}
              </Box>
            </Stack>
            
            {/* Description skeleton */}
            <Skeleton 
              variant="text" 
              width="85%" 
              height={20}
              sx={{ 
                borderRadius: 1,
                bgcolor: 'rgba(90, 107, 125, 0.1)'
              }}
            />
          </Box>
          
          {/* Right side content */}
          <Stack alignItems="flex-end" spacing={1.5}>
            {/* Status badge skeleton */}
            <Skeleton 
              variant="rounded" 
              width={80} 
              height={24} 
              sx={{ 
                borderRadius: 3,
                bgcolor: 'rgba(75, 0, 130, 0.1)'
              }} 
            />
            
            {/* Date skeleton */}
            <Skeleton 
              variant="text" 
              width={60} 
              height={16}
              sx={{ 
                borderRadius: 1,
                bgcolor: 'rgba(90, 107, 125, 0.08)'
              }}
            />
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

interface TicketListSkeletonProps {
  count?: number;
}

const TicketListSkeleton = ({ count = 5 }: TicketListSkeletonProps) => {
  return (
    <Grid container spacing={3}>
      {Array.from({ length: count }).map((_, index) => (
        <Grid 
          size={{ xs: 12, sm: 6, md: 4 }}
          key={`skeleton-${index}`}
          sx={{ 
            display: 'flex',
            height: 'auto'
          }}
        >
          <Box sx={{ width: '100%', display: 'flex' }}>
            <TicketCardSkeleton />
          </Box>
        </Grid>
      ))}
    </Grid>
  );
};

export { TicketCardSkeleton, TicketListSkeleton };