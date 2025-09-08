import React from 'react';
import { Box, Grid, Typography, Card, CardMedia, Container } from '@mui/material';

import clientbg from '../../Assets/Images/clientbg.png'
import Header from '../../Common/Header';
import useResponsive from '../../Hooks/useResponsive';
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
import logo22 from '../../Assets/Images/stellargs.png';
import logo23 from '../../Assets/Images/fud.png'
import logo24 from '../../Assets/Images/randstad.jpg'
import logo25 from '../../Assets/Images/exeevo.jpg'
import logo26 from '../../Assets/Images/Musquare.jpg'
import logo27 from '../../Assets/Images/datamatics.jpg'
import logo28 from '../../Assets/Images/clilogo22.png';
import logo29a from '../../Assets/Images/clilogo23.1.png';
import logo29 from '../../Assets/Images/clilogo23.png';
import logo30 from '../../Assets/Images/clilogo24.png';
import logo31 from '../../Assets/Images/IndianBookHouse.png';
import logo32 from '../../Assets/Images/logo32.webp';
import logo33 from '../../Assets/Images/logo33.webp';
import logo34 from '../../Assets/Images/logo34.webp';
import NavbarInfo from '../../Components/NavbarInfo';
import Navbar from '../../Components/Navbar';
import Footer from '../../Components/Footer';
import { Helmet } from 'react-helmet';



const logos = [
    { name: 'Infovision', file: logo1 },
    { name: 'Pure Software', file: logo2 },
    { name: 'PrimeSoft', file: logo3 },
    { name: 'Persistent', file: logo4 },
    { name: 'Intelliswift', file: logo5 },
    { name: 'Procorp Systems', file: logo6 },
    { name: 'Stellargs', file: logo22 },
    // { name: 'Sevaki', file: logo7 },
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
    { name: 'Fly Your Dream', file: logo23 },
    { name: 'Randstad', file: logo24 },
    { name: 'Exeevo', file: logo25 },
    { name: 'Musquare', file: logo26 },
    { name: 'Datamatics', file: logo27 },
    { name: 'Waffle House', file: logo28 },
    { name: 'Tea World', file: logo29a },
    { name: 'CNC Technics', file: logo30 },
    { name: 'Indian Book House', file: logo31 },
    { name: 'Vibrant PropMart', file: logo32 },
    { name: 'Earnivo Cuts', file: logo33 },
    { name: 'Mech 99', file: logo34 },

];

const OurClients = () => {
    const { isSmallScreen } = useResponsive()
    return (
        <>
            <Box sx={{ position: "sticky", top: 0, zIndex: 9999, backgroundColor: "#FFFFFF" }}>
                <NavbarInfo />
                <Navbar />
            </Box>

            <Helmet>
                <title>Our Valued Clients | Abilio IT Solutions | Empowering Leading Businesses</title>
                <meta name="description" content="At Abilio IT Solutions, our clients range from startups and small businesses to large enterprises across various industries. Join our list of satisfied clients today" />

                {/* Google Tag Manager */}
                <script>{`
                  (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                  })(window,document,'script','dataLayer','GTM-MCHFP96W');
                `}</script>
            </Helmet>

            <noscript>
                <iframe
                    src="https://www.googletagmanager.com/ns.html?id=GTM-MCHFP96W"
                    height="0" width="0" title="gtm"
                    style={{ display: 'none', visibility: 'hidden' }}

                ></iframe>
            </noscript>
            <Box>
                <Header
                    backgroundColor='linear-gradient(90deg, rgba(43, 88, 214, 0.9) 0%, rgba(0, 16,20, 0.9) 100%)'
                    backgroundImage={clientbg} title="Our Clients"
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
                                <Box sx={{
                                    position: 'relative', borderRadius: 2, overflow: 'hidden',
                                    boxShadow: 2, backgroundColor: '#fff', transition: '0.3s',
                                    '&:hover .overlay': {
                                        opacity: 1, transform: 'translateY(0)',
                                    }, display: 'flex', justifyContent: 'space-around !important'
                                }}
                                >
                                    <Box elevation={0}
                                        sx={{
                                            height: 130, width: isSmallScreen ? 150 : 200,
                                            display: 'flex', alignItems: 'center',
                                            justifyContent: 'center', p: 2,
                                        }}
                                    >
                                        <img loading="lazy" src={logo.file}
                                            alt={logo.name} style={{
                                                maxHeight: 80, maxWidth: '100%', objectFit: 'contain',
                                            }}
                                        />
                                    </Box>
                                    <Box className="overlay"
                                        sx={{
                                            position: 'absolute', bottom: 0, right: 0, width: '50%', textAlign: 'center',
                                            backgroundColor: '#0059d5', color: 'white', py: 1, fontWeight: 'bold', opacity: 0,
                                            transition: 'all 0.3s ease', transform: 'translateX(100%)', borderRadius: '3px'
                                        }} > {logo.name}
                                    </Box>

                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            </Container>
            <Footer />
        </>


    );
};

export default OurClients;