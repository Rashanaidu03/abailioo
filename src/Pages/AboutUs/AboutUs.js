import { Box } from '@mui/material'
import React from 'react'
import Header from '../../Common/Header'
import aboutus from "../../Assets/Images/aboutus-background.png"

const AboutUs = () => {
    return (
        <Box>
            <Header backgroundColor="#26D287E5" backgroundImage={aboutus} title="About Us" description="Our vision is to serve you with best solutions." />
        </Box>
    )
}

export default AboutUs