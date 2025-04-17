import React from 'react'
import HeroSection from './HeroSection'
import WhyChooseUs from './WhyChooseUs'
import Testimonial from './Testimonial'
import HoverRotateIcons from './HoverRotateIcons'
import { Box } from '@mui/material'

const Home = () => {
    return (
        <Box>
            <HeroSection />
            <HoverRotateIcons />
            <WhyChooseUs />
            <Testimonial />
        </Box>
    )
}

export default Home