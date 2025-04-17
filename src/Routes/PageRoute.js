import { Box } from '@mui/material'
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../Pages/Home/Home'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import Service from '../Pages/Services/Service'

const PageRoute = () => {
    return (
        <Box>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path='/services/ml-ai-services' element={<Service />} />
                <Route path='/services/ux-ui-design' element={<Service />} />
                <Route path='/services/mobile-app-development' element={<Service />} />
                <Route path='/services/digital-marketing-and-seo' element={<Service />} />
                <Route path='/services/sap-consulting' element={<Service />} />
                <Route path='/services/web-development' element={<Service />} />

            </Routes>
            <Footer />
        </Box>
    )
}

export default PageRoute