import React from 'react';
import { Box, Button, Typography, Stack } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import { Navigate, useNavigate } from 'react-router-dom';

const CallbackBanner = () => {
    const navigate =useNavigate()
  return (
    <Box
      sx={{
        bgcolor: '#FFA500', // orange background
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        px: 3,
        py: 3,
        width: 'auto',
      }}
    >
      <Stack direction="row" alignItems="center" spacing={1}>
        <PersonIcon sx={{ color: 'white' }} />
        <Typography variant="h5" sx={{ color: 'white', fontWeight: 'bold' }}>
          Request a call back
        </Typography>
      </Stack>
      <Button variant="contained" size="small" onClick={()=>navigate('/contact-us')}
        sx={{
          backgroundColor: '#0057FF', borderRadius: '20px',
          textTransform: 'none', fontSize: '0.75rem', px: 2,py:1,
          '&:hover': { backgroundColor: '#0040cc',   },
        }}
      >
        Request Now
      </Button>
    </Box>
  );
};

export default CallbackBanner;
