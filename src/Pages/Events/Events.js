import React from 'react'
import ourevenheadingimg from "../../Assets/Images/ourevenheadingimg.png"
import Header from '../../Common/Header'
import { Box, Container, Typography } from '@mui/material'
import galleryImg1 from "../../Assets/Images/GalleryImg.png"
import galleryImg2 from "../../Assets/Images/galleryimage2.png"
import galleryImg3 from "../../Assets/Images/galleryimage3.png"
import galleryImg4 from "../../Assets/Images/galleryimage4.png"
import Event1 from "../../Assets/Images/Event1.webp"
import Event2 from "../../Assets/Images/Event2.webp"
import Event3 from "../../Assets/Images/Event3.webp"
import Event4 from "../../Assets/Images/Event4.webp"
import Event5 from "../../Assets/Images/Event5.webp"
import Event6 from "../../Assets/Images/Event6.webp"
import Event7 from "../../Assets/Images/Event7.webp"



import useResponsive from '../../Hooks/useResponsive'
import NavbarInfo from '../../Components/NavbarInfo'
import Navbar from '../../Components/Navbar'
import Footer from '../../Components/Footer'
import { Helmet } from 'react-helmet'

const Events = () => {
    const galleryImages = [galleryImg1, galleryImg2, galleryImg3, galleryImg4, Event1, Event2, Event3,Event4,Event5,Event6,Event7 ]
    const { isSmallScreen, isMediumScreen } = useResponsive()
    return (
        <>
            <Box sx={{ position: "sticky", top: 0, zIndex: 9999, backgroundColor: "#FFFFFF" }}>
                <NavbarInfo />
                <Navbar />
            </Box>
            <Helmet>
                <title>Events & Celebrations at Abilio IT Solutions | Fostering Innovation & Team Spirit</title>
                <meta name="description" content=" Discover the vibrant events and celebrations at Abilio IT Solutions, where we celebrate achievements, foster innovation, and strengthen our team culture." />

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
                    height="0"
                    width="0"
                    style={{ display: 'none', visibility: 'hidden' }}
                    title="gtm"
                ></iframe>
            </noscript>
            <Box sx={{ width: "100%" }}>
                <Header
                    backgroundColor="#2B58D6E5" backgroundImage={ourevenheadingimg}
                    title="Our Events" description="Discover the experiences that bring innovation to life."
                />
            </Box>
            <Container>
                <Box sx={{ mt: 3, mb: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', textDecoration: 'underline', textDecorationColor: '#FF8900', textDecorationThickness: '3px', textUnderlineOffset: '10px' }}>
                        Gallery
                    </Typography>

                    <Box sx={{ marginTop: "20px", display: "flex", gap: "20px", flexWrap: "wrap" }}>
                        {galleryImages.map((img, index) => (
                            <img loading="lazy" key={index} src={img} style={{ width: "360px", height: "300px" }} alt={`Gallery ${index + 1}`} />
                        ))}
                    </Box>

                </Box>
                {/* <Box sx={{ mt: 3, mb: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', textDecoration: 'underline', textDecorationColor: '#FF8900', textDecorationThickness: '3px', textUnderlineOffset: '10px' }}>
                        Videos
                    </Typography>

                    <Box sx={{ marginTop: "20px", display: "flex", gap: "20px", flexWrap: "wrap" }}>
                        {galleryImages.map((img, index) => (
                            <img loading="lazy" key={index} src={img} style={{ width: "360px", height: "300px" }} alt={`Gallery ${index + 1}`} />
                        ))}
                    </Box>

                </Box> */}
            </Container>
            <Footer />
        </>
    )
}

export default Events