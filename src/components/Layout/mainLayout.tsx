
import Header from '../Header';
import { Box } from '@mui/material';

interface LayoutProps {
  children: React.ReactNode;
}
function MainLayout({ children }: LayoutProps) {
 return(
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      minHeight: '100vh',
      width: '100%',
      backgroundColor: '#F5F7FA',
      margin: 0,
      padding: 0
    }}>
        <Header/>
        <Box 
          component="main" 
          sx={{ 
            flexGrow: 1,
            width: '100%',
            pt: '104px', // Account for fixed header height (72px + 32px margin for better spacing)
            backgroundColor: '#F5F7FA', // Professional light grey for layered depth effect
            minHeight: 'calc(100vh - 104px)', // Updated to match new padding
            display: 'flex',
            flexDirection: 'column',
            margin: 0,
            marginTop: 20,
            padding: 0
          }}
        >
          {children}
        </Box>
    </Box>
  )
}

export default MainLayout;