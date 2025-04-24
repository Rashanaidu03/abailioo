import React from 'react';
import { Container, Grid, Typography, Box, Avatar } from '@mui/material';
import research from '../assets/process/research.jpg'
import strategy from '../assets/process/strategy.jpg'
import analysis from '../assets/process/analysis.jpg'
import execution from '../assets/process/execution.jpg'
import designprototype from '../assets/process/designprototype.jpg'
import monitoring from '../assets/process/monitoring.jpg'
import reporting from '../assets/process/reporting.jpg'

const steps = [
    {
        number: '01',
        title: 'Research',
        description: 'We do full-scale research on your industry, competitor, and audience in order to build up a data-informed strategy.',
        imgAlt: research,
    },
    {
        number: '02',
        title: 'Strategy',
        description: 'We will create a plan of digital marketing which will be related to the business goals and challenges of yours.',
        imgAlt: strategy,
    },
    {
        number: '03',
        title: 'Execution',
        description: 'Our team uses the latest tools and techniques to deliver the strategy to the best of precision.',
        imgAlt: execution,
    },
    {
        number: '04',
        title: 'Analysis',
        description: "Our team keeps a constant watch and reviews each campaign's performance to make data-driven adjustments.",
        imgAlt: analysis,
    },
    {
        number: '05',
        title: 'Monitoring and Optimization',
        description: "It's a continuous process for digital marketing; we always believe in improvement, and implement all possible changes in real-time.",
        imgAlt: monitoring,
    },
    {
        number: '06',
        title: 'Performance Analysis and Reporting',
        description: 'We provide regular, transparent reports containing campaign performance metrics.',
        imgAlt: reporting,
    },
];


const Process = () => {
    return (
        <Box sx={{ backgroundColor: 'white', color: '#333', padding: '48px 0', textAlign: "center" }}>
            <Container>
                <Box mb={5}>
                    <Typography variant="h4" sx={{ marginBottom: '18px', textAlign: 'center', fontWeight: 'bold', color: "primary.main", lineHeight: 1 }}>
                        Our Process
                    </Typography>
                    <Typography variant="body1"> At AbilioIT, every campaign meets exceptional standards through our well-defined methodology. We combine data-driven strategies with creativity to deliver outstanding results.<br /> Here's how we work:</Typography>
                </Box>
                <Grid container spacing={4} mt={5}>
                    {steps.map((step, index) => (
                        <Grid item size={{xs:12, sm:6 ,md:4}} key={step.number} sx={{
                            textAlign: 'center', transform: {
                                xs: 'none',
                                sm: 'none',
                                md: index % 3 === 0 ? 'translateY(0)' : index % 3 === 1 ? 'translateY(30px)' : 'translateY(0px)',
                            },
                        }}>
                            <Box sx={{ position: 'relative', display: 'inline-block', marginBottom: '16px' }}>
                                <Box sx={{ border: '4px solid #FFA200', borderRadius: '50%', display: "flex", alignItems: "center" }}>
                                    <Avatar
                                        loading="lazy"
                                        alt={step.imgAlt} 
                                        src={step.imgAlt}
                                        sx={{
                                            width: '200px',
                                            height: '200px',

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