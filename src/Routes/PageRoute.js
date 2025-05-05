import { Box } from '@mui/material'
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../Pages/Home/Home'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import Service from '../Pages/Services/Service'
import AboutUs from '../Pages/AboutUs/AboutUs'
import BoardofExecutives from '../Pages/BoardofExecutives/BoardofExecutives'
import DomainExpertise from '../Pages/Domain Expertise/DomainExpertise'
import Events from '../Pages/Events/Events'
import OurClients from '../Pages/Clients/OurClients'
import ContactUs from '../Pages/ContactUs/ContactUs'
import TestimonialsPage from '../Pages/Testimonials/TestimonialsPage'
import NavbarInfo from '../Components/NavbarInfo'
import AppMain from '../landingpages/app/AppMain'
import DigitalMain from '../landingpages/digital/DigitalMain'
import WebMain from '../landingpages/web/WebMain'
import Thankyou from '../landingpages/Thankyou'
import Abilioadmin from '../Abilioadmin'
import PrivacyPolicy from '../Pages/Policies/PrivacyPolicy'
import TermsandConditons from '../Pages/Policies/TermsandConditons'
// import WebMain from '../landingpages/web/WebMain'

const PageRoute = () => {
    return (
        <Box>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path='/services/ai-ml-development-services' element={<Service />} />
                <Route path='/services/ui-ux-design-company-in-hyderabad' element={<Service />} />
                <Route path='/services/app-development-company-in-hyderabad' element={<Service />} />
                <Route path='/services/digital-marketing-agency-in-hyderabad' element={<Service />} />
                <Route path='/services/Sap-consulting-company' element={<Service />} />
                <Route path='/services/web-design-development-services' element={<Service />} />
                <Route path='/services/staff-augmentation' element={<Service />} />
                <Route path='/services/it-staff-augmentation-services' element={<Service />} />
                <Route path='/about-us' element={<AboutUs />} />
                <Route path='/board-of-executives' element={<BoardofExecutives />} />
                <Route path='/domain-expertise' element={<DomainExpertise />} />
                <Route path='/our-events' element={<Events />} />
                <Route path='/our-clients' element={<OurClients />} />
                <Route path='/contact-us' element={<ContactUs />} />
                <Route path='/termsandconditions' element={<TermsandConditons />} />
                {/* <Route path='/privacypolicy' element={<PrivacyPolicy />} /> */}
                <Route path='/testimonials' element={<TestimonialsPage />} />
                <Route path='/application-development-services' element={<AppMain />} />
                <Route path='/digital-marketing-services' element={<DigitalMain />} />
                <Route path='/website-development-services' element={<WebMain />} />
                <Route path='/thankyou' element={<Thankyou />} />
                <Route path='/admin' element={<Abilioadmin />} />
            </Routes>

        </Box>
    )
}

export default PageRoute