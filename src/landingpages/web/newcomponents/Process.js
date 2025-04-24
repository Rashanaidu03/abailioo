import React from 'react';
import { Container, Grid, Typography, Box, Avatar } from '@mui/material';
import support from '../assets/support.jpg'
import launch from '../assets/Launch.jpg'
import development from '../assets/development.jpg'
import designprototype from '../assets/designprototype.jpg'
import consultation from '../assets/consultation.jpg'
import testing from '../assets/testing.jpg'

const steps = [
    {
        number: '01',
        title: 'Initial Consultation',
        description: 'Our process begins with a thorough consultation to understand your business objectives and website needs.',
        imgAlt: consultation,
    },
    {
        number: '02',
        title: 'Design and Mockups',
        description: 'We create detailed mockups and prototypes to give you a clear vision of your website’s design and functionality.',
        imgAlt: designprototype,
    },
    {
        number: '03',
        title: 'Website Development',
        description: 'After approval, we proceed to the development phase, building a fast, secure, and scalable website using WordPress.',
        imgAlt: development,
    },
    {
        number: '04',
        title: 'Comprehensive Testing',
        description: 'We rigorously test the website on various devices and browsers to ensure flawless performance and mobile responsiveness.',
        imgAlt: testing,
    },
    {
        number: '05',
        title: 'Website Launch',
        description: 'Your website goes live, ready to serve your business and customers.',
        imgAlt: launch,
    },
    {
        number: '06',
        title: 'Ongoing Support',
        description: 'We provide continuous support, including updates, bug fixes, and performance optimization.',
        imgAlt: support,
    },
];

const Process = () => {
    return (
        <Box sx={{ backgroundColor: 'white', color: '#333', padding: '60px 0' }}>
            <Container>
                <Typography variant="h4" sx={{ marginBottom: '48px', textAlign: 'center', fontWeight: 'bold', color: "primary.main" }}>
                    Our Process
                </Typography>
                <Grid container spacing={4}>
                    {steps.map((step) => (
                        <Grid item size={{xs:12, sm:6, md:4}} key={step.number} sx={{ textAlign: 'center' }}>
                            <Box sx={{ position: 'relative', display: 'inline-block', marginBottom: '16px' }}>
                                <Box sx={{ border: '4px solid #FFA200', borderRadius: '50%', display: "flex", alignItems: "center" }}>
                                    <Avatar
                                        alt={step.imgAlt}
                                        src={step.imgAlt}
                                        sx={{
                                            width: '150px',
                                            height: '150px',

                                            margin: '6px',
                                            filter: 'grayscale(100%)', // Black and white effect
                                            transition: 'transform 0.3s ease, filter 0.3s ease', // Smooth transition for zoom and grayscale
                                            '&:hover': {
                                                filter: 'grayscale(0%)', // Remove grayscale on hover
                                                transform: 'scale(1.1)', // Zoom effect
                                            },
                                        }}
                                    />
                                    <Box
                                        sx={{
                                            position: 'absolute',
                                            top: 0,
                                            right: 0,
                                            backgroundColor: '#FFA200',
                                            color: 'white',
                                            borderRadius: '50%',
                                            width: '50px',
                                            height: '50px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontWeight: 'bold',
                                        }}
                                    >
                                        {step.number}
                                    </Box>
                                </Box>

                            </Box>
                            <Typography variant="h6" sx={{ marginBottom: '16px', fontWeight: 'bold' }}>
                                {step.title}
                            </Typography>
                            <Typography>{step.description}</Typography>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default Process;

 