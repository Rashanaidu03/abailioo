import { Box, Button, Typography } from '@mui/material'
import React from 'react'
import servicebg from '../../Assets/Images/Service-background.png'
import designImg from '../../Assets/Images/Group49.png'
import agent from '../../Assets/Images/agent.png'
import Header from '../../Common/Header'

const Service = () => {
    return (
        <Box>

            <Header backgroundColor="linear-gradient(90deg, rgba(38, 210, 135, 0.9) 0%, rgba(255, 162, 0, 0.9) 100%)" backgroundImage={servicebg} title="Our Services" description="Our vision is to serve you with best solutions." />

            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: '60px', flexWrap: 'wrap' }}>
                <Box sx={{ maxWidth: '500px', flex: 1, pr: 4 }}>
                    <Typography variant='h4' fontWeight="600">
                        Web Design & Development
                    </Typography>
                    <Typography variant='body2' sx={{ my: 2, lineHeight: "24px" }}>
                        We flawlessly program your website across WordPress, HTML, Joomla and Drupal to ensure every aspect of it tells a story.
                    </Typography>
                    <Button
                        variant="contained"
                        sx={{
                            backgroundColor: 'primary.main',
                            textTransform: 'none',
                            borderRadius: '20px',
                        }}
                    >
                        Learn More
                    </Button>
                </Box>
                <Box sx={{ position: 'relative', flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', mt: { xs: 4, md: 0 } }}>
                    <img src={designImg} alt="Design Illustration" style={{ maxWidth: '90%', height: 'auto' }} />
                </Box>
            </Box>

            <Box sx={{ display: "flex", justifyContent: "space-around", alignItems: "center", backgroundColor: "secondary.main" }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <img src={agent} alt="Agent" style={{ maxWidth: '100%', height: 'auto' }} />
                    <Typography variant='h5' color='#ffffff'>Request a call back</Typography>
                </Box>
                <Box>
                    <Button
                        variant="contained"
                        sx={{
                            backgroundColor: 'primary.main',
                            textTransform: 'none',
                            borderRadius: '20px',
                        }}
                    >
                        Request Now
                    </Button>
                </Box>
            </Box>
        </Box>
    )
}

export default Service
