import { Box, Container, Typography, Button } from '@mui/material';
import React from 'react';

import logo1 from '../../Assets/Images/clilogo1.png';
import logo2 from '../../Assets/Images/clilogo2.png';
import logo3 from '../../Assets/Images/clilogo3.png';
import logo4 from '../../Assets/Images/clilogo4.png';
import logo5 from '../../Assets/Images/clilogo5.png';
import logo6 from '../../Assets/Images/clilogo6.png';
import logo7 from '../../Assets/Images/clilogo7.png';
import logo8 from '../../Assets/Images/clilogo8.png';
import logo9 from '../../Assets/Images/clilogo9.png';
import logo10 from '../../Assets/Images/clilogo10.png';
import logo11 from '../../Assets/Images/clilogo11.png';
import { useNavigate } from 'react-router-dom';

const Clients = () => {

    const navigate = useNavigate()

    const logoArray = [
        logo1, logo2, logo3, logo4, logo5, logo6,
        logo7, logo8, logo9, logo10, logo11,
    ];

    const infiniteLogos = [...logoArray, ...logoArray, ...logoArray, ...logoArray, ...logoArray,];

    return (
        <Box sx={{ py: 4 }}>
            <Container>
                <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1, fontSize: '40px' }}>
                        <span style={{ textDecoration: 'underline', textDecorationColor: '#FF8900', textDecorationThickness: '3px',
                                        textUnderlineOffset: '5px' }}>Our</span> Clients
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 1 }}>
                        Our collaboration with them has been exceptionally rewarding.
                    </Typography>
                    <Typography variant="body1" color="grey">
                    We take pride in forging long-term partnerships with esteemed clients around the world by consistently delivering exceptional IT solutions.                    </Typography>
                </Box>
            </Container>

            <Box
                sx={{
                    overflow: 'hidden',
                    mt: 5,
                    width: '100%',
                    py: 2,
                }}
            >
                <Box
                    className="scroll-container"
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        animation: 'scroll 10s linear infinite', // faster scroll
                        '&:hover': {
                            animationPlayState: 'paused',
                        },
                    }}
                >
                    {infiniteLogos.map((logo, index) => (
                        <Box loading="lazy" 
                            key={index}
                            component="img"
                            src={logo}
                            alt={`client-logo-${index}`}
                            sx={{
                                height: { xs: 40, sm: 60, md: 80 }, // Responsive image height
                                width: 'auto',
                                mx: { xs: 2, sm: 3, md: 5 },
                                paddingBottom: '40px',
                                filter: 'grayscale(100%)',
                                transition: 'filter 0.1s ease',
                                '&:hover': {
                                    filter: 'grayscale(0%)',
                                },
                            }}
                        />
                    ))}
                </Box>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <Button disableRipple disableFocusRipples variant="contained" color="primary" style={{
                    padding: '8px 30px', borderRadius: '20px',
                    '&:hover': {
                        backgroundColor: 'primary', // maintain primary color on hover
                        boxShadow: 'none', // remove ripple effect
                        cursor: 'pointer' // maintain pointer cursor on hover
                    }
                }} onClick={()=>navigate('/our-clients')}>
                    View All
                </Button>
            </Box>

            {/* Keyframes for scroll animation */}
            <style>
                {`
          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-100%);
            }
          }
        `}
            </style>
        </Box>
    );
};

export default Clients;
