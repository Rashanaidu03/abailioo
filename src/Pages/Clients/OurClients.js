import React from 'react';
import { Box, Grid, Typography, Card, CardMedia, Container } from '@mui/material';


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
import logo12 from '../../Assets/Images/clilogo12.png';
import logo13 from '../../Assets/Images/clilogo13.png';
import logo14 from '../../Assets/Images/clilogo14.png';
import logo15 from '../../Assets/Images/clilogo15.png';
import logo16 from '../../Assets/Images/clilogo16.png';
import logo17 from '../../Assets/Images/clilogo17.png';
import logo18 from '../../Assets/Images/clilogo18.png';
import logo19 from '../../Assets/Images/clilogo19.png';
import logo20 from '../../Assets/Images/clilogo20.png';
import logo21 from '../../Assets/Images/clilogo21.png';

import clientbg from '../../Assets/Images/clientbg.png'
import Header from '../../Common/Header';
import useResponsive from '../../Hooks/useResponsive';

const logos = [
    { name: 'Infovision', file: logo1 },
    { name: 'Pure Software', file: logo2 },
    { name: 'PrimeSoft', file: logo3 },
    { name: 'Persistent', file: logo4 },
    { name: 'Intelliswift', file: logo5 },
    { name: 'Procorp Systems', file: logo6 },
    { name: 'Sevaki', file: logo7 },
    { name: 'Techniverse Software', file: logo8 },
    { name: 'CVR News', file: logo9 },
    { name: 'LTIMindtree', file: logo10 },
    { name: 'Tiger Analytics', file: logo11 },
    { name: 'CVR Health', file: logo12 },
    { name: 'CVR English', file: logo13 },
    { name: 'J.P.Morgan', file: logo14 },
    { name: 'Lancesoft', file: logo15 },
    { name: 'Concentrix', file: logo16 },
    { name: 'Realpage', file: logo17 },
    { name: 'Paytm', file: logo18 },
    { name: 'Microsoft', file: logo19 },
    { name: 'HP', file: logo20 },
    { name: 'IBM', file: logo21 },
];

const OurClients = () => {
    const { isSmallScreen } = useResponsive()
    return (
        <>
            <Box>
                <Header
                    backgroundColor="#2B58D6E5"
                    backgroundImage={clientbg}
                    title="Our Clients"
                    description="Discover the diverse range of companies and organizations that trust us to deliver exceptional 
                    solutions tailored to their needs."
                />
            </Box>
            <Container>

                <Box sx={{ py: 4 }}>
                    <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1, fontSize: '40px', mb: 3 }}>
                        <span style={{
                            textDecoration: 'underline', textDecorationColor: '#FF8900', textDecorationThickness: '3px',
                            textUnderlineOffset: '5px'
                        }}>Clients</span>
                    </Typography>

                    <Grid container spacing={isSmallScreen ? 2 : 6}>
                        {logos.map((logo, index) => (
                            <Grid item xs={12} sm={6} md={3} key={index} >
                                <Box
                                    sx={{
                                        position: 'relative',
                                        borderRadius: 2,
                                        overflow: 'hidden',
                                        boxShadow: 2,
                                        backgroundColor: '#fff',
                                        transition: '0.3s',
                                        '&:hover .overlay': {
                                            opacity: 1,
                                            transform: 'translateY(0)',
                                        },
                                        display: 'flex',
                                       
                                        justifyContent: 'space-around !important'
                                    }}
                                >
                                    <Box
                                        elevation={0}
                                        sx={{
                                            height: 120,
                                            width: isSmallScreen ? 150 : 200,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            p: 2,
                                        }}
                                    >
                                        <img
                                       
                                            src={logo.file}
                                            alt={logo.name}
                                            style={{
                                                maxHeight: 80,
                                                maxWidth: '100%',
                                                objectFit: 'contain',
                                            }}
                                        />
                                    </Box>
                                    <Box
                                        className="overlay"
                                        sx={{
                                            position: 'absolute',
                                            bottom: 0,
                                            right: 0,
                                            width: '50%',
                                            textAlign: 'center',
                                            backgroundColor: '#003f88',
                                            color: 'white',
                                            py: 1,
                                            fontSize: '14px',
                                            opacity: 0,
                                            transition: 'all 0.3s ease',
                                            transform: 'translateX(100%)',
                                        }}
                                    >
                                        {logo.name}
                                    </Box>

                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            </Container>
        </>


    );
};

export default OurClients;