import React, { useState, useRef } from "react";
import { Box, Button, Grid, TextField, Typography, Container, CircularProgress } from "@mui/material";
import axios from "axios";
import emailjs from 'emailjs-com'
import { toast } from 'react-toastify'; // Import toast
import 'react-toastify/dist/ReactToastify.css'; // Import the toast styles
import useResponsive from "../../../Hooks/useResponsive";
import { useNavigate } from "react-router-dom";

const ContactForm = () => {
    const nameInputRef = useRef(null);
    const { isSmallScreen } = useResponsive()
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        businessName: "",
        service: "App Development",
        city: "",
        message: ""
    });

    const [errors, setErrors] = useState({
        phone: ""
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        validateField(e.target.name, e.target.value);
    };

    const validateField = (fieldName, value) => {
        let error = "";
        switch (fieldName) {
            case "phone":
                if (!/^[6-9]\d{9}$/.test(value)) {
                    error = "Invalid mobile number. Please enter a 10 digit number starting with 6, 7, 8 or 9.";
                }
                break;
            default:
                break;
        }
        setErrors({ ...errors, [fieldName]: error });
    };

    const handleGetQuoteClick = () => {
        if (nameInputRef.current) {
            nameInputRef.current.focus();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (errors.phone !== "") {
            toast.error("Please fix the errors before submitting", {
                autoClose: 2000,
            });
            return;
        }

        setLoading(true)


        const templateParams = {
            from_name: formData.name,
            from_email: formData.email,
            from_phone: formData.phone,
            from_businessName: formData.businessName,
            from_service: formData.service,
            from_city: formData.city,
            message: formData.message,
        };

        emailjs.send(
            "service_lom1qgm",
            "template_vmkkelj",
            templateParams,
            "VW3s37X5rV6mh-cqz"
        )
            // .then(
            //     (response) => {
            //         console.log("Email sent successfully:");
            //     },
            //     (error) => {
            //         console.log("Error sending email:", error);
            //     }
            // );

        try {
            const response = await axios.post("https://api.abilioit.com/contact", formData);
            if (response.data.status === true) {

                // Display success toast message
                toast.success("Your message has been sent successfully!", {
                    autoClose: 2000,
                });

                // Reset form data to initial values
                setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    city: "",
                    businessName: "",
                    service: "App Development",
                    message: ""
                });
                // window.location.href = '/thankyou.html';
                navigate("/thankyou")
            }
        } catch (error) {
            console.error("Error sending to backend:", error);
        } finally {
            setLoading(false)
        }
    };

    return (
        <Container sx={{ py: 8 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Grid container sx={{ bgcolor: "#fff", p: 1, borderRadius: 2, display: 'flex', justifyContent: 'space-evenly', alignItems: 'center' }}>
                    {/* Left Section */}
                    <Grid item xs={12} md={5} width={isSmallScreen ? '100%' : '49%'} >
                        <Typography variant="h4" fontWeight={600} sx={{ color: 'primary.main' }}>
                            Request a Quote
                        </Typography>
                        <Typography variant="body1" sx={{ color: 'text.primary', marginTop: 2, width: '95%' }}>
                            Have questions or need assistance? Send us a message, and our team will reach out to you shortly. We appreciate your trust and look forward to assisting you.
                        </Typography>
                        <Box>
                            <Typography variant="body2" sx={{ color: 'text.primary', marginTop: 3 }}>Have any question?</Typography>
                            <Button
                                disableElevation
                                variant="contained"
                                sx={{ my: 1, bgcolor: "primary.main", color: "#ffffff" }}
                                component="a"
                                href="tel:918019120404"
                            >
                                +91 8019120404
                            </Button>
                            <Typography variant="body2" sx={{ color: 'text.primary', marginTop: 1 }} >
                                Write email?
                            </Typography>
                            <Button
                                disableElevation
                                variant="contained"
                                sx={{ my: 1, bgcolor: "primary.main", color: "#ffffff", textTransform: 'lowercase' }}
                                component="a"
                                href="mailto:info@abilioit.com"
                            >
                                info@abilioit.com
                            </Button>
                        </Box>
                        <Typography variant="body2" sx={{ color: 'text.primary', marginTop: 2, fontSize: '14px' }}>Visit office?</Typography>
                        <Typography variant="body1" sx={{ fontSize: '16px', fontWeight: 500, marginTop: 0.5 }}>
                            101A, Capital Park, Madhapur, Hyderabad 500081
                        </Typography>
                    </Grid>
                    {/* Right Section */}
                    <Grid item xs={12} md={7} width={isSmallScreen ? '100%' : '49%'} >
                        <form onSubmit={handleSubmit}>
                            <Grid container spacing={2} sx={{ bgcolor: '#F7F5F0', p: 2, borderRadius: 2 }}>
                                <Grid item xs={12} md={6} width={'100%'}>
                                    <TextField
                                        fullWidth required placeholder="Your Name" name="name" value={formData.name}
                                        onChange={handleChange} inputRef={nameInputRef}
                                        variant="outlined" InputProps={{ style: { backgroundColor: "#fff", height: '50px' } }}
                                    />
                                </Grid>
                                <Grid item xs={12} md={6} width={'100%'}>
                                    <TextField
                                        fullWidth required placeholder="Email Address" name="email" value={formData.email}
                                        onChange={handleChange} type="email"
                                        variant="outlined" InputProps={{ style: { backgroundColor: "#fff", height: '50px' } }}
                                    />
                                </Grid>
                                <Grid item xs={12} md={6} width={'100%'}>
                                    <TextField
                                        fullWidth required placeholder="Mobile Number" name="phone" value={formData.phone}
                                        onChange={handleChange} type="tel"
                                        variant="outlined" InputProps={{ style: { backgroundColor: "#fff", height: '50px' } }}
                                        error={errors.phone !== ""}
                                        helperText={errors.phone}
                                    />
                                </Grid>
                                <Grid item xs={12} md={6} width={'100%'}>
                                    <TextField
                                        fullWidth required placeholder="Business Name" name="businessName" value={formData.businessName}
                                        onChange={handleChange}
                                        variant="outlined" InputProps={{ style: { backgroundColor: "#fff", height: '50px' } }}
                                    />
                                </Grid>
                                <Grid item xs={12} md={6} width={'100%'}>
                                    <TextField
                                        fullWidth required placeholder="City" name="city" value={formData.city}
                                        onChange={handleChange}
                                        variant="outlined" InputProps={{ style: { backgroundColor: "#fff", height: '50px' } }}
                                    />
                                </Grid>
                                <Grid item xs={12} width={'100%'}>
                                    <TextField
                                        fullWidth multiline rows={4} placeholder="Write Your Message" name="message"
                                        value={formData.message} onChange={handleChange}
                                        variant="outlined" InputProps={{ style: { backgroundColor: "#fff" } }}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <Button type="submit" variant="contained" disabled={loading} sx={{ bgcolor: "primary.main", color: "#ffffff" }}>
                                        {loading ? <CircularProgress /> : "Get Quote"}
                                    </Button>
                                </Grid>
                            </Grid>
                        </form>
                    </Grid>
                </Grid>
            </Box>
        </Container>
    );
};

export default ContactForm;