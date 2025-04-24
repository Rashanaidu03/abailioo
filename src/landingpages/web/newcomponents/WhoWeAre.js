import React from "react";
import { Box, Typography, Grid, Card, CardMedia, Container } from "@mui/material";
import brandLogo from '../assets/brand-logo.svg'
import whoweare from '../assets/whoweare.jpg'

const WhoAreWe = () => {
    return (
        <Container sx={{ flexGrow: 1, px: { xs: 2, md: 4 }, py: { xs: 4, md: 9 } }}>
            <Grid container spacing={4} alignItems="center">
                {/* Image Section */}
                <Grid item size={{xs:12, md:5}} position={'relative'}>
                    <Box component={"span"} sx={{ backgroundColor: "blue", width: "150px", height: "150px", padding: "2px", color: "#fff", position: "absolute", zIndex: 2, left: "-10px", top: "-5px", padding: "10px", textAlign: "center" }}>
                        <Typography variant="h2" fontWeight={600}> 7+</Typography>
                        <Typography variant="h6" fontWeight={400}> Years of Excellence</Typography>

                    </Box>
                    <Card sx={{ borderRadius: 2, boxShadow: 'none', }}>

                        <CardMedia
                            component="img"
                            image={whoweare}
                            alt="Team Working"
                            loading="lazy"
                        />

                    </Card>
                </Grid>

                {/* Text Content */}
                <Grid item size={{xs:12, md:7}} textAlign={'LEFT'}>
                    <Typography variant="h4" sx={{ color: "primary.main", fontWeight: "bold" }}>
                        Who are we
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 2, color: "text.secondary" }}>
                        At <strong>Abilio IT Solution</strong>, our team of expert designers, developers, and strategists collaborate to craft visually engaging and highly functional websites that reflect your brand’s essence and drive measurable results. With <strong>WordPress</strong> at the core of our web development process, we combine creative design and technical expertise to ensure that your website is not only aesthetically pleasing but also easy to manage and built to scale.
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 2, color: "text.secondary" }}>
                        Our mission is to help your business thrive in the competitive digital landscape by delivering fast, secure, and beautifully designed websites that leave a lasting impression.
                    </Typography>
                </Grid>
            </Grid>

            {/* Additional Section */}
            <Grid container spacing={4} alignItems="center" sx={{ mt: 6, textAlign:'LEFT' }}>
                <Grid item size={{xs:12, md:7}}>
                    <Typography variant="body1" sx={{ color: "text.primary" }}>
                        <strong>IT Solution</strong> specializes in creating dynamic <strong>eCommerce platforms</strong>, versatile <strong>WordPress websites</strong>, and custom digital solutions. Our talented developers work closely with you to bring your vision to life with precision and creativity.
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 2, color: "text.primary" }}>
                        We offer personalized <strong>eCommerce</strong> and <strong>WordPress development services</strong> tailored to meet the unique needs of every client. Trust <strong>Abilio IT Solution</strong> for a seamless digital experience that fosters growth, with <strong>mobile-first</strong>, <strong>responsive</strong>, and <strong>high-performance solutions</strong> that enhance your brand’s <strong>online presence</strong> and deliver tangible results.
                    </Typography>
                </Grid>

                {/* Branding Logo Section */}
                <Grid item size={{xs:12, md:5}} sx={{ textAlign: "center" }}>
                    <img src={brandLogo} width={300} />
                </Grid>
            </Grid>
        </Container>
    );
};

export default WhoAreWe;