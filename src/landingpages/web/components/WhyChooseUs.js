import React from "react";
import { Container, Box, Typography, Button, Card, CardContent, Grid } from "@mui/material";
import chooseus from "../assets/whychooseus.png";
import bgwhy from "../assets/bgwhy.avif";

const features = [
    {
        title: "Skilled Talent Pool",
        description:
            "With a team of skilled and experienced developers, we bring deep industry knowledge and technical expertise to every project we handle.",
        bgColor: "#201C37",
    },
    {
        title: "Cost-Effective Solutions",
        description:
            "We provide cost-effective development services without compromising on quality, helping you save while maximizing your digital success.",
        bgColor: "#201C37",
    },
    {
        title: "Security & Compliance",
        description:
            "We prioritize data security and compliance, ensuring all our solutions meet industry standards and protect your business from threats.",
        bgColor: "#201C37",
    },
];

const WhyChooseUs = () => {
    return (
        <Box
            sx={{
                color: "white",
                backgroundImage: `url(${bgwhy})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <Box sx={{ backgroundColor: "rgba(0, 0, 0, 0.8)", py: 5 }}>
                <Container>
                    {/* Flex container to align image & text in the same row */}
                    <Box
                        display="flex"
                        flexDirection={{ xs: "column", md: "row" }}
                        alignItems="center"
                        justifyContent="space-between"
                        gap={4}
                    >
                        {/* Left - Image Section */}
                        <Box
                            flex={1}
                            display="flex"
                            justifyContent="center"
                            sx={{ width: { xs: "100%", sm: "100%" } }}
                        >

                            <img
                                src={chooseus}
                                alt="Team Collaboration"
                                style={{
                                    width: "100%",
                                    maxWidth: "450px",
                                    maxHeight: "500px",
                                    borderRadius: "8px",
                                }}
                            />
                        </Box>

                        {/* Right - Text Content */}
                        <Box flex={1} textAlign={{ xs: "center", md: "left" }} p={2}>
                            <Typography variant="subtitle1" gutterBottom>
                                Why Us
                            </Typography>
                            <Typography variant="h4" fontWeight="bold" gutterBottom>
                                Expertise, Collaboration, and Value Beyond Borders
                            </Typography>
                            <Typography variant="body1" paragraph>
                                Partner with us for solutions that combine innovation, security, and
                                industry expertise. Our commitment to excellence ensures we deliver
                                impactful and secure web solutions.
                            </Typography>
                            <Typography variant="body1" paragraph>
                                Whether you need seamless integrations, cutting-edge technology, or long-term
                                support, our approach guarantees the scalability and reliability of your digital
                                platforms, ensuring they grow with your business.
                            </Typography>
                            <Button
                                variant="outlined"
                                sx={{ color: "#fff", borderColor: "#fff", mt: 2, px: 3, py: 1, borderRadius: "20px" }}
                            >
                                Connect with Our Experts
                            </Button>
                        </Box>
                    </Box>

                    {/* Feature Cards Section */}
                    <Box mt={5}>
                        <Grid container spacing={3} justifyContent="center">
                            {features.map((feature, index) => (
                                <Grid item xs={12} sm={6} md={4} key={index}>
                                    <Card
                                        sx={{
                                            backgroundColor: feature.bgColor,
                                            borderRadius: 2,
                                            boxShadow: 3,
                                            color:'white'
                                        }}
                                    >
                                        <CardContent>
                                            <Typography variant="h6" fontWeight="bold" color="white" gutterBottom>
                                                {feature.title}
                                            </Typography>
                                            <Typography variant="body2" color="white">
                                                {feature.description}
                                            </Typography>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                </Container>
            </Box>
        </Box>
    );
};

export default WhyChooseUs;
