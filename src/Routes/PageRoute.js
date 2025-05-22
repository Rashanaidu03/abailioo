// import { Box } from '@mui/material'

// import React from 'react'
// import { Routes, Route } from 'react-router-dom'
// import Home from '../Pages/Home/Home'
// import Navbar from '../Components/Navbar'
// import Footer from '../Components/Footer'
// import Service from '../Pages/Services/Service'
// import AboutUs from '../Pages/AboutUs/AboutUs'
// import BoardofExecutives from '../Pages/BoardofExecutives/BoardofExecutives'
// import DomainExpertise from '../Pages/Domain Expertise/DomainExpertise'
// import Events from '../Pages/Events/Events'
// import OurClients from '../Pages/Clients/OurClients'
// import ContactUs from '../Pages/ContactUs/ContactUs'
// import TestimonialsPage from '../Pages/Testimonials/TestimonialsPage'
// import NavbarInfo from '../Components/NavbarInfo'
// import AppMain from '../landingpages/app/AppMain'
// import DigitalMain from '../landingpages/digital/DigitalMain'
// import WebMain from '../landingpages/web/WebMain'
// import Thankyou from '../landingpages/Thankyou'
// import Abilioadmin from '../Abilioadmin'
// import PrivacyPolicy from '../Pages/Policies/PrivacyPolicy'
// import TermsandConditons from '../Pages/Policies/TermsandConditons'
// import Portfolio from '../Pages/Portfolio/Portfolio'
// import Company from '../Companies/Company'
// // import WebMain from '../landingpages/web/WebMain'

// const PageRoute = () => {
//     return (
//         <Box>
//             <Routes>
//                 <Route path="/" element={<Home />} />
//                 <Route path='/ai-ml-development-services' element={<Service />} />
//                 <Route path='/ui-ux-design-company-in-hyderabad' element={<Service />} />
//                 <Route path='/app-development-company-in-hyderabad' element={<Service />} />
//                 <Route path='/digital-marketing-agency-in-hyderabad' element={<Service />} />
//                 <Route path='/Sap-consulting-company' element={<Service />} />
//                 <Route path='/web-design-development-services' element={<Service />} />
//                 <Route path='/staff-augmentation' element={<Service />} />
//                 <Route path='/it-staff-augmentation-services' element={<Service />} />
//                 <Route path='/about-us' element={<AboutUs />} />
//                 <Route path='/board-of-executives' element={<BoardofExecutives />} />
//                 <Route path='/domain-expertise' element={<DomainExpertise />} />
//                 <Route path='/our-events' element={<Events />} />
//                 <Route path='/our-clients' element={<OurClients />} />
//                 <Route path='/contact-us' element={<ContactUs />} />
//                 <Route path='/termsandconditions' element={<TermsandConditons />} />
//                 <Route path='/portfolio' element={<Portfolio />} />
//                 <Route path='/testimonials' element={<TestimonialsPage />} />
//                 <Route path='/application-development-services' element={<AppMain />} />
//                 <Route path='/digital-marketing-services' element={<DigitalMain />} />
//                 <Route path='/website-development-services' element={<WebMain />} />
//                 <Route path='/thankyou' element={<Thankyou />} />
//                 <Route path='/admin' element={<Abilioadmin />} />
//                    <Route path="/portfolios/:company" element={<Company />} />
//             </Routes>

//         </Box>
//     )
// }

// export default PageRoute



import React, { lazy, Suspense } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { Routes, Route } from 'react-router-dom';

// ✅ Lazy-loaded components
const Home = lazy(() => import('../Pages/Home/Home'));
const Service = lazy(() => import('../Pages/Services/Service'));
const AboutUs = lazy(() => import('../Pages/AboutUs/AboutUs'));
const BoardofExecutives = lazy(() => import('../Pages/BoardofExecutives/BoardofExecutives'));
const DomainExpertise = lazy(() => import('../Pages/Domain Expertise/DomainExpertise'));
const Events = lazy(() => import('../Pages/Events/Events'));
const OurClients = lazy(() => import('../Pages/Clients/OurClients'));
const ContactUs = lazy(() => import('../Pages/ContactUs/ContactUs'));
const TestimonialsPage = lazy(() => import('../Pages/Testimonials/TestimonialsPage'));
const AppMain = lazy(() => import('../landingpages/app/AppMain'));
const DigitalMain = lazy(() => import('../landingpages/digital/DigitalMain'));
const WebMain = lazy(() => import('../landingpages/web/WebMain'));
const Thankyou = lazy(() => import('../landingpages/Thankyou'));
const Abilioadmin = lazy(() => import('../Abilioadmin'));
const PrivacyPolicy = lazy(() => import('../Pages/Policies/PrivacyPolicy'));
const TermsandConditons = lazy(() => import('../Pages/Policies/TermsandConditons'));
const Portfolio = lazy(() => import('../Pages/Portfolio/Portfolio'));
const Company = lazy(() => import('../Companies/Company'));

const PageRoute = () => {
    return (
        <Box>
            <Suspense fallback={
                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
                    <CircularProgress />
                </Box>
            }>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/ai-ml-development-services" element={<Service />} />
                    <Route path="/ui-ux-design-company-in-hyderabad" element={<Service />} />
                    <Route path="/app-development-company-in-hyderabad" element={<Service />} />
                    <Route path="/digital-marketing-agency-in-hyderabad" element={<Service />} />
                    <Route path="/Sap-consulting-company" element={<Service />} />
                    <Route path="/web-design-development-services" element={<Service />} />
                    <Route path="/staff-augmentation" element={<Service />} />
                    <Route path="/it-staff-augmentation-services" element={<Service />} />
                    <Route path="/about-us" element={<AboutUs />} />
                    <Route path="/board-of-executives" element={<BoardofExecutives />} />
                    <Route path="/domain-expertise" element={<DomainExpertise />} />
                    <Route path="/our-events" element={<Events />} />
                    <Route path="/our-clients" element={<OurClients />} />
                    <Route path="/contact-us" element={<ContactUs />} />
                    <Route path="/termsandconditions" element={<TermsandConditons />} />
                    <Route path="/portfolio" element={<Portfolio />} />
                    <Route path="/testimonials" element={<TestimonialsPage />} />
                    <Route path="/application-development-services" element={<AppMain />} />
                    <Route path="/digital-marketing-services" element={<DigitalMain />} />
                    <Route path="/website-development-services" element={<WebMain />} />
                    <Route path="/thankyou" element={<Thankyou />} />
                    <Route path="/admin" element={<Abilioadmin />} />
                    <Route path="/portfolios/:company" element={<Company />} />
                </Routes>
            </Suspense>
        </Box>
    );
};

export default PageRoute;
