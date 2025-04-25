import React from "react";
import { Box, Card, CardContent, Typography } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import Kanerika from "../assets/kanerika.png";
import Puresoftware from "../assets/puresoftware.png";
import Epragati from "../assets/epragati.png";
import Infini from "../assets/infini.png";
import Sportniq from "../assets/sportniq.png";
import Gac from "../assets/gac.png";

const testimonials = [
    {
        logo: Kanerika,
        title: "Efficient and Cost-Effective Solutions",
        description:
            "Their cutting-edge IT technologies and commitment to high standards make them a valuable partner.",
    },
    {
        logo: Gac,
        title: "Transformative IT Solutions",
        description:
            "Their expertise in product development and staffing has been instrumental in our success.",
    },
    {
        logo: Puresoftware,
        title: "A Competitive Advantage",
        description:
            "Their IT solutions help us deliver cutting-edge services and maintain our leadership position.",
    },
    {
        logo: Epragati,
        title: "Help Us Improve Productivity",
        description:
            "Their superior IT solutions and expertise have advanced our operations and strengthened security.",
    },
    {
        logo: Infini,
        title: "Innovative Solutions, Exceptional",
        description:
            "Their expertise in AI and data science keeps us on the cutting edge of technology.",
    },
    {
        logo: Sportniq,
        title: "A Competitive Advantage",
        description:
            "Their IT solutions empower us to deliver innovative services and stay ahead in cloud computing.",
    },
];

const Testimonals = () => {
    return (
        <Box sx={{ px: { xs: 2, md: 6 }, py: 4 }}>
            {/* Title Section */}
            <Box>
                <Typography
                    variant="h4"
                    color="#2B58D6"
                    textAlign="center"
                    my={2}
                    fontWeight={600}
                >
                    Testimonials
                </Typography>
                <Typography
                    variant="body1"
                    color="textSecondary"
                    sx={{ textAlign: "center", mb: 3 }}
                >
                    We offer a wide range of development services to build modern, scalable, and high-performance applications.
                </Typography>
            </Box>

            {/* Swiper Section */}
            <Box sx={{ py: 2 }}>
                <Swiper
                    spaceBetween={20}
                    // pagination={{ clickable: true }}
                    autoplay={{ delay: 2000, disableOnInteraction: false }} // Auto-scroll every 3s
                    loop={true} // Infinite scrolling
                    modules={[Autoplay]}
                    breakpoints={{
                        320: { slidesPerView: 1 },
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    className="mySwiper"
                >
                    {testimonials.map((testimonial, index) => (
                        <SwiperSlide key={index} style={{ display: "flex", justifyContent: "center" }}>
                            <Card
                                sx={{
                                    my: 1,
                                    borderRadius: "16px",
                                    textAlign: "center",
                                    p: 3,
                                    height: "180px", // Fixed height for all cards
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    boxShadow: 'none',
                                    border: '1px solid lightgrey'
                                }}
                            >
                                <img loading='lazy' 
                                    src={testimonial.logo}
                                    alt={`${testimonial.title} logo`}
                                    style={{
                                        maxHeight: "50px",
                                        marginBottom: "10px",
                                    }}
                                />
                                <CardContent sx={{ p: 0 }}>
                                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                                        {testimonial.title}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {testimonial.description}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </Box>
        </Box>
    );
};

export default Testimonals;
