import React from "react";
import { Box, Container, Typography } from "@mui/material";
import realEstateImage from'../assets/house.png'
import mediaImage from '../assets/news-report.png'
import businessImage from '../assets/cooperation.png'
import ecommerceImage from '../assets/ecommerce.png'
import educationImage from '../assets/school.png'
import productImage from '../assets/enlargement.png'



const servicesJson = [
    {
        "name": "Business Website Development",
        "image": businessImage,
        "description": "We specialize in business website development, creating professional, responsive, and user-friendly websites tailored to meet the unique needs of your business. Our designs enhance your brand’s presence and drive results in a competitive marketplace."
    },
    {
        "name": "Ecommerce Website Development",
        "image": ecommerceImage,
        "description": "Our ecommerce website development services offer scalable, secure, and high-performance online stores. We focus on creating seamless shopping experiences with optimized checkout, payment integration, and mobile-first design."
    },
    {
        "name": "Product Development",
        "image": productImage,
        "description": "Our product development services are designed to take your idea from concept to launch. We focus on creating scalable, innovative products with a user-centric approach, ensuring your product is functional, intuitive, and ready for market success."
    },
    {
        "name": "Real Estate Website Development",
        "image": realEstateImage,
        "description": "We create customized real estate websites that offer advanced search functionality, property listings, and user-friendly interfaces. Our real estate websites are designed to be responsive, mobile-friendly, and optimized for SEO to help you reach more potential buyers and sellers."
    },
    {
        "name": "Educational Website Development",
        "image": educationImage,
        "description": "We specialize in building educational websites with interactive features such as course catalogs, online registrations, and learning management systems (LMS). Our educational websites are designed to enhance user engagement and streamline the learning process."
    },
    {
        "name": "News and Media Website Development",
        "image": mediaImage,
        "description": "We design dynamic news and media websites with real-time updates, multimedia integration, and responsive layouts. Our solutions include content management systems (CMS) for easy content updates and high-performance optimization for large-scale traffic."
    }
];



const OurServices = () => {
    return (
        <Container sx={{py:4}}>
            <Box>
                <Typography 
                    variant="h4" 
                    sx={{
                        textAlign: 'center', 
                        my: 1, 
                        color:'primary.main',
                        fontWeight:600
                    }}
                >
                    Our Services
                </Typography>
                <Typography 
                    variant="body1" 
                    color="textSecondary" 
                    sx={{ textAlign: 'center', mb: 4 }}
                >
                    We offer a wide range of development services to build modern, scalable, and high-performance applications.
                </Typography>
            </Box>
            <Box sx={{ flexGrow: 1, p: { xs: 1, sm: 1, md: 3, lg: 1 }, textAlign: "", my: 2 }}>
                <Box
                    sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "center",
                        gap: 2,
                    }}
                >
                    {servicesJson.map((service, index) => (
                        <Box
                        key={index}
                        sx={{
                            width: { xs: '100%', sm: '100%', md: '45%', lg: '32%' },
                            border: "1px solid #ddd",
                            borderRadius: "2px",
                            p: 2,
                            textAlign: "left",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "start",
                            justifyContent: "center",
                            minHeight: "270px",
                            backgroundColor: "#fff",
                            transition: "0.3s",
                            "&:hover": {
                                backgroundColor: "primary.main",
                                color: "white",
                                "& h6, & p": {  // Ensure text turns white
                                    color: "white",
                                },
                            },
                            "&:hover img": {
                                filter: "brightness(0) invert(1)",
                                // padding:'30px',
                                // borderRadius:'50%'
                            }
                        }}
                    >
                        <Box component="img"    loading="lazy" src={service.image} alt={service.name} sx={{ width: 60, height: 60, mb: 2, textAlign:'left' }} />
                        <Typography variant="h6" color="primary.main" width={'100%'} >
                            {service.name}
                        </Typography>
                        <Typography variant="body2" color="grey" sx={{ mt: 1 }}>
                            {service.description}
                        </Typography>
                    </Box>
                    
                    ))}
                </Box>
            </Box>
        </Container>
    );
};

export default OurServices;
