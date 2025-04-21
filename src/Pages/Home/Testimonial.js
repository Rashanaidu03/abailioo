import React, { useState, useEffect } from 'react';
import { Card, CardContent, Typography, Avatar, Box, Button, Container } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import useResponsive from '../../Hooks/useResponsive';

const testimonials = [
    {
        id: 1,
        title: "Help us improve our productivity",
        text: "Abilio has changed epargati for the better. Our activities have advanced as a result of their superior IT solutions. Their experience in artificial intelligence, data science, and cybersecurity has strengthened our company's defences.",
        borderColor: "#00C853",
        image: "64861219-da49-4859-b9e5-ce181fd2899a.png"
    },
    {
        id: 2,
        title: "Transformed our operations",
        text: "Partnering with Abilio helped us streamline key workflows and improved our operational efficiency. The support team is always responsive, and their custom solutions have been a game changer.",
        borderColor: "#FFAB00",
        image: "1b6afa8b-e887-4402-8833-0d70036d2c2f.png"
    }
];

const Testimonial = () => {
    const [index, setIndex] = useState(0);
    const { isSmallScreen } = useResponsive();

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % testimonials.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <Box sx={{
            height: 'auto',
            backgroundColor: '#FFA20033',
            padding: isSmallScreen ? '20px 0px' : '48px 0px',
            marginBottom: isSmallScreen ? '20px' : '0'
        }}>
            <Container>

                {/* Heading */}
                <Typography
                    variant="h4"
                    sx={{
                        fontWeight: 'bold',
                        textAlign: 'center',
                        mb: 6,
                        fontSize: isSmallScreen ? '24px' : '36px',
                    }}
                >
                    <span style={{
                        textDecoration: 'underline',
                        textDecorationColor: '#FF8900',
                        textDecorationThickness: '3px',
                        textUnderlineOffset: '5px'
                    }}>
                        Testimonials
                    </span>
                    {' '}That Inspire
                </Typography>

                {/* Content */}
                <Box sx={{
                    display: 'flex',
                    flexDirection: isSmallScreen ? 'column-reverse' : 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: isSmallScreen ? 2 : 0,
                    width: '100%',
                }}>
                    {/* Left side (Text) */}
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 600,
                            width: isSmallScreen ? '100%' : '30%',
                            fontSize: isSmallScreen ? '20px' : '28px',
                            lineHeight: '1.3',
                            textAlign: isSmallScreen ? 'center' : 'left'
                        }}
                    >
                        Hear what our <br />
                        great customers say
                    </Typography>

                    {/* Right side (Testimonial Swiper) */}
                    <Box sx={{
                        width: isSmallScreen ? '100%' : '45%',
                        display: 'flex',
                        justifyContent: 'center'
                    }}>
                        <Box sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 4,
                            overflow: 'hidden',
                            width: '100%'
                        }}>
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={testimonials[index].id}
                                    initial={{ opacity: 0, x: 200 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -200 }}
                                    transition={{ duration: 0.6 }}
                                >
                                    <Card
                                        sx={{
                                            maxWidth: 500,
                                            borderLeft: `8px solid ${testimonials[index].borderColor}`,
                                            borderRadius: 3,
                                            boxShadow: 3,
                                            backgroundColor: '#f1f5f9',
                                            height: '250px'

                                        }}
                                    >
                                        <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                            <Avatar
                                                src={`/mnt/data/${testimonials[index].image}`}
                                                alt="customer"
                                                sx={{ width: 60, height: 60 }}
                                            />
                                            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                                {testimonials[index].title}
                                            </Typography>
                                            <Typography variant="body2" sx={{ color: '#333' }}>
                                                {testimonials[index].text}
                                            </Typography>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            </AnimatePresence>

                            {/* View All Button */}
                            <Box sx={{ display: 'flex', justifyContent: 'left', width: '100%' }}>
                                <Button disableRipple disableFocusRipple
                                    variant="contained"
                                    sx={{
                                        backgroundColor: '#0057FF',
                                        borderRadius: '30px',
                                        textTransform: 'none',
                                        px: 4,
                                        fontWeight: 'bold',
                                        '&:hover': { backgroundColor: '#0046cc' }
                                    }}
                                >
                                    View All
                                </Button>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>

    );
};

export default Testimonial;
