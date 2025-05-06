// import React from 'react';
// import { Box, Button, Typography, Stack, Container } from '@mui/material';
// import PersonIcon from '@mui/icons-material/Person';
// import { useNavigate } from 'react-router-dom';
// import useResponsive from '../Hooks/useResponsive';

// const CallbackBanner = () => {
//   const navigate = useNavigate();
//   const { isSmallScreen } = useResponsive();

//   return (
//     <Box sx={{  bgcolor: '#FFA500',  py: { xs: 2, sm: 2.5 }, px: { xs: 1.5, sm: 2.5 },zIndex:-1 }} >
//       <Container maxWidth="lg">
//         <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between"
//           alignItems="center" textAlign={{ xs: 'center', sm: 'left' }} >
//           <Stack direction="row" alignItems="center" spacing={1} justifyContent={{ xs: 'center', sm: 'flex-start' }}>
//             <PersonIcon sx={{ color: 'white', fontSize: { xs: 28, sm: 32 } }} />
//             <Typography variant="h5"   sx={{ color: 'white',  fontWeight: 'bold',  fontSize: { xs: '1.2rem', sm: '1.5rem' },}} >
//               Request a call back
//             </Typography>
//           </Stack>

//           <Button variant="contained" size="medium" onClick={() => navigate('/contact-us')}
//             sx={{
//               backgroundColor: '#0057FF', borderRadius: '30px',  textTransform: 'none',
//               fontWeight: 'bold', px: { xs: 3, sm: 2 },  py: { xs: 1, sm: 1.5 },
//               fontSize: { xs: '0.85rem', sm: '1rem' },
//               '&:hover': { backgroundColor: '#0040cc' },
//               alignSelf: { xs: 'center', sm: 'auto' },

//             }}
//           >
//             Request Now
//           </Button>
//         </Stack>
//       </Container>
//     </Box>
//   );
// };

// export default CallbackBanner;


import React from 'react';
import { Box, Button, Typography, Stack, Container } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import { useNavigate } from 'react-router-dom';
import useResponsive from '../Hooks/useResponsive';

const CallbackBanner = () => {
  const navigate = useNavigate();
  const { isSmallScreen, isMediumScreen, isLargeScreen } = useResponsive();

 
  const fontSize = isSmallScreen ? '1rem' : '1.5rem';
  const buttonFontSize = isSmallScreen ? '0.75rem' : '1rem';
  const buttonPaddingX = isSmallScreen ? 1 : 2;
  const buttonPaddingY = isSmallScreen ? 1 : 1.5;
  const paddingY = isSmallScreen ? 2 : 2.5;
  const paddingX = isSmallScreen ? 1.5 : 2.5;

  return (
    <Box sx={{ bgcolor: '#FFA500', py: paddingY, px: paddingX, zIndex: -1 }}>
      <Container maxWidth="lg">
        <Stack direction="row"
          spacing={2} justifyContent="space-between"
          alignItems="center" textAlign="left"
          flexWrap={isSmallScreen ? 'nowrap' : 'wrap'}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <PersonIcon sx={{ color: 'white', fontSize: isSmallScreen ? 28 : 32 }} />
            <Typography
              variant="h5"
              sx={{
                color: 'white',
                fontWeight: 'bold',
                fontSize: fontSize,
              }}
            >
              Request a call back
            </Typography>
          </Stack>

          <Button
            variant="contained"
            size="medium"
            onClick={() => navigate('/contact-us')}
            sx={{
              backgroundColor: '#0057FF',
              borderRadius: '30px',
              textTransform: 'none',
              fontWeight: 'bold',
              px: buttonPaddingX,
              py: buttonPaddingY,
              fontSize: buttonFontSize,
              '&:hover': { backgroundColor: '#0040cc' },
            }}
          >
            Request Now
          </Button>
        </Stack>
      </Container>
    </Box>
  );
};

export default CallbackBanner;
