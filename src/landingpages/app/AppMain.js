import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './AppMain.css'

import theme from './theme';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WhyChooseUs from './components/WhyChooseUs';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import Clients from './components/Clients';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

// Import Floating Icons
import WhatsAppIcon from './assets/whatsapp.png';
import call from './assets/call.png';
import form from './assets/google-forms.png';

const AppMain = () => {
    useEffect(() => {
        AOS.init({ duration: 1000, once: true }); // Initialize AOS with duration and only run once per load
    }, []);

    const scrollToContact = () => {
        const contactSection = document.getElementById('contact-us');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    };


    return (
        <Box>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <Navbar />
                <HeroSection data-aos="fade-up" />
                <WhyChooseUs data-aos="fade-up" />
                <section id="services" data-aos="fade-up"><ServicesSection /></section>
                <section id="process" data-aos="fade-up"><ProcessSection /></section>
                <section id="clients" data-aos="fade-up"><Clients /></section>
                <section id="testimonials" data-aos="fade-up"><Testimonials /></section>
                <section id="contact-us" data-aos="fade-up"><ContactForm /></section>
                <Footer />

                {/* Floating Contact Icons */}
                <div className="contact-icons">
                    <a href="tel:+918019120404" className="call-float" target="_blank" rel="noopener noreferrer">
                        <img src={call} alt="Call" className="contact-icon" />
                    </a>

                    <a href="https://wa.me/918019120404" className="whatsapp-float" target="_blank" rel="noopener noreferrer">
                        <img src={WhatsAppIcon} alt="WhatsApp" className="contact-icon" />
                    </a>

                    <button className="form-float" onClick={scrollToContact}>
                        <img src={form} alt="Contact Form" className="contact-icon" />
                    </button>
                </div>
            </ThemeProvider>
        </Box>
    )
}

export default AppMain