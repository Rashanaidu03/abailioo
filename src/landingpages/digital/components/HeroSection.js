// import React, { useRef, useState } from "react";

// import { Box, Button, CircularProgress, Container, Grid, Paper, TextField, Typography } from "@mui/material";
// import bgimg from '../assets/digservices/digitalmarketing.avif';
// import axios from "axios";
// import emailjs from 'emailjs-com'
// import { ToastContainer, toast } from 'react-toastify'; // Import ToastContainer and toast
// import 'react-toastify/dist/ReactToastify.css'; // Import the Toastify CSS
// import useResponsive from "../../../Hooks/useResponsive";

// const HeroSection = () => {
//     const nameInputRef = useRef(null);
//     const {isSmallScreen} = useResponsive()
//     const [formData, setFormData] = useState({
//         name: "",
//         email: "",
//         phone: "",
//         city: "",
//         businessName: "",
//         service: "Digital Marketing",
//         message: ""
//     });

//     const [errors, setErrors] = useState({
//         phone: ""
//     });
//     const [loading, setLoading] = useState(false);

//     const handleGetQuoteClick = () => {
//         if (nameInputRef.current) {
//             nameInputRef.current.focus();
//         }
//     };

//     const handleChange = (e) => {
//         setFormData({ ...formData, [e.target.name]: e.target.value });
//         validateField(e.target.name, e.target.value);
//     };

//     const validateField = (fieldName, value) => {
//         let error = "";
//         switch (fieldName) {
//             case "phone":
//                 if (!/^[6-9]\d{9}$/.test(value)) {
//                     error = "Invalid mobile number. Please enter a 10 digit number starting with 6, 7, 8 or 9.";
//                 } else if (value.startsWith("0")) {
//                     error = "Invalid mobile number. Please enter a number starting with 6, 7, 8 or 9.";
//                 } else if (value.includes("+")) {
//                     error = "Invalid mobile number. Please enter a number without country code.";
//                 }
//                 break;
//             default:
//                 break;
//         }
//         setErrors({ ...errors, [fieldName]: error });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);

//         if (errors.phone !== "") {
//             toast.error("Please fix the errors before submitting", {
//                 autoClose: 2000,
//             });
//             return;
//         }

//         const templateParams = {
//             name: formData.name,
//             email: formData.email,
//             phone: formData.phone,
//             businessName: formData.businessName,
//             service: formData.service,
//             city: formData.city,
//             message: formData.message,
//             // to_email: 'info@abilioit.com'  
//         };

//         emailjs.send(
//             "service_lom1qgm",
//             "template_vmkkelj",
//             templateParams,
//             "VW3s37X5rV6mh-cqz"
//         )
//             .then(
//                 (response) => {
//                     console.log("Email sent successfully:");
//                 },
//                 (error) => {
//                     console.log("Error sending email:", error);
//                 }
//             );
//         try {
//             const response = await axios.post("https://api.abilioit.com/contact", formData);
//             if (response.data.status) {
//                 toast.success("Your message has been received!", {
//                     autoClose: 2000,
//                 });
//                 setFormData({
//                     name: "",
//                     email: "",
//                     phone: "",
//                     city: "",
//                     businessName: "",
//                     service: "Digital Marketing",
//                     message: ""
//                 });
//                 window.location.href = '/thankyou.html';
//             }
//         } catch (error) {
//             console.error("Error sending to backend:", error);
//         } finally {
//             setLoading(false)
//         }
//     };

//     return (
//         <Box
//             sx={{
//                 backgroundImage: `url(${bgimg})`,
//                 height: { sm: '100%', xs: '100%', md: '90vh', lg: '90vh' },
//                 backgroundSize: "cover",
//                 backgroundPosition: "center",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//             }}
//         >
//             <Box
//                 sx={{
//                     backgroundColor: "rgba(0, 0, 0, 0.8)",
//                     width: "100%",
//                     height: "100%",
//                     display: "flex",
//                     alignItems: "center",
//                     py: { xs: 3, sm: 3 }
//                 }}
//             >
//                 <Container>
//                     <Grid container spacing={3} alignItems="center" flexWrap={isSmallScreen?'wrap':'nowrap'}>
//                         {/* Text Section */}
//                         <Grid item xs={12} md={7}>
//                         <Typography
//                                 variant="h1"
//                                 sx={{
//                                     fontSize: { xs: 40, md: 45   },
//                                     lineHeight: { xs: "50px", md: "55px" },
//                                     fontWeight: "600",  color: "#fff", mb: 2.5
//                                 }}
//                             >
//                                 Enhance your Business Growth with <span style={{color:'#FFA200'}}>
//                                     Top-notch Digital Marketing Solutions
//                                 </span> </Typography>
//                             <Typography
//                                 variant="body2"
//                                 sx={{
//                                     lineHeight: "25px",
//                                     color: "#fff",
//                                 }}
//                             >
//                                 Abilio IT Solutions offers expert digital marketing services in Hyderabad, delivering tailored strategies to boost your brand's online presence and engagement.
//                             </Typography>

//                             <Button
//                                 variant="contained"
//                                 onClick={handleGetQuoteClick}
//                                 sx={{
//                                     my: 4,
//                                     borderRadius: "10px",
//                                     fontWeight: "600",
//                                     padding: '10px 20px'
//                                 }}
//                             >
//                                 Get a Quote
//                             </Button>
//                         </Grid>

//                         {/* Form Section */}
//                         <Grid item xs={12} md={5} sx={{ display: "flex", justifyContent: "center" }}>
//                             <Paper
//                                 elevation={3}
//                                 sx={{
//                                     p: 4,
//                                     borderRadius: "10px",
//                                     backgroundColor: "white",
//                                     width: "100%"
//                                 }}
//                             >
//                                 <Typography variant="h6" fontWeight="bold" color="primary.main" gutterBottom>
//                                     Request a Free Consultation
//                                 </Typography>

//                                 <form onSubmit={handleSubmit}>
//                                     <TextField
//                                         inputRef={nameInputRef}
//                                         fullWidth
//                                         label="Name"
//                                         name="name"
//                                         variant="standard"
//                                         required
//                                         value={formData.name}
//                                         onChange={handleChange}
//                                         sx={{ mb: 1 }}
//                                     />
//                                     <TextField
//                                         fullWidth
//                                         label="Email address"
//                                         name="email"
//                                         type="email"
//                                         variant="standard"
//                                         required
//                                         value={formData.email}
//                                         onChange={handleChange}
//                                         sx={{ mb: 1 }}
//                                     />
//                                     <TextField
//                                         fullWidth
//                                         label="Phone"
//                                         name="phone"
//                                         type="number"
//                                         variant="standard"
//                                         required
//                                         value={formData.phone}
//                                         onChange={handleChange}
//                                         error={errors.phone !== ""}
//                                         helperText={errors.phone}
//                                         sx={{ mb: 1 }}
//                                         inputProps={{
//                                             maxLength: 10,
//                                             minLength: 10,
//                                         }}
//                                     />
//                                     <TextField
//                                         fullWidth
//                                         label="City Name"
//                                         name="city"
//                                         variant="standard"
//                                         required
//                                         value={formData.city}
//                                         onChange={handleChange}
//                                         sx={{ mb: 1 }}
//                                     />
//                                     <TextField
//                                         fullWidth
//                                         label="Business Name "
//                                         name="businessName"
//                                         variant="standard"
//                                         required
//                                         value={formData.businessName}
//                                         onChange={handleChange}
//                                         sx={{ mb: 1 }}
//                                     />
//                                     <TextField
//                                         fullWidth
//                                         label="Tell us about your requirements"
//                                         name="message"
//                                         multiline
//                                         rows={3}
//                                         variant="standard"

//                                         value={formData.message}
//                                         onChange={handleChange}
//                                         sx={{ mb: 2 }}
//                                     />

//                                     <Button
//                                         type="submit"
//                                         variant="contained"
//                                         fullWidth
//                                         disabled={loading}
//                                         sx={{ backgroundColor: "primary.main", color: "white", py: 1 }}
//                                     >
//                                         {loading ? <CircularProgress /> : "Submit"}
//                                     </Button>
//                                 </form>
//                             </Paper>
//                         </Grid>
//                     </Grid>
//                 </Container>
//             </Box>

//             <ToastContainer /> {/* Add ToastContainer to render toast messages */}
//         </Box>
//     );
// };

// export default HeroSection;

import { Container, Box, Typography, Button } from '@mui/material';
import React from 'react';
import logo from '../../../Assets/Images/brand-logo.svg';
import useResponsive from '../../../Hooks/useResponsive';
import bgRight from '../../../Assets/Images/abiliobg.png';


const HeaderSection = () => {
    const { isSmallScreen } = useResponsive();
    
const navItems = [
   
    { label: "Contact Us", id: "contact-us" },
]

    return (
        <>
            <Box sx={{
                background: 'linear-gradient(to bottom, #ffffff 0%, #2c64e3 40%, #2c64e3 100%)',
            }}>


                <Container >

                    <Box
                        sx={{
                            // background: 'linear-gradient(to bottom, #ffffff 0%, #2c64e3 40%, #2c64e3 100%)',
                            height: '100vh',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            textAlign: 'center',
                            color: 'white',
                            px: 2,
                            position: 'relative'
                        }}
                    >
                        <Box
                            component="img"
                            src={bgRight}
                            alt="Background Right"
                            sx={{
                                position: 'absolute',
                                right: isSmallScreen ? 10 : 0,
                                bottom: isSmallScreen ? 10 : 2,
                                height: isSmallScreen ? '40%' : '80%',
                                opacity: 1,
                                pointerEvents: 'none',
                                zIndex: 0,
                            }}
                        />

                        {/* Logo and Contact */}

                        <Container>

                            {/* Main Heading */}
                            <Typography
                                variant={isSmallScreen ? "h5" : "h4"}
                                component="h1"
                                sx={{ fontWeight: 700, mb: 2 }}
                            >
                                Grow
                            </Typography>
                            <Typography
                                variant={isSmallScreen ? "h4" : "h3"}
                                component="h2"
                                sx={{
                                    fontWeight: 800,
                                    color: '#FFA500',
                                    mb: 2,
                                }}
                            >
                                Smarter. Faster. Bigger.
                            </Typography>
                            <Typography
                                variant="subtitle1"
                                sx={{
                                    maxWidth: 600,
                                    mx: 'auto',
                                    mb: 3,
                                    fontSize: isSmallScreen ? '0.9rem' : '1rem'
                                }}
                            >
                                Targeted digital marketing strategies designed to boost visibility, drive engagement, and grow your brand.
                            </Typography>

                            <Button
                                variant="contained"   href={`#${navItems[0].id}`}
                                sx={{
                                    backgroundColor: '#24D17D',
                                    color: 'white',
                                    fontWeight: 600,
                                    fontSize: isSmallScreen ? '0.9rem' : '1rem',
                                    px: isSmallScreen ? 3 : 4,
                                    py: isSmallScreen ? 1 : 1.5,
                                    borderRadius: '8px',
                                    boxShadow: 3,
                                    textTransform: 'none',
                                }}
                            >
                                Get A Quote
                            </Button>
                        </Container>
                    </Box>
                </Container>
            </Box>
        </>
    );
};

export default HeaderSection;
