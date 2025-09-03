import React from 'react';
import { Box, Container, Typography } from '@mui/material';

import india from '../Assets/Images/india.png';
import usa from '../Assets/Images/usa.png';
import useResponsive from '../Hooks/useResponsive';

const NavbarInfo = () => {
    const { isSmallScreen } = useResponsive();

    return (

        <Box sx={{ backgroundColor: '#ff9d00' }}>
            <Container>
                <Box sx={{
                    display: 'flex', justifyContent: isSmallScreen ? 'space-between' : 'flex-end',
                    alignItems: 'center', paddingY: 1, gap: 4, fontSize: '14px', flexWrap: 'wrap',
                }} >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <img loading='lazy' src={india} height={25} width={35} alt='Indian' />
                        <Typography component="span" color='#4263eb' fontWeight='bold'>040-40261333</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <img loading='lazy' src={usa} height={25} width={35} alt='USA' />
                        <Typography component="span"  fontWeight='bold' color='#4263eb'>+44-77362092</Typography>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default NavbarInfo;
