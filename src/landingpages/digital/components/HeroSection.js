
import { Container, Box, Typography, Button } from '@mui/material';
import React from 'react';
import useResponsive from '../../../Hooks/useResponsive';
import bgRight from '../../../Assets/Images/abiliobg.png';


const HeaderSection = () => {
    const { isSmallScreen } = useResponsive();

    const navItems = [

        { label: "Contact Us", id: "contact-us" },
    ]

    return (
        <>
            <Box sx={{
                background: 'linear-gradient(to bottom, #ffffff 0%, #2c64e3 40%, #2c64e3 100%)',
            }}>


                <Container >

                    <Box
                        sx={{
                            // background: 'linear-gradient(to bottom, #ffffff 0%, #2c64e3 40%, #2c64e3 100%)',
                            height: isSmallScreen ? '60vh' : '100vh',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            textAlign: 'center',
                            color: 'white',
                            px: 2,
                            position: 'relative'
                        }}
                    >
                        <Box loading='lazy' component="img" src={bgRight}
                            alt="Background Right"
                            sx={{
                                position: 'absolute',
                                right: isSmallScreen ? 10 : 0,
                                bottom: isSmallScreen ? 10 : 2,
                                height: isSmallScreen ? '40%' : '80%',
                                opacity: 1,
                                pointerEvents: 'none',
                                zIndex: 0,
                            }}
                        />

                        {/* Logo and Contact */}

                        <Container>

                            {/* Main Heading */}
                            <Typography variant={isSmallScreen ? "h5" : "h2"}  component="h2"  sx={{ fontWeight: 900, mb: 2,fontSize: isSmallScreen ? 'auto' : '60px' }}
                            >
                                Grow
                            </Typography>
                            <Typography variant={isSmallScreen ? "h4" : "h2"} component="h2"
                                sx={{ fontWeight: 800, color: '#FFA500', lineHeight: isSmallScreen ? '40px' : 'auto', mb: 2, }}>
                                Smarter. Faster. Bigger.
                            </Typography>
                            <Typography variant="subtitle1" sx={{ maxWidth: 800, mx: 'auto', mb: 3, fontSize: isSmallScreen ? '0.9rem' : '1rem' }}   >
                                Targeted digital marketing strategies designed to boost visibility, drive engagement, and grow your brand.
                            </Typography>

                            <Button variant="contained" href={`#${navItems[0].id}`}
                                sx={{
                                    backgroundColor: '#24D17D', color: 'white',
                                    fontWeight: 600, fontSize: isSmallScreen ? '0.9rem' : '1rem',
                                    px: isSmallScreen ? 3 : 4, py: isSmallScreen ? 1 : 1.5,
                                    borderRadius: '8px', boxShadow: 3, textTransform: 'none',
                                }}   >
                                Get A Quote
                            </Button>
                        </Container>
                    </Box>
                </Container>
            </Box>
        </>
    );
};

export default HeaderSection;
