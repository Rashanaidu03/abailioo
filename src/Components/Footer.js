import React, { useEffect, useState } from 'react';
import { Box, Grid, Typography, IconButton, Divider } from "@mui/material";
import { Container, styled } from '@mui/system';

import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import XIcon from '@mui/icons-material/X';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';

import Footerlogoone from '../Assets/Images/Footerlogoone.png';
import Footerlogotwo from '../Assets/Images/footerlogotwo.png';
import Footerlogothree from '../Assets/Images/footerlogothree.png';
import Footerlogofive from '../Assets/Images/footerlogofive.png';
// import playstore from '../Assets/Images/playstore.png';
// import appstore from '../Assets/Images/appstore.png';
import email from '../Assets/Images/mail.png';
import location from '../Assets/Images/location_on.png';
import call from '../Assets/Images/call.png';
import msme from '../Assets/Images/msmi.png'
import useResponsive from "../Hooks/useResponsive";
import { useNavigate } from "react-router-dom";
import CallbackBanner from "../Common/CallbackBanner";

const FooterContainer = styled(Box)(({ theme }) => ({
    backgroundColor: '#25292C',
    color: 'white',
    padding: theme.spacing(2),
    [theme.breakpoints.up('md')]: {
        padding: '45px 10px 10px 0',
    },
}));


const sites = [
    { label: 'Home', link: "/", log: "Navigated to home" },
    { label: 'About Us', link: "/about-us", log: "Navigated to About Us" },
    { label: 'Clients', link: '/our-clients', log: "Navigated to Clients" },
    // { label: 'Portfolio', link: '/portfolio', log: "Navigated to Portfolio" },
    { label: 'Contact Us', link: '/contact-us', log: "Navigated to Contact Us" },
    // { label: "Privacy Policy", link: '/', log: "Navigated to Contact Us" },
    // { label: "Terms And Conditions", link: '/', log: "Navigated to Contact Us" },
    // { label: "Download Brochure", link: '/', log: "Navigated to Contact Us" },
];

const digitStyle = {
    fontFamily: "'Orbitron', monospace",
    color: "limegreen",
    backgroundColor: "#000",
    padding: "0.3rem 0.6rem",
    borderRadius: "4px",
    margin: "0 2px",
    boxShadow: "0 0 5px #0f0",
    width: '25px',
    height: '18px',
    textAlign: 'center'
};

const Footer = () => {
    const navigate = useNavigate()
    const { isSmallScreen } = useResponsive()

    return (
        <>
            <CallbackBanner />
            <FooterContainer>
                <Container>

                    <Grid container spacing={8}>
                        {/* Certifications */}
                        <Grid item xs={12} sm={6} md={2} sx={{ width: { xs: '100%', md: '20%' } }}>
                            <Typography variant="h6" sx={{ fontWeight: 'bold' }} gutterBottom>
                                OUR CERTIFICATION
                            </Typography>
                            <Box sx={{
                                display: 'flex', justifyContent:isSmallScreen?"space-around": "space-between",
                                alignItems: 'center', gap: 2, mt: 4,
                            }}
                            >
                                <img loading="lazy" src={Footerlogoone} alt="ISO" width="70" height='70' />
                                <img loading="lazy" src={Footerlogotwo} alt="Otabu" width="70" height='70' />
                                <img loading="lazy" src={Footerlogothree} alt="EGAC" width="70" height='70' />
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: "space-evenly", alignItems: 'center', gap: 2, mt: 3 }}     >
                                <img loading="lazy" src={msme} alt="Otabu" width="70" height='70' />
                                <img loading="lazy" src={Footerlogofive} alt="EGAC" width="70" height='70' />
                            </Box>
                        </Grid>

                        <Grid item xs={12} sm={6} md={2} sx={{ width: { xs: '100%', md: '14%' },}}>
                            <Typography variant="h6" sx={{ fontWeight: 'bold',mb:3 }} gutterBottom>
                                DISCOVER MORE
                            </Typography>
                            {sites.map((item, index) => (
                                <Typography variant="body1" key={index} mt={1} sx={{
                                    color: '#f5f5f5', cursor: 'pointer', transition: 'all 0.3s ease-in-out',
                                    '&:hover': { color: '#fff', textShadow: '0 0 6px #ffffff', },
                                }} onClick={() => navigate(item.link)}
                                > {item.label}
                                </Typography>
                            ))}


                        </Grid>

                        {/* Contact Info */}
                        <Grid item xs={12} sm={12} md={4} sx={{ width: { xs: '100%', md: '31%' } }}>
                            <Typography variant="h6" sx={{ fontWeight: 'bold' }} gutterBottom>
                                CONTACT INFO
                            </Typography>

                            <Box
                                sx={{
                                    display: 'flex',
                                    flexDirection: { xs: 'column', md: 'row' }, // Column on small, row on medium+
                                    justifyContent: 'space-between',
                                    gap: 4,
                                    mt: 2,
                                    width: isSmallScreen ? 'auto' : '650px',       
                                    maxWidth: '1000px',    
                                    flexWrap: 'wrap',     
                                }}
                            >
                                {/* Hyderabad */}
                                <Box sx={{ flex: 1, minWidth: { xs: '100%', md: '45%' } }}>
                                    <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                                        Head Office - Hyderabad
                                    </Typography>
                                    <Box display="flex" alignItems="flex-start" mt={1}>
                                        <Box component="img" src={location} alt="location" sx={{ width: 20, height: 20, mt: '3px' }} />
                                        <Typography ml={1} variant="body2" sx={{ color: '#f5f5f5' }}>
                                            #102A Images Capital Park, Silicon Valley, Madhapur Hyderabad – 500081
                                        </Typography>
                                    </Box>
                                    <Box display="flex" alignItems="center" flexWrap="wrap" mt={1}>
                                        <Box component="img" src={email} alt="email" sx={{ width: 20, height: 20 }} />
                                        <Typography ml={1} variant="body2" sx={{ color: '#f5f5f5' }}>
                                            info@abilioit.com
                                        </Typography>
                                        <Box component="img" src={call} alt="call" sx={{ width: 20, height: 20, ml: 2 }} />
                                        <Typography ml={1} variant="body2" sx={{ color: '#f5f5f5' }}>
                                            040-40261333
                                        </Typography>
                                    </Box>
                                </Box>

                                {/* Bangalore */}
                                <Box sx={{ flex: 1, minWidth: { xs: '100%', md: '45%' } }}>
                                    <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                                        Bangalore
                                    </Typography>
                                    <Box display="flex" alignItems="flex-start" mt={1}>
                                        <Box component="img" src={location} alt="location" sx={{ width: 20, height: 20, mt: '3px' }} />
                                        <Typography ml={1} variant="body2" sx={{ color: '#f5f5f5' }}>
                                            Abilio IT Solutions Pvt Ltd, #C113, Ramagondanahalli, Whitefield - 560037
                                        </Typography>
                                    </Box>
                                    <Box display="flex" alignItems="center" flexWrap="wrap" mt={1} sx={{width:'350px'}}>
                                        <Box component="img" src={email} alt="email" sx={{ width: 20, height: 20 }} />
                                        <Typography ml={1} variant="body2" sx={{ color: '#f5f5f5' }}>
                                            info.bangalore@abilioit.com
                                        </Typography>
                                        <Box component="img" src={call} alt="call" sx={{ width: 20, height: 20, ml: 2 }} />
                                        <Typography ml={1} variant="body2" sx={{ color: '#f5f5f5' }}>
                                            080-40261333
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>




                            {/* UK */}
                            <Box>
                                <Typography variant="subtitle1" fontWeight="bold" mt={2}>United Kingdom</Typography>
                                <Box display="flex" alignItems="start" mt={1}>
                                    <img loading="lazy" src={location} />
                                    <Typography ml={1} variant="body2" sx={{ color: '#f5f5f5', width: '80%' }}>
                                        Abilio, 6-8 London Rd, Brighton and Hove, Brighton BN1 4JA.
                                    </Typography>
                                </Box>
                                <Box display="flex" alignItems="center" flexWrap="wrap">
                                    <img loading="lazy" src={email} />
                                    <Typography ml={1} variant="body2" sx={{ color: '#f5f5f5' }}>info@abilioit.com</Typography>
                                    <img loading="lazy" src={call} style={{ marginLeft: 8 }} />
                                    <Typography ml={1} variant="body2" sx={{ color: '#f5f5f5' }}>+44-77362092</Typography>
                                </Box>
                            </Box>
                        </Grid>

                        {/* Social & Apps */}


                    </Grid>
                    <Grid item xs={12} sm={6} md={2} sx={{mt:isSmallScreen?4:0 }} >
                        <Typography variant="h6" gutterBottom sx={{ color: '#f5f5f5', fontWeight: 'bold' }}>
                            FOLLOW US ON
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: { xs: 'start', md: 'flex-start' }, }}>
                            <IconButton component="a" href="https://www.facebook.com/abilioitsolutions/" target="_blank" rel="noopener noreferrer">
                                <FacebookIcon sx={{ color: 'white' }} />
                            </IconButton>

                            <IconButton component="a" href="https://www.instagram.com/abilio_it_solutions/" target="_blank" rel="noopener noreferrer">
                                <InstagramIcon sx={{ color: 'white' }} />
                            </IconButton>

                            {/* <IconButton component="a" href="https://www.threads.net/@abilio_it_solutions" target="_blank" rel="noopener noreferrer">
                                <XIcon sx={{ color: 'white' }} />
                            </IconButton> */}

                            <IconButton component="a" href="https://www.linkedin.com/company/abilioit-solutions/" target="_blank" rel="noopener noreferrer">
                                <LinkedInIcon sx={{ color: 'white' }} />
                            </IconButton>

                            <IconButton component="a" href="https://www.youtube.com/@AbilioITSolutionsPVTLTD" target="_blank" rel="noopener noreferrer">
                                <YouTubeIcon sx={{ color: 'white' }} />
                            </IconButton>

                        </Box>

                        {/* 
                        <Typography variant="h6" gutterBottom sx={{ color: '#f5f5f5', mb: 2 }}>OUR APPS</Typography>
                        <Box sx={{ display: 'flex', gap: 1, mb: 3, justifyContent: { xs: 'flex-start', md: 'flex-start' } }}>
                            <img loading="lazy" src={playstore} alt="Play Store" width="30" />
                            <img loading="lazy" src={appstore} alt="App Store" width="30" />
                        </Box> */}

                        {/* <Typography variant="body1" sx={{ color: '#f5f5f5', mb: 2 }} gutterBottom>VIEWS</Typography> */}
                        {/* <Box
                            display="flex" justifyContent={{ xs: 'flex-start', md: 'flex-start' }}
                            alignItems="center" sx={{ mt: 2 }}
                        >
                            {paddedCount.split("").map((digit, index) => (
                                <Typography key={index} sx={digitStyle}> {digit} </Typography>
                            ))}
                        </Box> */}


                    </Grid>
                    <Divider sx={{ borderColor: '#fff', py: 2, px: 1, width: '100%' }} />
                    <Box sx={{
                        display: 'flex', flexDirection: isSmallScreen ? 'column' : 'row',
                        alignItems: 'center', justifyContent: 'space-between', py: 2, px: 1,
                    }}
                    >
                        <Typography variant="body2"
                            sx={{ color: '#f5f5f5', textAlign: isSmallScreen ? 'center' : 'center' }} >
                            Copyright © 2018-2025&nbsp;
                            <Box component="span" onClick={() => navigate('/')} sx={{
                                '&:hover': {
                                    textDecoration: 'underline', cursor: 'pointer',
                                },
                            }}
                            > Abilio IT Solutions Pvt. Ltd.
                            </Box>
                            &nbsp;All Rights Reserved
                        </Typography>


                        <Box sx={{
                            display: 'flex', justifyContent: isSmallScreen ? 'center' : 'space-around', textAlign: 'center',
                            gap: isSmallScreen ? '12px' : '16px', cursor: 'pointer', flexWrap: isSmallScreen ? 'wrap' : 'nowrap',

                        }} >

                            <Typography variant="body2" sx={{
                                color: '#f5f5f5', cursor: 'pointer', transition: 'all 0.3s ease-in-out',
                                '&:hover': {
                                    color: '#fff', textShadow: '0 0 8px rgba(255, 255, 255, 1)',
                                }
                            }} onClick={() => navigate('/termsandconditions')} > Terms and Conditions</Typography>
                            <Typography variant="body2" sx={{
                                color: '#f5f5f5', cursor: 'pointer', transition: 'all 0.3s ease-in-out',
                                '&:hover': {
                                    color: '#fff', textShadow: '0 0 6px #ffffff',
                                }
                            }} onClick={() => navigate('/contact-us')} >Contact Us  </Typography>
                        </Box>
                    </Box>
                </Container>

            </FooterContainer>
        </>
    );
};

export default Footer;
