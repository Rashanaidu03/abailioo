import React, { useEffect } from "react";
import { Box, Typography, Grid, Card, CardMedia, Container } from "@mui/material";
import AOS from "aos";
import "aos/dist/aos.css"; // Import AOS styles
import brandLogo from "../assets/brand-logo.svg";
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
                        In today's fast-paced digital landscape, an <strong>online presence</strong> is
                        essential for every business to thrive. <strong>Digital marketing</strong> has become
                        the go-to strategy for companies to compete and succeed in the marketplace. At{" "}
                        <strong>Abilio IT Solutions</strong>, we believe that every business, whether small
                        or large, must establish a strong <strong>online presence</strong>. That’s why we
                        offer a comprehensive range of <strong>digital marketing services</strong> designed
                        to empower businesses from all industries to achieve online success.
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 2, color: "text.secondary" }}>
                        Our approach focuses on creating strategies tailored to your unique{" "}
                        <strong>business goals</strong> and <strong>target audience</strong>. Whether you're
                        a <strong>startup</strong> or an established organization, our methods ensure your{" "}
                        <strong>brand</strong> reaches the right audience, stands out boldly, and achieves
                        measurable <strong>success</strong>.
                    </Typography>
                </Grid>
            </Grid>

            {/* Additional Section */}
            <Grid container spacing={4} alignItems="center" sx={{ mt: 6 }}>
                <Grid item size={{xs:12, md:7}} data-aos="fade-up" data-aos-duration="2000">
                    <Typography variant="body1" sx={{ color: "text.primary" }}>
                        <strong>Digital marketing</strong> refers to any promotional activity that leverages
                        electronic mediums or the internet. Businesses utilize digital channels to connect
                        with current or potential customers via <strong>search engines</strong>,{" "}
                        <strong>social media</strong>, <strong>email</strong>, or their <strong>websites</strong>.
                        Unlike traditional marketing methods such as <strong>print</strong>,{" "}
                        <strong>radio</strong>, or <strong>television</strong>, online marketing is{" "}
                        <strong>targeted</strong>, <strong>measurable</strong>, and <strong>interactive</strong>.
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 2, color: "text.primary" }}>
                        At its core, <strong>digital marketing</strong> is about using online tools and
                        strategies to enhance <strong>brand visibility</strong>, promote{" "}
                        <strong>products</strong> or <strong>services</strong>, and increase{" "}
                        <strong>sales</strong>. It enables you to reach customers where they spend their
                        time: <strong>online</strong>. By providing valuable <strong>content</strong> and{" "}
                        <strong>experiences</strong>, businesses can foster <strong>engagement</strong> and
                        build lasting <strong>customer loyalty</strong>. <strong>Abilio IT Solutions</strong>{" "}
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
