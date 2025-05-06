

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
  return (
    <Box sx={{ backgroundColor: "#0B1623", color: "white", py: 5 }}>
      <Container>
        <Grid container spacing={4} alignItems="flex-start" textAlign={'left'}>
          {/* Logo & Social Media */}
          <Grid item size={{ xs: 6, sm: 6, md: 3 }}>
            <a href="https://abilioit.com/">
              <img
                src={footerLogo}
                alt="Company Logo"
                style={{ width: "100px", marginBottom: "10px" }}

              />
            </a>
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
          <Grid item size={{ xs: 6, sm: 6, md: 3 }} sx={{ color: "white", textAlign: 'left' }}>
            <Typography variant="h6" sx={{ color: "white" }} fontWeight={400} gutterBottom mb={2}>
              Our Company
            </Typography>
            <Typography mb={1} fontSize={"13px"} sx={{ color: "white" }}>
              Services
            </Typography>
            <Typography mb={1} fontSize={"13px"} sx={{ color: "white" }}>
              About us
            </Typography>
            <Typography mb={1} fontSize={"13px"} sx={{ color: "white" }}>
              Careers
            </Typography>
            <Typography mb={1} fontSize={"13px"} sx={{ color: "white" }}>
              Portfolio
            </Typography>
            <Typography mb={1} fontSize={"13px"} sx={{ color: "white" }}>
              Customer Stories
            </Typography>
          </Grid>

          {/* Services */}
          <Grid item size={{ xs: 12, sm: 6, md: 3 }} sx={{ textAlign: 'left' }}>
            <Typography variant="h6" fontWeight={400} gutterBottom mb={2} sx={{ color: "white" }}>
              Services
            </Typography>
            <Typography fontSize={"13px"} mb={1} sx={{ color: "white", cursor: 'pointer' }}>
              Business Website Development
            </Typography>
            <Typography fontSize={"13px"} mb={1} sx={{ color: "white", cursor: 'pointer' }}>
              Ecommerce Website Development
            </Typography>
            <Typography fontSize={"13px"} mb={1} sx={{ color: "white", cursor: 'pointer' }}>
              Product Development
            </Typography>
            <Typography fontSize={"13px"} mb={1} sx={{ color: "white", cursor: 'pointer' }}>
              Educational Website Development
            </Typography>
            <Typography fontSize={"13px"} mb={1} sx={{ color: "white", cursor: 'pointer' }}>
              Real Estate Website Development
            </Typography>
            <Typography fontSize={"13px"} mb={1} sx={{ color: "white", cursor: 'pointer' }}>
              Outsourcing Services
            </Typography>
          </Grid>

          {/* Certified */}
          <Grid item size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="h6" fontWeight={400} gutterBottom mb={2} sx={{ color: "white" }}>
              Certified
            </Typography>
            <Box display="flex" justifyContent="flex-start" gap={3} flexWrap="wrap">
              <img loading='lazy' src={footerLogo1} alt="ISO" style={{ width: "70px" }} />
              <img loading='lazy' src={footerLogo2} alt="Certification" style={{ width: "70px" }} />
              <img loading='lazy' src={footerLogo3} alt="EGAC" style={{ width: "70px" }} />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Footer;



