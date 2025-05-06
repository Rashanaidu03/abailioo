import { CssBaseline, ThemeProvider } from '@mui/material';
import './DigitalMain.css';
import AOS from 'aos';
import "aos/dist/aos.css";
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import Process from './components/Process';
import Project from './components/Projects.js/Project';
import ServicesSection from './components/Projects.js/ServicesSection';
import WhyToChooseUs from './components/Projects.js/WhyToChooseUs';
import Testimonals from './components/Testimonals';
import WhoAreWe from './components/WhoWeAre';
import theme from './theme';
import Clients from './components/Clients';

import call from '../assets/call.png'
import whatsapp from '../assets/whatsapp.png'
import form from '../assets/google-forms.png'

import { useEffect } from 'react';
import { Helmet } from 'react-helmet';
// import Testimonals from './components/Testimonals';

function DigitalMain() {
  useEffect(() => {
    AOS.init({ duration: 2000, once: true })
  }, [])

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact-us');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <>
      <Helmet>
        {/* Google Tag Manager */}
        <script>{`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-MCHFP96W');
          `}</script>
      </Helmet>

      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-MCHFP96W"
          height="0"
          width="0"
          style={{ display: 'none', visibility: 'hidden' }}
          title="gtm"
        ></iframe>
      </noscript>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Navbar />
        <HeroSection data-aos="fade-up" />
        <WhoAreWe data-aos="fade-up" />
        <Project data-aos="fade-up" />
        <WhyToChooseUs data-aos="fade-up" />
        <section id="services" data-aos="fade-up"><ServicesSection /></section>
        <section id="process" data-aos="fade-up"><Process /></section>
        <section id="clients" data-aos="fade-up"><Clients /></section>
        <section id="testimonials" data-aos="fade-up"><Testimonals /></section>
        <section id="contact-us" data-aos="fade-up"><ContactForm /></section>
        <Footer />

        <div className="contact-icons">
          <a
            href="tel:+918019120404" // Call link
            className="call-float"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={call} alt="Call" loading="lazy" className="contact-icon" />
          </a>

          <a
            href="https://wa.me/918019120404" // WhatsApp link
            className="whatsapp-float"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={whatsapp} alt="WhatsApp" loading="lazy" className="contact-icon" />
          </a>
          <button className="form-float" onClick={scrollToContact}>
            <img src={form} alt="Contact Form" className="contact-icon" />
          </button>
        </div>
      </ThemeProvider>
    </>
  );
}

export default DigitalMain;
