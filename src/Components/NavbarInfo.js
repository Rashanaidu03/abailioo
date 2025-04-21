import React from 'react';
import { Box, Typography } from '@mui/material';
import india from '../Assets/Images/india.png'
import usa from '../Assets/Images/usa.png'

const NavbarInfo = () => {
    return (
        <Box  sx={{
                backgroundColor: '#f4f4f4', display: 'flex',
                justifyContent: 'flex-end',  alignItems: 'center',
                padding: '8px 16px', gap: 4, fontSize: '14px',
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <img src={india} height={25} width={35}/>
                <Typography component="span" >040-40261333</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <img src={usa} height={25} width={35}/>
                <Typography component="span" >+44-77362092</Typography>
            </Box>
           
        </Box>
    );
};

export default NavbarInfo;
