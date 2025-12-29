import { Box, Avatar, Typography, Fade } from '@mui/material';
import { styled, keyframes } from '@mui/system';

// Fiber optic animation keyframes
const fiberOpticPulse = keyframes`
  0% { 
    transform: scale(1) rotate(0deg);
    opacity: 0.4;
  }
  50% { 
    transform: scale(1.2) rotate(180deg);
    opacity: 0.8;
  }
  100% { 
    transform: scale(1) rotate(360deg);
    opacity: 0.4;
  }
`;

const dataRingRotate = keyframes`
  0% { 
    transform: rotate(0deg);
    border-color: #0062FF #4B0082 transparent #FF4500;
  }
  25% { 
    border-color: #4B0082 #FF4500 transparent #0062FF;
  }
  50% { 
    border-color: #FF4500 #0062FF transparent #4B0082;
  }
  75% { 
    border-color: #0062FF #4B0082 transparent #FF4500;
  }
  100% { 
    transform: rotate(360deg);
    border-color: #0062FF #4B0082 transparent #FF4500;
  }
`;

const logoGlow = keyframes`
  0% { 
    box-shadow: 0px 0px 20px rgba(0, 98, 255, 0.3);
  }
  50% { 
    box-shadow: 0px 0px 40px rgba(0, 98, 255, 0.6);
  }
  100% { 
    box-shadow: 0px 0px 20px rgba(0, 98, 255, 0.3);
  }
`;

// Styled components
const LoaderContainer = styled(Box)({
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(255, 255, 255, 0.98)',
  backdropFilter: 'blur(8px)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 9999,
});

const FiberOpticRing = styled(Box)({
  position: 'absolute',
  width: '120px',
  height: '120px',
  border: '3px solid transparent',
  borderRadius: '50%',
  animation: `${dataRingRotate} 3.5s linear infinite`, // Slower rotation for better visibility
});

const InnerGlowRing = styled(Box)({
  position: 'absolute',
  width: '140px',
  height: '140px',
  border: '2px solid rgba(0, 98, 255, 0.2)',
  borderRadius: '50%',
  animation: `${fiberOpticPulse} 4s ease-in-out infinite`, // Slower pulse effect
});

const LogoAvatar = styled(Avatar)({
  width: 80,
  height: 80,
  background: 'linear-gradient(135deg, #0062FF 0%, #4B0082 100%)',
  fontSize: '2rem',
  fontWeight: 700,
  animation: `${logoGlow} 3s ease-in-out infinite`, // Slower glow animation
  position: 'relative',
  zIndex: 1,
});

interface BrandedLoaderProps {
  isVisible: boolean;
  onLoadingComplete?: () => void;
}

const BrandedLoader = ({ isVisible, onLoadingComplete }: BrandedLoaderProps) => {
  return (
    <Fade 
      in={isVisible} 
      timeout={500}
      onExited={onLoadingComplete}
    >
      <LoaderContainer>
        <Box sx={{ 
          position: 'relative', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          mb: 4 
        }}>
          {/* Outer animated ring */}
          <InnerGlowRing />
          
          {/* Main fiber optic ring */}
          <FiberOpticRing />
          
          {/* Central logo */}
          <LogoAvatar>
            HD
          </LogoAvatar>
        </Box>
        
        {/* Brand text with telecom styling */}
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 700,
            background: 'linear-gradient(135deg, #0062FF 0%, #4B0082 50%, #FF4500 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontFamily: 'Inter, sans-serif',
            mb: 1,
            textAlign: 'center'
          }}
        >
          HelpDesk Pro
        </Typography>
        
        <Typography 
          variant="body1" 
          sx={{ 
            color: '#5A6B7D',
            fontWeight: 500,
            textAlign: 'center',
            letterSpacing: '0.5px'
          }}
        >
          Premium Telecom Support Platform
        </Typography>
        
        {/* Loading indicator dots */}
        <Box sx={{ 
          display: 'flex', 
          gap: 1, 
          mt: 3,
          '& > div': {
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: '#0062FF',
            animation: `${fiberOpticPulse} 2.5s ease-in-out infinite`, // Slower dot animation
            '&:nth-of-type(2)': {
              animationDelay: '0.6s', // Longer delays for better visibility
              backgroundColor: '#4B0082'
            },
            '&:nth-of-type(3)': {
              animationDelay: '1.2s',
              backgroundColor: '#FF4500'
            }
          }
        }}>
          <Box />
          <Box />
          <Box />
        </Box>
      </LoaderContainer>
    </Fade>
  );
};

export default BrandedLoader;