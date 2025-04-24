import React from 'react';
import { Box, Button, Typography, Stack, Container } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import { useNavigate } from 'react-router-dom';
import useResponsive from '../Hooks/useResponsive';

const CallbackBanner = () => {
  const navigate = useNavigate();
  const { isSmallScreen } = useResponsive();

  return (
    <Box
      sx={{
        bgcolor: '#FFA500',
        py: { xs: 2, sm: 3 },
        px: { xs: 1.5, sm: 2 },
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          justifyContent="space-between"
          alignItems="center"
          textAlign={{ xs: 'center', sm: 'left' }}
        >
          <Stack direction="row" alignItems="center" spacing={1} justifyContent={{ xs: 'center', sm: 'flex-start' }}>
            <PersonIcon sx={{ color: 'white', fontSize: { xs: 28, sm: 32 } }} />
            <Typography
              variant="h5"
              sx={{
                color: 'white',
                fontWeight: 'bold',
                fontSize: { xs: '1.2rem', sm: '1.5rem' },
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
              borderRadius: '20px',
              textTransform: 'none',
              fontWeight: 'bold',
              px: { xs: 3, sm: 4 },
              py: { xs: 1, sm: 1.5 },
              fontSize: { xs: '0.85rem', sm: '1rem' },
              '&:hover': { backgroundColor: '#0040cc' },
              alignSelf: { xs: 'center', sm: 'auto' },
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
