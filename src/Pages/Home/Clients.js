import { Box, Container, Typography, Button } from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router-dom';

// Logo imports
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
import logo22 from '../../Assets/Images/clilogo22.png';
import logo23a from '../../Assets/Images/clilogo23.1.png';
import logo24 from '../../Assets/Images/clilogo24.png';
import logo25 from '../../Assets/Images/IndianBookHouse.png';
import logo26 from '../../Assets/Images/logo32.webp';

const Clients = () => {
    const navigate = useNavigate();

    const logoArray = [
        logo1, logo2, logo3, logo4, logo5, logo6, logo8, logo9, logo10, logo11,
        // logo7,
        logo22, logo23a, logo24, logo25, logo26,
    ];

    // Duplicate logos once to simulate seamless scroll
    const infiniteLogos = [...logoArray, ...logoArray];

    return (
        <Box sx={{ py: 4 }}>
            <Container>
                <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1, fontSize: '40px' }}>
                        <span style={{
                            textDecoration: 'underline',
                            textDecorationColor: '#FF8900',
                            textDecorationThickness: '3px',
                            textUnderlineOffset: '5px',
                        }}>Our</span> Clients
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 1 }}>
                        Our collaboration with them has been exceptionally rewarding.
                    </Typography>
                    <Typography variant="body1" color="grey">
                        We take pride in forging long-term partnerships with esteemed clients around the world by consistently delivering exceptional IT solutions.
                    </Typography>
                </Box>
            </Container>

            {/* Scroll section */}
            <Box sx={{ overflow: 'hidden', mt: 5, py: 2, width: '100%' }}>
                <Box
                    className="scroll-container"
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        width: 'max-content',
                        animation: 'scroll 40s linear infinite',
                        '&:hover': {
                            animationPlayState: 'paused',
                        },
                    }}
                >
                    {infiniteLogos.map((logo, index) => (
                        <Box
                            loading="lazy"
                            key={index}
                            component="img"
                            src={logo}
                            alt={`client-logo-${index}`}
                            sx={{
                                height: { xs: 40, sm: 60, md: 80 },
                                width: 'auto',
                                minWidth: 80,
                                mx: { xs: 2, sm: 3, md: 5 },
                                paddingBottom: '40px',
                                filter: 'grayscale(100%)',
                                transition: 'filter 0.3s ease',
                                '&:hover': {
                                    filter: 'grayscale(0%)',
                                },
                            }}
                        />
                    ))}
                </Box>
            </Box>

            {/* View All button */}
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <Button
                    disableRipple
                    disableFocusRipple
                    variant="contained"
                    color="primary"
                    sx={{
                        px: 4,
                        py: 1,
                        borderRadius: '20px',
                        fontWeight: 'bold',
                    }}
                    onClick={() => navigate('/our-clients')}
                >
                    View All
                </Button>
            </Box>

            {/* Keyframes for scroll animation */}
            <style>
                {`
                    @keyframes scroll {
                        0% {
                            transform: translateX(0%);
                        }
                        100% {
                            transform: translateX(-50%);
                        }
                    }
                `}
            </style>
        </Box>
    );
};

export default Clients;
