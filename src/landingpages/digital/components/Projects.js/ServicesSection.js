import React from "react";
import { Grid, Box, Typography, Button } from "@mui/material";
import { styled } from "@mui/system";


import ecommerce from "../../assets/digservices/ecommece.jpg"
import emailmarketing from "../../assets/digservices/emailmarketing.jpg"
import googleads from "../../assets/digservices/googleads.png"
import seo from "../../assets/digservices/seo1.jpg"
import localseo from "../../assets/digservices/localseo.jpg"
import Influencer from "../../assets/digservices/Influencer.jpg"
import socialmedia1 from "../../assets/digservices/socialmedia1.jpg"
import webdevelopment from "../../assets/digservices/webdevelopment.jpg"
import whatsappmarketing from "../../assets/digservices/whatsappmarketing.jpg"
import designprototype from "../../assets/digservices/designprototype.jpg"
import techicalseo from "../../assets/digservices/techicalseo.jpg"


const CustomButton = styled(Button)(({ theme }) => ({
  margin: theme.spacing(1),
}));

const services = [
  {
    title: "Search Engine Optimization (SEO)",
    description: "Elevate your website’s ranking in search engine results, driving organic traffic and increasing online visibility. Our strategies focus on keyword optimization, link building, and comprehensive analytics to keep your website competitive.",
    image: seo,
  },
  {
    title: "Technical SEO",
    description: "Improve your website’s structure, speed, and mobile functionality to enhance search engine performance. We ensure proper indexing, fix crawl errors, and enhance website architecture to improve search engine rankings.",
    image: techicalseo,
  },
  {
    title: "Local SEO",
    description: "Attract local customers by optimizing your online presence for local searches and directories. Our services include Google My Business optimization, local keyword targeting, and citation building.",
    image: localseo,
  },
  {
    title: "Google Ads",
    description: "Drive targeted traffic to your website with well-designed Google Ads campaigns that deliver measurable results. From keyword research to ad copy creation, we ensure high-performing campaigns that maximize ROI.",
    image: googleads,
  },
  {
    title: "Web Design and Development",
    description: "Create functional and visually appealing websites tailored to your brand, ensuring a seamless user experience. We focus on responsive design, intuitive navigation, and high-speed performance.",
    image: webdevelopment,
  },
  {
    title: "Custom Website Design",
    description: "Build a user-friendly website that reflects your brand’s identity while optimizing for conversions. We prioritize customer-centric design and integrate advanced functionalities to meet your specific needs.",
    image: designprototype,
  },
  {
    title: "E-commerce Web Design",
    description: "Design eCommerce websites that enhance user experience and reduce cart abandonment rates. Our solutions include secure payment gateways, easy navigation, and mobile-friendly designs to boost sales.",
    image: ecommerce,
  },
  {
    title: "Social Media Marketing",
    description: "Develop impactful social media campaigns to engage your audience and expand your brand reach. We create targeted content, manage campaigns, and analyze performance for platforms like Facebook, Instagram, and LinkedIn.",
    image: socialmedia1,
  },
  {
    title: "Influencer Marketing",
    description: "Collaborate with influencers to promote your brand and connect with a broader audience. We identify the right influencers for your niche and craft campaigns that amplify your brand message.",
    image: Influencer,
  },
  {
    title: "Email Marketing",
    description: "Build meaningful connections and nurture leads with well-crafted email campaigns. Our email marketing services include personalized content creation, automated workflows, and detailed performance tracking.",
    image: emailmarketing,
  },
  {
    title: "WhatsApp Marketing",
    description: "Leverage WhatsApp for direct and impactful customer communication and marketing. We design engaging messages, automate responses, and track metrics to ensure effective communication.",
    image: whatsappmarketing,
  },
];

const ServicesSection = () => {
  return (
    <>
      <Box sx={{ textAlign: "center", mt: 8 }}>
        <Typography
          variant="h4"
          sx={{
            marginBottom: "18px",
            textAlign: "center",
            fontWeight: "bold",
            color: "primary.main",
            lineHeight: 1,
          }}
        >
          Our Digital Marketing Services
        </Typography>
        <Typography variant="body1" sx={{ px: { xs: 2, sm: 4 } }}>
          AbilioIT Solutions provides a wide range of digital marketing services tailored to meet the diverse needs of our clients.
          <br />
          Here's an overview of what we offer:
        </Typography>
        <Grid container spacing={4} sx={{ px: { xs: 2, md: 4 }, py: 4 }}>
          {services.map((service, index) => (
            <Grid
              container
              item
              spacing={2}
              size={{ xs: 12 }}
              key={index}
              direction={index % 2 === 0 ? "row" : "row-reverse"}
              alignItems="center"
            >
              <Grid item size={{ xs: 12, md: 6 }} sx={{ display: "flex", justifyContent: "center" }}>
                <Box
                  alignItems={index % 2 === 0 ? "flex-end" : "flex-start"}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    textAlign: { xs: "center", md: "left" },
                    width: { xs: "100%", md: "80%" },
                  }}
                >
                  <Typography variant="h4" component="span" sx={{ fontWeight: "bold", mb: 2 }}>
                    {service.title}
                  </Typography>
                  <Typography
                    variant="body1"
                    component="span"
                    sx={{
                      color: "text.secondary",
                      mb: 4,
                      textAlign: { xs: "justify", md: "justify" },
                    }}
                  >
                    {service.description}
                  </Typography>
                </Box>
              </Grid>
              <Grid
                item
                size={{ xs: 12, md: 6 }}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <Box
                  component="img"
                  loading="lazy"
                  src={service.image}
                  alt={service.title}
                  sx={{
                    width: { xs: "100%", sm: "80%", md: "500px" },
                    height: { xs: "auto", md: "300px" },
                    borderRadius: 2,
                    boxShadow: 3,
                    objectFit: "cover",
                  }}
                />
              </Grid>
            </Grid>
          ))}
        </Grid>
      </Box>


    </>
  );
};

export default ServicesSection;
