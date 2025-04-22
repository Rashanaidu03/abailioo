import React from 'react';
import { Box, Button, Typography, Stack, Container } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import { useNavigate } from 'react-router-dom';

const CallbackBanner = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        bgcolor: '#FFA500',
        py: 3,
        px: 2,
      }}
    >
      <Container>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <PersonIcon sx={{ color: 'white' }} />
            <Typography variant="h5" sx={{ color: 'white', fontWeight: 'bold' }}>
              Request a call back
            </Typography>
          </Stack>
          <Button
            variant="contained"
            size="small"
            onClick={() => navigate('/contact-us')}
            sx={{
              backgroundColor: '#0057FF',
              borderRadius: '20px',
              textTransform: 'none',
              fontWeight: 'bold',
              px: 2,
              py: 1,
              '&:hover': { backgroundColor: '#0040cc' },
            }}
          >
            Request Now
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default CallbackBanner;
 