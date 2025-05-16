import React, { useEffect, useState } from 'react';
import { Box, Grid, Typography, Container, Button } from '@mui/material';
import NavbarInfo from '../../Components/NavbarInfo';
import Navbar from '../../Components/Navbar';
import { Helmet } from 'react-helmet';
import Header from '../../Common/Header';
import AOS from 'aos';
import 'aos/dist/aos.css';


import PortfolioImg from '../../Assets/Images/Maskgroup.png';


import Footer from '../../Components/Footer';
import useResponsive from '../../Hooks/useResponsive';
import { useNavigate } from 'react-router-dom';
import portfolio from '../../Json/portfolio';


const Portfolio = () => {
    const [selectedCompany, setSelectedCompany] = useState(null);
    const { isSmallScreen } = useResponsive();
    const navigate = useNavigate()
    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    const handleViewMore = (item) => {
        navigate(`/portfolios/${item.name}`, { state: item })
    };



    return (
        <>
            <Box sx={{ position: "sticky", top: 0, zIndex: 9999, backgroundColor: "#FFFFFF" }}>
                <NavbarInfo />
                <Navbar />
            </Box>

            <Helmet>
                <title>Portfolio's| Abilio IT Solutions | Empowering Leading Businesses</title>
                <meta name="description"
                    content="At Abilio IT Solutions, our clients range from startups and small businesses to large enterprises across various industries."
                />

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
                    height="0"
                    width="0"
                    style={{ display: 'none', visibility: 'hidden' }}
                    title="gtm"
                ></iframe>
            </noscript>

            <Header
                backgroundColor='linear-gradient(90deg, rgba(43, 88, 214, 0.9) 0%, rgba(255, 162, 0, 0.9) 100%)'
                backgroundImage={PortfolioImg}
                title="Portfolio"
                description="Explore the diverse projects we've successfully completed, from innovative startups to enterprise solutions."
            />

            <Container sx={{ mt: 6 }}>
                <Grid container spacing={5}>
                    {portfolio.map((item, index) => (
                        <Grid item size={{ xs: 12, md: 6 }} key={index}>
                            <Box
                                data-aos="fade-right"
                                sx={{
                                    height: { xs: 'auto', md: '65vh' },
                                    display: 'flex', p: isSmallScreen ? '10px 0 10px 0' : "auto",
                                    justifyContent: 'center', alignItems: 'center',
                                    flexDirection: 'column', textAlign: 'center', borderRadius: 3,
                                    boxShadow: 1, color: '#fff',
                                    backgroundImage: `url(${item.backgroundImage})`,
                                    backgroundSize: 'cover', backgroundPosition: 'center',
                                    position: 'relative', overflow: 'hidden',
                                    transition: 'transform 0.5s ease',
                                    '&:hover': {
                                        backgroundSize: '110%',
                                    },
                                    '&:hover .zoom-in-img': {
                                        transform: 'scale(1.1)',
                                    },
                                }}
                            >
                                <Typography variant="h6" sx={{ mb: 2 }}>{item.name}</Typography>
                                <Box
                                    component="img"
                                    src={item.appPreview} // Correct usage of appPreview image
                                    alt="Preview"
                                    className="zoom-in-img"
                                    sx={{
                                        height: { xs: '200px', md: '250px' },
                                        width: '50%',
                                        boxShadow: 4,
                                        borderRadius: 2,
                                        mb: 1,
                                        transition: 'transform 0.5s ease',
                                    }}
                                />
                                <Button
                                    variant="outlined"
                                    onClick={() => handleViewMore(item)}
                                    sx={{
                                        mt: 4,
                                        backgroundColor: 'transparent',
                                        color: '#fff',
                                        border: '1px solid #fff',
                                        px: 4,
                                        borderRadius: 3,
                                        textTransform: 'none',
                                    }}
                                >
                                    View More
                                </Button>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Container>

            <Box sx={{ mt: 3 }}>
                <Footer />
            </Box>
        </>
    );
};

export default Portfolio;


