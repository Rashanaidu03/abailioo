import React, { useEffect } from "react";
import { Box, Typography, Grid, Card, CardMedia, Container } from "@mui/material";
import AOS from "aos";
import "aos/dist/aos.css"; // Import AOS styles
import brandLogo from "../../assets/brand-logo.png";
import whoweare from "../assets/process/consultation.jpg";
import useResponsive from "../../../Hooks/useResponsive";

const WhoAreWe = () => {
    const {isSmallScreen} = useResponsive()

    useEffect(() => {
        AOS.init(); // Initialize AOS
    }, []);

    return (
        <Container sx={{ flexGrow: 1, px: { xs: 2, md: 4 }, py: { xs: 4, md: 9 } }}>
            <Grid container spacing={4} alignItems="center" sx={{ position: "relative" }}>
                {/* Image Section */}
                <Grid item size={{xs:12, md:5}} data-aos="fade-up" data-aos-duration="2000" width={isSmallScreen?'100%':'48%'}>
                    <Box
                        component={"span"}
                        sx={{
                            backgroundColor: "blue",
                            width: "150px",
                            height: "150px",
                            padding: "2px",
                            color: "#fff",
                            position: "absolute",
                            zIndex: 2,
                            left: "-10px",
                            top: "-5px",
                            padding: "10px",
                            textAlign: "center",
                        }}
                    >
                        <Typography variant="h2" fontWeight={800}>
                            7+
                        </Typography>
                        <Typography variant="h6" fontWeight={400}>
                            Years of Excellence
                        </Typography>
                    </Box>
                    <Card sx={{ borderRadius: 2, boxShadow: "none" }}>
                        <CardMedia
                            loading="lazy"
                            component="img"
                            image={whoweare}
                            alt="Team Working"
                        />
                    </Card>
                </Grid>

                {/* Text Content */}
                <Grid item size={{xs:12, md:7}} data-aos="fade-up" data-aos-duration="2000" width={isSmallScreen?'100%':'48%'}>
                    <Typography variant="h4" sx={{ color: "primary.main", fontWeight: "bold" }}>
                        Who are we
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 2, color: "text.secondary" }}>
                        In today's fast-paced digital landscape, an online presence is
                        essential for every business to thrive. Digital marketing has become
                        the go-to strategy for companies to compete and succeed in the marketplace. At{" "}
                        Abilio IT Solutions, we believe that every business, whether small
                        or large, must establish a strong online presence. That’s why we
                        offer a comprehensive range of digital marketing services designed
                        to empower businesses from all industries to achieve online success.
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 2, color: "text.secondary" }}>
                        Our approach focuses on creating strategies tailored to your unique{" "}
                        business goals and target audience. Whether you're
                        a startup or an established organization, our methods ensure your{" "}
                        brand reaches the right audience, stands out boldly, and achieves
                        measurable success.
                    </Typography>
                </Grid>
            </Grid>

            {/* Additional Section */}
            <Grid container spacing={4} alignItems="center" sx={{ mt: 6 }}>
                <Grid item size={{xs:12, md:7}} data-aos="fade-up" data-aos-duration="2000">
                    <Typography variant="body1" sx={{ color: "text.primary" }}>
                        Digital marketing refers to any promotional activity that leverages
                        electronic mediums or the internet. Businesses utilize digital channels to connect
                        with current or potential customers via search engines,{" "}
                        social media, email, or their websites.
                        Unlike traditional marketing methods such as print,{" "}
                        radio, or television, online marketing is{" "}
                        targeted, measurable, and interactive.
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 2, color: "text.primary" }}>
                        At its core, digital marketing is about using online tools and
                        strategies to enhance brand visibility, promote{" "}
                        products or services, and increase{" "}
                        sales. It enables you to reach customers where they spend their
                        time: online. By providing valuable content and{" "}
                        experiences, businesses can foster engagement and
                        build lasting customer loyalty. Abilio IT Solutions{" "}
                        harnesses these strategies to help your business grow and succeed in the digital
                        landscape.
                    </Typography>
                </Grid>

                {/* Branding Logo Section */}
                <Grid item size={{xs:12, md:5}} sx={{ textAlign: "center" }} data-aos="fade-up" data-aos-duration="2000">
                    <img src={brandLogo} loading="lazy" width={300} alt="Brand Logo" />
                </Grid>
            </Grid>
        </Container>
    );
};

export default WhoAreWe;
