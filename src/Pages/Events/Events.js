import React from 'react'
import ourevenheadingimg from "../../Assets/Images/ourevenheadingimg.png"
import Header from '../../Common/Header'
import { Box, Container, Grid, Typography } from '@mui/material'
import galleryImg1 from "../../Assets/Images/GalleryImg.png"
import galleryImg2 from "../../Assets/Images/galleryimage2.png"
import galleryImg3 from "../../Assets/Images/galleryimage3.png"
import galleryImg4 from "../../Assets/Images/galleryimage4.png"
import useResponsive from '../../Hooks/useResponsive'
import NavbarInfo from '../../Components/NavbarInfo'
import Navbar from '../../Components/Navbar'
import Footer from '../../Components/Footer'

const Events = () => {
    const galleryImages = [
        galleryImg1, galleryImg2, galleryImg3, galleryImg4
    ]
    const { isSmallScreen, isMediumScreen } = useResponsive()
    return (
        <>
            <Box sx={{ position: "sticky", top: 0, zIndex: 9999, backgroundColor: "#FFFFFF" }}>
                <NavbarInfo />
                <Navbar />
            </Box>
            <Box sx={{
                width: "100%"
            }}>
                <Header
                    backgroundColor="#2B58D6E5" backgroundImage={ourevenheadingimg}
                    title="Our Events" description="Discover the experiences that bring innovation to life."
                />
            </Box>
            <Container>
                <Box sx={{ mt: 3 }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', textDecoration: 'underline', textDecorationColor: '#FF8900', textDecorationThickness: '3px', textUnderlineOffset: '10px' }}>
                        Gallery
                    </Typography>

                    <Box sx={{ marginTop: "20px", display: "flex", gap: "20px", flexWrap: "wrap" }}>
                        {galleryImages.map((img, index) => (
                            <img loading="lazy" key={index} src={img} style={{ width: "360px", height: "300px" }} alt={`Gallery ${index + 1}`} />
                        ))}
                    </Box>

                </Box>
                <Box sx={{ mt: 3, mb: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', textDecoration: 'underline', textDecorationColor: '#FF8900', textDecorationThickness: '3px', textUnderlineOffset: '10px' }}>
                        Videos
                    </Typography>

                    <Box sx={{ marginTop: "20px", display: "flex", gap: "20px", flexWrap: "wrap" }}>
                        {galleryImages.map((img, index) => (
                            <img loading="lazy" key={index} src={img} style={{ width: "360px", height: "300px" }} alt={`Gallery ${index + 1}`} />
                        ))}
                    </Box>

                </Box>
            </Container>
            <Footer />
        </>
    )
}

export default Events