import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import appdev from '../assets/appdev.jpg'
import education from '../assets/education-app.png'
import health from '../assets/health-app.png'
import shopping from '../assets/shopping.png'
import realestate from '../assets/home-control.png'
import money from '../assets/money.png'
import mobiledev from '../assets/mobile-development.png'
import food from '../assets/food.png'
import gym from '../assets/shopping.png'
import travel from '../assets/travel.png'

const servicesJson = [
    {
        id: 1,
        title: "E-commerce App Development",
        description:
            "We create scalable and feature-rich e-commerce apps with seamless payment integration, user-friendly interfaces, and advanced analytics.",
        image: shopping,
    },
    {
        id: 2,
        title: "Education App Development",
        description:
            "Our education app solutions include e-learning platforms, live classes, quizzes, and interactive content to enhance learning experiences.",
        image: education,
    },
    {
        id: 3,
        title: "Healthcare App Development",
        description:
            "We build HIPAA-compliant healthcare apps with features like appointment scheduling, telemedicine, and patient management.",
        image: health,
    },
    {
        id: 4,
        title: "On-Demand Service App Development",
        description:
            "Develop custom on-demand service apps for food delivery, home services, and more with real-time tracking and secure payments.",
        image: mobiledev,
    },
    {
        id: 6,
        title: "Finance & Banking App Development",
        description:
            "Secure and efficient finance apps with features like mobile banking, investment tracking, and financial planning tools.",
        image: money,
    },
    {
        id: 7,
        title: "Real Estate App Development",
        description:
            "Build real estate apps with property listings, virtual tours, and AI-powered recommendations.",
        image: realestate,
    },
    {
        id: 8,
        title: "Travel & Tourism App Development",
        description:
            "Create travel apps with itinerary planning, hotel bookings, and real-time navigation features.",
        image: travel,
    },
    {
        id: 9,
        title: "Fitness & Wellness App Development",
        description:
            "Develop fitness apps with workout plans, health tracking, and personalized training sessions.",
        image: gym,
    },
    {
        id: 10,
        title: "Food Delivery App Development",
        description:
            "Launch food delivery apps with restaurant listings, order tracking, and seamless payment integration.",
        image: food,
    },
];

const ServicesSection = () => {
    return (
        <Container sx={{ paddingX: '0px !important' }}>
            <Typography variant="h4" color="primary.main" textAlign={'center'} pt={3} fontWeight={600}>Our Services</Typography>
            <Typography variant="body1" color="text.primary" fontWeight={500} textAlign={'center'} py={1}>
                We build high-performance Android and iOS apps with seamless user experience, modern design, and robust functionality. From concept to deployment, we ensure quality and innovation at every step.                </Typography>
            <Box sx={{ flexGrow: 1, p: { xs: 1, sm: 1, md: 3, lg: 1 }, textAlign: "", my: 2 }}>
                <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 2, }}>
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
                                justifyContent: "start",
                                minHeight: "250px",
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
                                }
                            }}
                        >
                            <Box component="img" loading='lazy'  src={service.image} alt={service.name} sx={{ width: 50, height: 50, mb: 2, textAlign: 'left' }} />
                            <Typography variant="h6" color="primary.main" width={'100%'} >
                                {service.title}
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

export default ServicesSection;

