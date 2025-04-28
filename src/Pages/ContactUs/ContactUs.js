import React, { useState } from 'react';
import { Box, Typography, Container, TextField, Button, Grid, Paper, InputAdornment } from '@mui/material';
import RoomIcon from '@mui/icons-material/Room';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import PhoneIcon from '@mui/icons-material/Phone';
import contactImg from '../../Assets/Images/contactImg.png';
import Header from '../../Common/Header';
import useResponsive from '../../Hooks/useResponsive';
import ContactForm from '../../Common/ContactForm';
import NavbarInfo from '../../Components/NavbarInfo';
import Navbar from '../../Components/Navbar';
import Footer from '../../Components/Footer';
import { Helmet } from 'react-helmet';

const locationsData = [
    {
        id: 1,
        name: "Head Office",
        address: "#102A Images Capital Park, Silicon Valley, Madhapur Hyderabad – 500081",
        email: "info@abilioit.com",
        phone: "040-40261333",
        backgroundColor: "#e0fff5",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.266523105655!2d78.38156837124865!3d17.44695306453429!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9101f953efbd%3A0x13c63defda6482cd!2sAbilio%20IT%20Solutions!5e0!3m2!1sen!2sin!4v1744888918155!5m2!1sen!2sin"
    },
    {
        id: 2,
        name: "Bangalore",
        address: "Abilio IT Solutions Pvt Ltd #C113, Ramagondanahalli, Whitefield, 560037",
        email: "info.bangalore@abilioit.com",
        phone: "080-40261333",
        backgroundColor: "#fff",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7776.507019402465!2d77.73206598160691!3d12.955623393531255!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae120bface395b%3A0xf749b581d2feb195!2sRamagondanahalli%2C%20Whitefield%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1744890196565!5m2!1sen!2sin"
    },
    {
        id: 3,
        name: "United Kingdom",
        address: "Abilio,6-8 London Rd, Brighton and Hove, Brighton BN1 4JA.",
        email: "info@abilioit.com",
        phone: "+44-77362092",
        backgroundColor: "#fff",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2520.0510642035338!2d-0.13834172419181445!3d50.8302180599482!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4875859ddfc20881%3A0xbe5f8c0fbbae39f3!2s8%20London%20Rd%2C%20Brighton%20and%20Hove%2C%20Brighton%20BN1%204JA%2C%20UK!5e0!3m2!1sen!2sin!4v1744890330234!5m2!1sen!2sin"
    }
];

const ContactUs = () => {
    const [selectedMapUrl, setSelectedMapUrl] = useState(locationsData[0].mapUrl);
    const [selectedId, setSelectedId] = useState(locationsData[0].id);
    const { isSmallScreen } = useResponsive();
    return (

        <>
            <Helmet>
            <title>Contact Us</title>
                <meta name="description" content="We’d love to hear from you Get in touch with us for any inquiries, feedback, or support. Our team is here to assist you and provide the information you need." />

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


            <Box>
                <Box sx={{ position: "sticky", top: 0, zIndex: 9999, backgroundColor: "#FFFFFF" }}>
                    <NavbarInfo />
                    <Navbar />
                </Box>

                <Box sx={{ py: 5 }}>
                    <Header
                        backgroundColor='linear-gradient(90deg, rgba(20, 108, 69, 0.9) 0%, rgba(38, 210, 135, 0.9) 100%)'
                        backgroundImage={contactImg} title="Contact"
                        description="While we're good with our services, there are simpler ways for us to get in touch and answer your questions."
                    />

                    <Container>
                        <Typography variant="h3" fontWeight="bold" mb={2} mt={4}>
                            <span style={{ textDecoration: 'underline', textDecorationColor: '#FF8900' }}>Contact</span> Info
                        </Typography>

                        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>
                            <Box sx={{ flex: 2, minHeight: '450px' }}>
                                <iframe
                                    src={selectedMapUrl}
                                    width="100%"
                                    height={isSmallScreen ? '450px' : '100%'}
                                    style={{ border: 'none' }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </Box>

                            <Box sx={{ flex: 1 }}>
                                {locationsData.map((location) => (
                                    <Box
                                        key={location.id}
                                        onClick={() => {
                                            setSelectedMapUrl(location.mapUrl);
                                            setSelectedId(location.id);
                                        }}
                                        sx={{
                                            backgroundColor: location.id === selectedId ? '#e0fff5' : '#fff',
                                            borderRadius: 2, p: 2, mb: 1,
                                            cursor: 'pointer', border: '1px solid lightgrey', transition: 'background-color 0.3s',
                                        }}
                                    >
                                        <Typography variant="h6" fontWeight="bold" gutterBottom>{location.name}</Typography>
                                        <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                                            <RoomIcon fontSize="small" />
                                            <Typography>{location.address}</Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                                            <MailOutlineIcon fontSize="small" />
                                            <Typography>{location.email}</Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', gap: 1 }}>
                                            <PhoneIcon fontSize="small" />
                                            <Typography>{location.phone}</Typography>
                                        </Box>
                                    </Box>
                                ))}
                            </Box>
                        </Box>
                        <ContactForm />
                    </Container>
                </Box>
                <Footer />


            </Box>
        </>
    );
};

export default ContactUs;
