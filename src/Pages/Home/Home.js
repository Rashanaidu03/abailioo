import React, { useEffect, useState } from 'react';
import HeroSection from './HeroSection';
import WhyChooseUs from './WhyChooseUs';
import Testimonial from './Testimonial';
import HoverRotateIcons from './HoverRotateIcons';
import { Box, IconButton, Modal } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import popupImg from '../../Assets/Images/popupbackground.png';
import Clients from './Clients';
import ContactForm from '../../Common/ContactForm';
import useResponsive from '../../Hooks/useResponsive';
import NavbarInfo from '../../Components/NavbarInfo';
import Navbar from '../../Components/Navbar';
import Footer from '../../Components/Footer';
import { Helmet } from 'react-helmet';

const Home = () => {
  const [open, setOpen] = useState(false);
  const [showImagePopup, setShowImagePopup] = useState(false);
  const { isSmallScreen } = useResponsive();

  useEffect(() => {
    const hasVisited = localStorage.getItem('hasVisited');

    if (!hasVisited) {
      setShowImagePopup(true);
      localStorage.setItem('hasVisited', 'true');
    } else {
      const timer = setTimeout(() => setOpen(true), 500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClosePopup = () => {
    setShowImagePopup(false);
    setOpen(true);
  };

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Abilio IT Solutions Pvt. Ltd.",
    "url": "https://abilioit.com/",
    "logo": "https://abilioit.com/static/media/brand-logo.24d25d2db4a8ea86bb915fffdb866e13.svg",
    "description": "Abilio IT Solutions is a leading IT services company in Hyderabad, providing mobile app development, digital marketing, and web development services. We help businesses grow online with innovative IT solutions.",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-9000133018",
      "contactType": "Customer Service",
      "areaServed": "IN",
      "availableLanguage": "English"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jain Sadguru Images Capital Park, 102A, Capital Pk Rd, VIP Hills, Jaihind Enclave",
      "addressLocality": "Madhapur",
      "addressRegion": "Telangana",
      "postalCode": "500081",
      "addressCountry": "IN"
    },
    "sameAs": [
      "https://www.facebook.com/abilioitsolutions/",
      "https://www.instagram.com/abilio_it_solutions/",
      "https://www.threads.net/@abilio_it_solutions",
      "https://www.linkedin.com/company/abilioit-solutions/",
      "https://www.youtube.com/@AbilioITSolutionsPVTLTD"
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "252"
    },
    "serviceArea": {
      "@type": "Place",
      "name": "Hyderabad",
      "areaServed": "IN"
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://abilioit.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Services",
        "item": "https://abilioit.com/services"
      }
    ]
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Abilio IT Solutions Pvt. Ltd.",
    "image": "https://abilioit.com/static/media/brand-logo.24d25d2db4a8ea86bb915fffdb866e13.svg",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jain Sadguru Images Capital Park, 102A, Capital Pk Rd, VIP Hills, Jaihind Enclave",
      "addressLocality": "Madhapur",
      "addressRegion": "Telangana",
      "postalCode": "500081",
      "addressCountry": "IN"
    },
    "telephone": "+91-9000133018",
    "url": "https://abilioit.com",
    "openingHours": [
      "Monday 10:00-18:00",
      "Tuesday 10:00-18:00",
      "Wednesday 10:00-18:00",
      "Thursday 10:00-18:00",
      "Friday 10:00-18:00",
      "Saturday 10:00-18:00"
    ],
    "sameAs": [
      "https://www.facebook.com/abilioitsolutions/",
      "https://www.instagram.com/abilio_it_solutions/",
      "https://www.threads.net/@abilio_it_solutions",
      "https://www.linkedin.com/company/abilioit-solutions/",
      "https://www.youtube.com/@AbilioITSolutionsPVTLTD"
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "252"
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "url": "https://abilioit.com/",
    "name": "Abilio IT Solutions Pvt. Ltd.",
    "description": "Abilio IT Solutions provides cutting-edge IT services in Hyderabad including mobile app development, digital marketing, and web development.",
    "publisher": {
      "@type": "Organization",
      "name": "Abilio IT Solutions Pvt. Ltd."
    },
    "sameAs": [
      "https://www.facebook.com/abilioitsolutions/",
      "https://www.instagram.com/abilio_it_solutions/",
      "https://www.threads.net/@abilio_it_solutions",
      "https://www.linkedin.com/company/abilioit-solutions/",
      "https://www.youtube.com/@AbilioITSolutionsPVTLTD"
    ]
  };

  return (
    <>
      <Helmet>
        <title>Expert in IT Services – From Web & App Development to Digital Marketing | Abilio</title>
        <meta
          name="description"
          content="Abilio IT Solutions empowers businesses with expert IT services, web development, mobile app development, digital marketing, AI & ML solutions. Drive growth with Abilio today"
        />
        <link rel="canonical" href="https://abilioit.com/" />
        <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
      </Helmet>

      <Box>
        <Box
          sx={{
            position: 'sticky',
            top: 0,
            zIndex: 9999,
            backgroundColor: '#FFFFFF'
          }}
        >
          <NavbarInfo />
          <Navbar />
        </Box>

        <HeroSection />
        <HoverRotateIcons />
        <WhyChooseUs />
        <Testimonial />
        <Clients />
        <Footer />

        <Modal
          open={open || showImagePopup}
          onClose={() => (showImagePopup ? handleClosePopup() : setOpen(false))}
          closeAfterTransition
          aria-labelledby="popup-modal"
          aria-describedby="popup-modal-description"
          sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <Box
            position="relative"
            bgcolor="transparent"
            width="95%"
            maxWidth="800px"
            maxHeight="85vh"
            outline="none"
            p={2}
            sx={{ marginTop: '40px' }}
          >
            <IconButton
              onClick={() => (showImagePopup ? handleClosePopup() : setOpen(false))}
              sx={{
                position: 'absolute',
                top: showImagePopup ? '18px' : '65px',
                right: showImagePopup ? '20px' : isSmallScreen ? '25px' : 90,
                backgroundColor: 'transparent',
                zIndex: 1,
                '&:hover': { backgroundColor: 'transparent' }
              }}
            >
              <CloseIcon sx={{ color: showImagePopup ? '#ffffff' : '#000000' }} />
            </IconButton>

            {showImagePopup ? (
              <img
                loading="lazy"
                src={popupImg}
                alt="Popup"
                style={{
                  width: '100%',
                  height: 'auto',
                  maxHeight: '500px',
                  display: 'block',
                  borderRadius: '8px'
                }}
              />
            ) : (
              <ContactForm />
            )}
          </Box>
        </Modal>
      </Box>
    </>
  );
};

export default Home;
