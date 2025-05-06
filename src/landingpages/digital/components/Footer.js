import React from "react";
import { Container, Grid, Typography, Box } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import footerLogo1 from "../../assets/footer-logo-1.png";
import footerLogo2 from "../../assets/footer-logo-2.png";
import footerLogo3 from "../../assets/footer-logo-3.png";
import footerLogo from "../../assets/footer-logo.png";

const Footer = () => {
    const footerItems = [
        { label: "Services", id: "services" },
        { label: "Clients", id: "clients" },
        // { label: "Portfolio", id: "portfolio" },
        { label: "Our Process", id: "process" },
        { label: "Testimonials", id: "testimonials" },
        { label: "Contact Us", id: "contact-us" },
    ];
    return (
        <Box sx={{ backgroundColor: "#0B1623", color: "white", py: 5 }}>
            <Container>
                <Grid container spacing={4} alignItems="flex-start">
                    {/* Logo & Social Media */}
                    <Grid item size={{ xs: 6, sm: 6, md: 3 }}>
                        <a href='https://abilioit.com'>
                            <img loading="lazy" src={footerLogo} alt="Company Logo"
                                style={{ width: "100px", marginBottom: "10px" }}
                            /></a>
                        <Box mt={1} display="flex" gap={1}>
                            <a href="https://www.facebook.com/abilioitsolutions/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
                                <FacebookIcon sx={{ cursor: "pointer", color: 'white' }} />
                            </a>
                            <a href="https://www.instagram.com/abilio_it_solutions/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
                                <InstagramIcon sx={{ cursor: "pointer", color: 'white' }} />
                            </a>
                            <a href="https://www.linkedin.com/company/abilioit-solutions/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
                                <LinkedInIcon sx={{ cursor: "pointer", color: 'white' }} />
                            </a>
                        </Box>


                    </Grid>

                    {/* Our Company */}
                    <Grid item size={{ xs: 6, sm: 6, md: 3 }}>
                        <Typography variant="h6" fontWeight={400} gutterBottom mb={2}>
                            Our Company
                        </Typography>
                        <Typography mb={1} fontSize={"13px"} color={'white'} sx={{ cursor: 'pointer' }}>
                            Services
                        </Typography>
                        <Typography mb={1} fontSize={"13px"} color={'white'} sx={{ cursor: 'pointer' }}>
                            About us
                        </Typography>
                        <Typography mb={1} fontSize={"13px"} color={'white'} sx={{ cursor: 'pointer' }}>
                            Careers
                        </Typography>
                        <Typography mb={1} fontSize={"13px"} color={'white'} sx={{ cursor: 'pointer' }}>
                            Portfolio
                        </Typography>
                        <Typography mb={1} fontSize={"13px"} color={'white'} sx={{ cursor: 'pointer' }}>
                            Customer Stories
                        </Typography>
                    </Grid>

                    {/* Services */}
                    <Grid item size={{ xs: 12, sm: 6, md: 3 }}>
                        <Typography variant="h6" fontWeight={400} gutterBottom mb={2}>
                            Services
                        </Typography>
                        <Typography fontSize={"13px"} mb={1} color={'white'}>
                            Search Engine Optimization (SEO)
                        </Typography>
                        <Typography fontSize={"13px"} mb={1} color={'white'}>
                            Technical SEO and Local SEO       </Typography>
                        <Typography fontSize={"13px"} mb={1} color={'white'}>
                            Google Ads            </Typography>
                        <Typography fontSize={"13px"} mb={1} color={'white'}>
                            Web Design and Development            </Typography>
                        <Typography fontSize={"13px"} mb={1} color={'white'}>
                            E-commerce Web Design            </Typography>
                        <Typography fontSize={"13px"} mb={1} color={'white'}>
                            WhatsApp Marketing            </Typography>
                        <Typography fontSize={"13px"} mb={1} color={'white'}>
                            Email Marketing            </Typography>
                        <Typography fontSize={"13px"} mb={1} color={'white'}>
                            Influencer Marketing        </Typography>
                    </Grid>

                    {/* Certified */}
                    <Grid item size={{ xs: 12, sm: 6, md: 3 }}>
                        <Typography variant="h6" fontWeight={400} gutterBottom mb={2}>
                            Certified
                        </Typography>
                        <Box display="flex" justifyContent="flex-start" gap={3} flexWrap="wrap">
                            <img src={footerLogo1} loading="lazy" alt="ISO" style={{ width: "70px" }} />
                            <img src={footerLogo2} loading="lazy" alt="Certification" style={{ width: "70px" }} />
                            <img src={footerLogo3} loading="lazy" alt="EGAC" style={{ width: "70px" }} />
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default Footer;



