import { Box, Collapse, Container, Typography } from '@mui/material'
import React, { useState } from 'react'
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

const Faqs = () => {

    const filteredfaq = [
        {
            Inquiries: "What services does Abilio offer as a web app development and digital marketing company in Hyderabad?",
            Responses: "Abilio provides end-to-end solutions including custom web app development, digital marketing, mobile apps, performance marketing, and branding services."
        },
        {
            Inquiries: "Why choose Abilio in Hyderabad for web app development and digital marketing?",
            Responses: "Abilio combines innovative technology with creative marketing to deliver high-performing web app development solutions and impactful digital marketing campaigns all at competitive pricing."
        },
        {
            Inquiries: "Does Abilio develop both native and cross-platform applications?",
            Responses: "Yes, Abilio specializes in native, hybrid, and cross-platform web app development using modern frameworks like Flutter, React, and Angular. We also offer custom and comprehensive digital marketing services to help your business grow online."
        },
        {
            Inquiries: "What digital marketing services does Abilio provide?",
            Responses: "Abilio offers web app development and a full suite of digital marketing services, including SEO, social media management, Google Ads, content marketing, email marketing, and performance-based advertising."
        },
        {
            Inquiries: "How does Abilio ensure SEO optimization for websites and apps?",
            Responses: "Abilio ensures high-performing web app development by using SEO-friendly coding and fast loading architectures. Our digital marketing strategies include targeted keyword planning and performance optimization to boost your online visibility and business growth."
        },
        {
            Inquiries: "Abilio IT Solutions – Expert Web App Development & Digital Marketing in Hyderabad",
            Responses: "Build powerful web apps and grow your online presence with Abilio. We specialize in web app development and digital marketing tailored for business success."
        },
        {
            Inquiries: "Does Abilio develop both mobile and web apps?",
            Responses: "Absolutely, Abilio specializes in native, hybrid, and cross-platform mobile apps as well as custom web app development using the latest technologies."
        },
        {
            Inquiries: "What makes Abilio different from other web and digital marketing companies?",
            Responses: "Abilio offers a unique blend of high-quality web app development and strategic digital marketing under one roof — ensuring faster results and unified brand experiences."
        }
    ];

    const [expandedFAQIndex, setExpandedFAQIndex] = useState(null);
    const handleToggle = (index) => {
        setExpandedFAQIndex(prevIndex => (prevIndex === index ? null : index));
    };
    return (
        <>
            <Container>
                <Box sx={{ textAlign: 'center', }}>
                    <Typography variant="h3" component="h3" sx={{ color: '#1a',marginBottom:"30px" }}>
                        Frequently Asked Questions
                    </Typography>


                </Box>
                <Box marginBottom={4}>
                    {filteredfaq.map((faq, index) => (
                        <Box key={index} mt={2}
                            sx={{
                                border: '1px solid #EAECF0',
                                padding: '8px 16px 8px 16px',
                                borderRadius: '8px',
                                cursor: 'pointer',
                            }}>
                            <Box display="flex" alignItems="center" justifyContent="space-between" onClick={() => handleToggle(index)}>
                                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                    {faq.Inquiries}
                                </Typography>
                                {expandedFAQIndex === index ? (
                                    <RemoveIcon fontSize="small" sx={{ color: '#000', borderRadius: '50%' }} />
                                ) : (
                                    <AddIcon fontSize="small" sx={{ color: '#000', borderRadius: '50%' }} />
                                )}
                            </Box>

                            <Collapse in={expandedFAQIndex === index} timeout="auto" unmountOnExit>
                                <Box mt={1}>
                                    <Typography
                                        variant="h6"
                                        sx={{ color: '#667085' }}
                                        component="div"
                                        dangerouslySetInnerHTML={{ __html: faq.Responses }}
                                    />
                                </Box>
                            </Collapse>
                        </Box>
                    ))
                    }

                </Box>
            </Container>
        </>
    )
}

export default Faqs
