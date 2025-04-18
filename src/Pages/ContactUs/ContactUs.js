import React, { useState } from 'react';
import { Box, Typography, Container, TextField, Button, Grid, Paper, InputAdornment } from '@mui/material';
import RoomIcon from '@mui/icons-material/Room';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import PhoneIcon from '@mui/icons-material/Phone';
import contactImg from '../../Assets/Images/contactImg.png';
import Header from '../../Common/Header';
import useResponsive from '../../Hooks/useResponsive';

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
    // const [selectedMapUrl, setSelectedMapUrl] = useState(locationsData[0].mapUrl);
    // const [selectedId, setSelectedId] = useState(locationsData[0].id);

    const [selectedMapUrl, setSelectedMapUrl] = useState(null);
    const [selectedId, setSelectedId] = useState(null);

    const { isSmallScreen } = useResponsive();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        console.log("first")
        e.preventDefault();
        console.log("Form Data Submitted:", formData);
    };

    return (
        <Box sx={{ py: 5 }}>
            <Header
                backgroundColor="#26D287E5" backgroundImage={contactImg}
                title="Contact"
                description="While we're good with our services, there are simpler ways for us to get in touch and answer your questions."
            />

            <Container>
                <Typography variant="h3" fontWeight="bold" mb={2} mt={4}>
                    <span style={{ textDecoration: 'underline', textDecorationColor: '#FF8900' }}>Contact</span> Info
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>
                    {/* Map Section */}
                    {/* <Box sx={{ flex: 2, minHeight: '450px' }}>
                        <iframe
                            src={selectedMapUrl}
                            width="100%"
                            height={isSmallScreen ? '450px' : '100%'}
                            style={{ border: 'none' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </Box> */}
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


                    {/* Contact Cards */}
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
                                    // '&:hover': { backgroundColor: '#f0f0f0' }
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

                {/* Contact Form */}
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        my: 6,
                    }}
                >
                    <Paper
                        elevation={3}
                        sx={{
                            p: 4,
                            width: { xs: '90%', md: '600px' },
                            borderRadius: 2,
                            backgroundColor: '#f5f5f5',
                        }}
                    >
                        <Grid container spacing={2} component="form" >
                            {/* Name */}
                            <Grid item xs={12} md={6} width={isSmallScreen ? '100%' : '48%'}>
                                <Typography variant="body2" fontWeight="bold" mb={0.5}>
                                    Name*
                                </Typography>
                                <TextField
                                    fullWidth
                                    placeholder="Enter Your Name"
                                    variant="outlined"
                                    size="small"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                />
                            </Grid>

                            {/* Email */}
                            <Grid item xs={12} md={6} width={isSmallScreen ? '100%' : '48%'}>
                                <Typography variant="body2" fontWeight="bold" mb={0.5}>
                                    Email*
                                </Typography>
                                <TextField
                                    fullWidth
                                    placeholder="info@gmail.com"
                                    variant="outlined"
                                    size="small"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                />
                            </Grid>

                            {/* Phone Number */}
                            <Grid item xs={12} md={6} width={isSmallScreen ? '100%' : '48%'}>
                                <Typography variant="body2" fontWeight="bold" mb={0.5}>
                                    Phone Number*
                                </Typography>
                                <TextField
                                    fullWidth
                                    variant="outlined"
                                    size="small"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    placeholder="+91"
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <img
                                                    src="https://flagcdn.com/w40/in.png"
                                                    alt="India Flag"
                                                    width={20}
                                                    style={{ borderRadius: '2px' }}
                                                />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            </Grid>

                            {/* Subject */}
                            <Grid item xs={12} md={6} width={isSmallScreen ? '100%' : '48%'}>
                                <Typography variant="body2" fontWeight="bold" mb={0.5}>
                                    Subject*
                                </Typography>
                                <TextField
                                    fullWidth
                                    placeholder="Subject"
                                    variant="outlined"
                                    size="small"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleInputChange}
                                />
                            </Grid>

                            {/* Message */}
                            <Grid item xs={12} width={'100%'}>
                                <Typography variant="body2" fontWeight="bold" mb={0.5}>
                                    Your Message*
                                </Typography>
                                <TextField
                                    fullWidth
                                    multiline
                                    rows={4}
                                    name="message"
                                    variant="outlined"
                                    size="small"
                                    value={formData.message}
                                    onChange={handleInputChange}

                                />
                            </Grid>

                            {/* Submit */}
                            <Grid item xs={12} width={'100%'}>
                                <Button
                                    variant="contained"
                                    fullWidth
                                    sx={{
                                        backgroundColor: '#0066ee',
                                        textTransform: 'none',
                                        fontWeight: 'bold',
                                        '&:hover': {
                                            backgroundColor: '#0055cc',
                                        },
                                    }}
                                    onClick={handleSubmit}
                                >
                                    Submit
                                </Button>
                            </Grid>
                        </Grid>
                    </Paper>
                </Box>
            </Container>
        </Box>
    );
};

export default ContactUs;
