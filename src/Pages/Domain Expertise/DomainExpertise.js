import { Box, Container, Grid, Typography } from '@mui/material'
import React from 'react'
import Header from '../../Common/Header'
import domainExpertise from "../../Assets/Images/domainExpert.png"
import degitalMerketing from "../../Assets/Images/Marketing.png"
import healthcare from "../../Assets/Images/healthcare.png"
import graph from "../../Assets/Images/graph.png"
import graduation from "../../Assets/Images/graduation.png"
import governament from "../../Assets/Images/governament.png"
import eCommerers from "../../Assets/Images/e-commers.png"
import conference from "../../Assets/Images/conference.png"
import useResponsive from '../../Hooks/useResponsive'
import NavbarInfo from '../../Components/NavbarInfo'
import Navbar from '../../Components/Navbar'
import Footer from '../../Components/Footer'
import { Helmet } from 'react-helmet'

const DomainExpertise = () => {

    const domainExpert = [
        {
            image: degitalMerketing,

            designation: "We create digital media to cause impact. With photos and videos crafted for performance, we’ve perfected the art of digital media over the years.",
            heading: "Digital Media",
        },
        {
            image: healthcare,

            designation: "Every life is precious. From small-scale HealthTech startups to enterprise level creation and integration, we’ve gathered the toolkit to guarantee us success.",
            heading: "Healthcare",
        },
        {
            image: conference,

            designation: "Make it easy on-ground, leave customers satisfied. With our ability to build high functioning apps and integrations for restaurants, we guarantee a great customer experience - from ordering till billing.",
            heading: "Restaurants",
        },
        {
            image: conference,

            designation: "Propel the message, spread the word. By building websites and apps for prominent political parties in India, we speak on behalf of these representatives, to India, our nation.",
            heading: "Political",
        },
        {
            image: eCommerers,

            designation: "You live online, your customers live offline. With websites and apps that can handle simultaneous orders, we ensure your customers love the interactions and the ease of purchase.",
            heading: "Ecommerce",
        },
        {
            image: graduation,

            designation: "From EdTech apps/websites to CRMs for speciality cases, we ensure that gaining an education isn’t a task, it’s a pleasure.",
            heading: "Education",
        },
        {
            image: governament,

            designation: "Build for the billion, prepare for the next million. With websites and apps, accessible in multiple languages, we’ve built some of the most exquisite high-functioning portals.",
            heading: "Government",
        },
        {
            image: graph,
            designation: "From banks till small-scale institutions, we’ve built safe, trusted, reliable portals for the population of today to access.",
            heading: "Financial",
        },


    ];
    const { isSmallScreen, isMediumScreen } = useResponsive()
    return (
        <>
            <Box sx={{ position: "sticky", top: 0, zIndex: 9999, backgroundColor: "#FFFFFF" }}>
                <NavbarInfo />
                <Navbar />
            </Box>
            <Helmet>
                {/* Google Tag Manager */}
                <title>DOMAIN EXPERTISE</title>
                <meta name="description" content="Our team brings extensive domain expertise across diverse industries, allowing us to provide tailored solutions that address the specific needs of each sector." />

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

            <Box sx={{
                width: "100%"
            }}>
                <Header
                    backgroundColor="linear-gradient(90deg, rgba(38, 210, 135, 0.9) 0%, rgba(255, 162, 0, 0.9) 100%)"
                    backgroundImage={domainExpertise}
                    title="Domain Expertise"
                    description="Scalable technology solutions tailored for business growth."
                />
            </Box>

            <Container>
                <Box>
                    <Box sx={{ marginTop: "30px", }}>
                        <Box sx={{ mb: 3 }}>
                            <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }}>
                                Domain Expertise
                                <Box
                                    sx={{
                                        height: '4px',
                                        width: '40%',
                                        bgcolor: '#f59e0b',
                                        position: 'absolute',
                                        bottom: -8,
                                        left: 0,

                                    }}
                                />
                            </Typography>
                        </Box>
                        <Typography variant='body1'>These are some of the industries we’ve impacted through our specialized work.</Typography>
                    </Box>
                    <Box sx={{ marginTop: "20px", marginBottom: "20px" }}>
                        <Grid container spacing={3} >
                            {domainExpert.map((director, index) => (
                                <Grid item xs={12} size={isSmallScreen ? 12 : 4} key={index} sx={{
                                    border: "1px solid #D9D9D9", padding: "10px", borderRadius: "10px", display: "flex", flexDirection: "column", '&:hover': {
                                        backgroundColor: '#8BE7BF',

                                    },
                                }}>
                                    <Box>
                                        <img loading="lazy" width="40px"
                                            height="40px" src={director.image}
                                            alt={director.name}
                                        />
                                        <Box sx={{ textAlign: "" }}>
                                            <Typography variant="h6" component="div" color='#FFA200'>
                                                {director.heading}
                                            </Typography>

                                            <Typography variant="body2" color="text.secondary">
                                                {director.designation}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                </Box>
            </Container>
            <Footer />
        </>
    )
}

export default DomainExpertise