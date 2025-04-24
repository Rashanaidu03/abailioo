import React from "react";
import { Box, Card, CardContent, Typography } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import Kanerika from "../assets/clients logos/kanerika.png";
import Puresoftware from "../assets/clients logos/puresoftware.png";
import Epragati from "../assets/clients logos/epragati.png";
import Infini from "../assets/clients logos/infini.png";
import Sportniq from "../assets/clients logos/sportniq.png";
import Gac from "../assets/clients logos/gac.png";

const testimonials = [
    {
        logo: Kanerika,
        title: "Efficient and Cost-Effective Strategies",
        description:
            "Their innovative digital marketing strategies and commitment to excellence make them a valuable partner.",
    },
    {
        logo: Gac,
        title: "Transformative Marketing Solutions",
        description:
            "Their expertise in online campaigns and customer engagement has been instrumental in our success.",
    },
    {
        logo: Puresoftware,
        title: "A Competitive Edge in Marketing",
        description:
            "Their digital marketing services help us enhance our brand presence and maintain our leadership position.",
    },
    {
        logo: Epragati,
        title: "Boosted Our Productivity",
        description:
            "Their superior marketing strategies and expertise have advanced our outreach and strengthened our online presence.",
    },
    {
        logo: Infini,
        title: "Innovative Marketing Solutions",
        description:
            "Their expertise in SEO and social media marketing keeps us ahead in the competitive digital landscape.",
    },
    {
        logo: Sportniq,
        title: "Driving Innovation in Marketing",
        description:
            "Their digital marketing services empower us to deliver impactful campaigns and stay ahead in the market.",
    },
];

const Testimonials = () => {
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
                    autoplay={{ delay: 2000, disableOnInteraction: false }} // Auto-scroll every 2s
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
                                    boxShadow: "none",
                                    border: "1px solid lightgrey",
                                }}
                            >
                                <img
                                    loading="lazy"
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

export default Testimonials;
