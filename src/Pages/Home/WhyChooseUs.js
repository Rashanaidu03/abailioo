import { Box, Container, Typography } from '@mui/material'
import React from 'react'
// import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import whyChooseUs from "../../Assets/Images/whychouseImag.png"
import useResponsive from '../../Hooks/useResponsive';
import CheckIcon from '@mui/icons-material/Check';
const WhyChooseUs = () => {
    const { isSmallScreen, isMediumScreen } = useResponsive()

    const points = [
        {
            title: 'Innovative Ideation',
            description:
                'We integrate brainstorming as a vital part of every project we undertake. Collaborating across teams, we generate the most effective and strategic solutions tailored to your business goals.',
            iconColor: '#26D287',
            iconSize: 25,
        },
        {
            title: 'Enduring Partnerships',
            description:
                "Whether it's a 6-month engagement or a year-long collaboration, we stand by you at every step. As your extended team, we bring evolving expertise and services to help scale your business.",
            iconColor: '#26D287',
            iconSize: 25,
        },
    ];

    return (
        <>
            <Box sx={{ backgroundColor: '#EBF0FF', py: 8 }} >
                <Container>

                    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', justifyContent: 'space-between' }}>
                        {/* Left Text Column */}

                        <Box sx={{ flex: 1, textAlign: 'center', mt: { xs: 4, md: 0 } }}>
                            <img loading="lazy"  src={whyChooseUs} alt="App Development" style={{ maxWidth: '100%', height: 'auto' }} />
                        </Box>



                        {/* Right Image */}
                        <Box sx={{ flex: 1, pl: { md: 6 }, mt: { xs: 4, md: 0 } }}>
                            <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 3, fontSize: '40px' }}>
                                <span style={{ textDecoration: 'underline', textDecorationColor: '#FF8900' }}>Why</span> Choosing Us?
                            </Typography>
                            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
                                Looking To Build Your Business?
                            </Typography>
                            <Typography variant='body1' sx={{marginBottom:"20px"}}>You’re in the right hands! With 7+ years of experience across diverse industries, we offer comprehensive, end-to-end solutions. Our team of seasoned experts and industry leaders is ready to bring your project to life.</Typography>

                            {points.map((point, index) => (
                                <Box
                                    key={index}
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'flex-start',
                                        mb: 3,
                                        gap: 2,
                                        padding:'10px 0px 10px 0px ',
                                        borderRadius: 2,
                                        transition: '0.3s ease',
                                        cursor: 'pointer',
                                        '&:hover': {
                                            backgroundColor: '#8BE7BF',
                                            // transform: 'scale(1.02)',
                                            // boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
                                        },
                                    }}
                                >
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            borderRadius: '50%',
                                            width: isSmallScreen ? '210px' : '133px',
                                            height: '49px',
                                            textAlign: 'center',
                                            backgroundColor: '#8BE7BF',
                                        }}
                                    >
                                        <CheckIcon
                                            sx={{
                                                borderRadius: '50%',
                                                color: '#FFF',
                                                fontSize: point.iconSize,
                                                padding: '6px',
                                                backgroundColor: point.iconColor,
                                            }}
                                        />
                                    </Box>
                                    <Box>
                                        <Typography
                                            variant="h6"
                                            sx={{ fontWeight: 'bold', fontSize: '18px', mb: 0.5 }}
                                        >
                                            {point.title}
                                        </Typography>
                                        <Typography variant="body1" sx={{ color: '#555' }}>
                                            {point.description}
                                        </Typography>
                                    </Box>
                                </Box>
                            ))}
                        </Box>


                    </Box>
                </Container>
            </Box>
        </>
    )
}

export default WhyChooseUs