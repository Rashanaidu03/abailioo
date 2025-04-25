// import React from "react";
// import { Container, Grid, Typography, Box, Link } from "@mui/material";
// import FacebookIcon from "@mui/icons-material/Facebook";
// import InstagramIcon from "@mui/icons-material/Instagram";
// import TwitterIcon from "@mui/icons-material/Twitter";
// import LinkedInIcon from "@mui/icons-material/LinkedIn";
// import logo from '../assets/logo.png'
 
// const Footer = () => {
//   return (
//     <Box component="footer" sx={{ bgcolor: "#151f2d", py: 4, color: "#fff" }}>
//       <Container>
//         <Grid container spacing={4} justifyContent="center">
//           {/* Logo and Social Media */}
//           <Grid item xs={12} sm={4} textAlign="center">
//             <img src={logo} alt="Logo" width={100} />
//             <Box mt={2} display="flex" justifyContent="center" gap={2}>
//               <Link href="https://www.facebook.com/abilioitsolutions" target="_blank" color="inherit">
//                 <FacebookIcon />
//               </Link>
//               <Link href="#" color="inherit">
//                 <InstagramIcon />
//               </Link>
//               <Link href="#" color="inherit">
//                 <TwitterIcon />
//               </Link>
//               <Link href="https://www.linkedin.com/company/abilio-solutions/" target="_blank" color="inherit">
//                 <LinkedInIcon />
//               </Link>
//             </Box>
//           </Grid>
 
//           {/* Our Company */}
//           <Grid item xs={12} sm={2} sx={{ borderRight: "1px solid #3c4a5c" }}>
//             <Typography variant="h6" className="footer-title">Our Company</Typography>
//             <Link href="#" underline="none" display="block">Blogs</Link>
//             <Link href="/about-us.html" underline="none" display="block">About us</Link>
//             <Link href="/careers.html" underline="none" display="block">Careers</Link>
//             <Link href="/assets/Abilio_it_Profile_compressed.pdf" download underline="none" display="block">Portfolio</Link>
//             <Link href="#" underline="none" display="block">Customer Stories</Link>
//           </Grid>
 
//           <Grid item xs={12} sm={2} sx={{ borderRight: "1px solid #3c4a5c" }}>
//             <Typography variant="h6" className="footer-title">Services</Typography>
//             <Typography>Mobile App Development</Typography>
//             <Typography>Web App Development</Typography>
//             <Typography>Product Development</Typography>
//             <Typography>Migration Services</Typography>
//             {/* <Typography>Staffing Services</Typography>
//             <Typography>Outsourcing Services</Typography> */}
//           </Grid>
 
//           <Grid item xs={12} sm={2} sx={{ borderRight: "1px solid #3c4a5c" }}>
//             <Typography variant="h6" className="footer-title">For Education</Typography>
//             <Typography>Corporate Learning Solutions</Typography>
//           </Grid>
 
//           <Grid item xs={12} sm={2}>
//             <Typography variant="h6" className="footer-title">Certified</Typography>
//             <Box display="flex" flexWrap="wrap" gap={1}>
//               <img src="/assets/images/certified1.png" alt="Certified 1" width={50} />
//               <img src="/assets/images/certified2.png" alt="Certified 2" width={50} />
//               <img src="/assets/images/certified3.png" alt="Certified 3" width={50} />
//             </Box>
//           </Grid>
//         </Grid>
 
//         <Box mt={4} textAlign="center" sx={{ borderTop: "1px solid #3c4a5c", pt: 2 }}>
//           <Typography>&copy; 2023 Abilio IT Solutions. All rights reserved</Typography>
//           <Box display="flex" justifyContent="center" gap={2} mt={1}>
//             <Link href="/terms.html" underline="none" color="inherit">Terms and Conditions</Link>
//             <Link href="/privacy.html" underline="none" color="inherit">Privacy Policy</Link>
//           </Box>
//         </Box>
//       </Container>
//     </Box>
//   );
// };
 
// export default Footer;

import React from "react";
import { Container, Grid, Typography, Box } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import footerLogo1 from "../assets/footer-logo-1.svg";
import footerLogo2 from "../assets/footer-logo-2.svg";
import footerLogo3 from "../assets/footer-logo-3.svg";
import footerLogo from "../assets/footer-logo.svg";

const Footer = () => {
  return (
    <Box sx={{ backgroundColor: "#0B1623", color: "white", py: 5 }}>
      <Container>
        <Grid container spacing={4} alignItems="flex-start" textAlign={'left'}>
          {/* Logo & Social Media */}
          <Grid item size={{xs:6, sm:6, md:3}}>
          <a href="https://abilioit.com/">
            <img
              src={footerLogo}
              alt="Company Logo"
              style={{ width: "100px", marginBottom: "10px" }}
              
            />
            </a>
            <Box mt={1} display="flex" gap={1} justifyContent={''}>
              <FacebookIcon sx={{ cursor: "pointer" }} />
              <InstagramIcon sx={{ cursor: "pointer" }} />
              <LinkedInIcon sx={{ cursor: "pointer" }} />
            </Box>
          </Grid>

          {/* Our Company */}
          <Grid item size={{xs:6, sm:6, md:3}} sx={{color: "white", textAlign:'left'}}>
            <Typography variant="h6" sx={{color: "white"}} fontWeight={400} gutterBottom mb={2}>
              Our Company
            </Typography>
            <Typography mb={1} fontSize={"13px"} sx={{color: "white"}}>
              Services
            </Typography>
            <Typography mb={1} fontSize={"13px"} sx={{color: "white"}}>
              About us
            </Typography>
            <Typography mb={1} fontSize={"13px"} sx={{color: "white"}}>
              Careers
            </Typography>
            <Typography mb={1} fontSize={"13px"} sx={{color: "white"}}>
              Portfolio
            </Typography>
            <Typography mb={1} fontSize={"13px"} sx={{color: "white"}}>
              Customer Stories
            </Typography>
          </Grid>

          {/* Services */}
          <Grid item size={{xs:12, sm:6, md:3}} sx={{textAlign:'left'}}>
            <Typography variant="h6" fontWeight={400} gutterBottom mb={2} sx={{color: "white"}}>
              Services
            </Typography>
            <Typography fontSize={"13px"} mb={1} sx={{color: "white"}}>
              Business Website Development
            </Typography>
            <Typography fontSize={"13px"} mb={1} sx={{color: "white"}}>
              Ecommerce Website Development
            </Typography>
            <Typography fontSize={"13px"} mb={1} sx={{color: "white"}}>
              Product Development
            </Typography>
            <Typography fontSize={"13px"} mb={1} sx={{color: "white"}}>
              Educational Website Development
            </Typography>
            <Typography fontSize={"13px"} mb={1} sx={{color: "white"}}>
              Real Estate Website Development
            </Typography>
            <Typography fontSize={"13px"} mb={1} sx={{color: "white"}}>
              Outsourcing Services
            </Typography>
          </Grid>

          {/* Certified */}
          <Grid item size={{xs:12, sm:6, md:3}}>
            <Typography variant="h6" fontWeight={400} gutterBottom mb={2} sx={{color: "white"}}>
              Certified
            </Typography>
            <Box display="flex" justifyContent="flex-start" gap={3} flexWrap="wrap">
              <img src={footerLogo1} alt="ISO" style={{ width: "70px" }} />
              <img src={footerLogo2} alt="Certification" style={{ width: "70px" }} />
              <img src={footerLogo3} alt="EGAC" style={{ width: "70px" }} />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Footer;



