import React from "react";
import { Container, Grid, Typography, Card, CardContent, Box } from "@mui/material";
import ios from '../assets/ios.png'
import andriod from '../assets/social.png'
import ux from '../assets/ux-design.png'
import secure from '../assets/secure-shield.png'
import api from '../assets/api.png'
import more from '../assets/app.png'
import agile from '../assets/agile.png'
import maintain from '../assets/maintenance.png'
import useResponsive from "../../../Hooks/useResponsive";

const WhyChooseUs = () => {
    const {isSmallScreen} = useResponsive()
    const points = [
        {
            text: "Custom Android and iOS application development to meet diverse business needs.",
            icon: ios,
        },
        {
            text: "Expertise in building high-performance native and cross-platform mobile applications.",
            icon: andriod,
        },
        {
            text: "End-to-end mobile app development services, including UI/UX design, development, and deployment.",
            icon: ux,
        },
        {
            text: "Scalable and secure mobile apps with cloud integration, AI-powered solutions, and data-driven insights.",
            icon: secure,
        },
        {
            text: "Agile development methodology ensuring rapid delivery and seamless execution.",
            icon: agile,
        },
        {
            text: "Third-party API integration, including payment gateways, location services, and social media.",
            icon: api,
        },
        {
            text: "Ongoing app maintenance and support, ensuring performance optimization and regular updates.",
            icon: maintain,
        },
        {
            text: "Industry-specific mobile solutions for healthcare, e-commerce, fintech, education, and more.",
            icon: more,
        },
    ];


    return (
        <Container sx={{ py: 10 }}>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <Box sx={{ width: { sm: '100%', xs: '100%', lg: '80%', md: '80%' } }}>
                    <Typography variant="h4" color="primary.main" fontWeight="bold" textAlign="center" mb={3}>
                        Why Choose Us?
                    </Typography>
                    <Typography variant="body1" textAlign="center" fontWeight={500} color="text.primary" mb={5}>
                        With 7+ years of expertise in mobile application development, we craft top-quality Android and iOS apps tailored to your business needs. Our solutions focus on performance, scalability, and user experience, ensuring your app stands out in the competitive market.
                    </Typography>
                </Box>
            </Box>
            <Grid container spacing={3}>
                {points.map((item, index) => (
                    <Grid item xs={12} sm={6} key={index} width={isSmallScreen ? '100%' : '48.5%'} >
                        <Card
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                p: 2,
                                boxShadow: 'none',
                                border: '1px solid lightgrey',
                                borderRadius: 2,
                                background: "#f8f9fa",
                                transition: "0.3s",
                                height: '100px',
                                gap: 2,

                                "&:hover": { transform: "scale(1.02)", },
                            }}
                        >
                            <img loading='lazy'  src={item.icon} width={50} />
                            {/* <CardContent sx={{ p: 0 }}> */}
                            <Typography variant="body1" fontWeight="500">
                                {item.text}
                            </Typography>
                            {/* </CardContent> */}
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
};

export default WhyChooseUs;
