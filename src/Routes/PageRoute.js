


import React, { lazy, Suspense } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { Routes, Route } from 'react-router-dom';


const Home = lazy(() => import('../Pages/Home/Home'));
const Blog = lazy(() => import('../Pages/Blogs/Blog'));
const BlogDetail = lazy(() => import('../Pages/Blogs/BlogDetail'));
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
const PrivacyPolicys = lazy(() => import('../Pages/Policies/PrivacyPolicys.js'));
const RefundPolicy = lazy(() => import('../Pages/Policies/RefundPolicy .js'));
const CancellationPolicy = lazy(() => import('../Pages/Policies/CancellationPolicy.js'));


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
                    <Route path="/website-development-company-in-hyderabad" element={<Service />} />
                    <Route path="/staff-augmentation" element={<Service />} />
                    <Route path="/it-staff-augmentation-services" element={<Service />} />
                    <Route path="/about-us" element={<AboutUs />} />
                    <Route path='/blog' element={<Blog />} />
                    <Route path="/blogs/:slug" element={<BlogDetail />} />
                    <Route path="/blogs/detail" element={<Blog />} />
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

                    {/* polycies */}
                    <Route path="/privacy&policy" element={<PrivacyPolicys />} />
                    <Route path="/RefundPolicy" element={<RefundPolicy />} />
                    <Route path="/CancellationPolicy" element={<CancellationPolicy />} />
                </Routes>
            </Suspense>
        </Box>
    );
};

export default PageRoute;
