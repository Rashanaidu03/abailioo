import React from 'react';
import { Box, Container, Grid, Typography } from '@mui/material';
import AdsClickIcon from '@mui/icons-material/AdsClick';
import InsightsIcon from '@mui/icons-material/Insights';
import TipsAndUpdatesIcon from '@mui/icons-material/TipsAndUpdates';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import seo from "../../assets/digservices/seo.jpg"
import partner from '../../assets/partner image.jpg'

const features = [
    {
        icon: <AdsClickIcon sx={{ fontSize: 60 }} />,
        title: 'Proven Track Record',
        description:
            'We have an extensive portfolio that has served to show us efficiency in equipping businesses throughout numerous industries. It does have a demonstrated history of driving growth and success and the commitment to help overcome those challenges and take things to a new level.',
        imgSrc: 'https://placehold.co/300x200',
        imgAlt: 'Proven track record showcasing marketing tool and services',
    },
    {
        icon
            : <InsightsIcon sx={{ fontSize: 60 }} />,
        title: 'Customized Solutions',
        description:
            'The processing for every business is undertaken by developing customized approaches that aptly take care of the very definite need and objectives of your company. In this respect, we will ensure maximum return on investment and that every marketing attempt yields significant results.',
        imgSrc: 'https://placehold.co/300x200',
        imgAlt: 'Customized solutions with a screenshot of a marketing tool and services',
    },
    {
        icon: <TipsAndUpdatesIcon sx={{ fontSize: 60 }} />,
        title: 'Client-Centric Focus',
        description:
            'Building a collaborative, trusting relationship with our clients forms the core of our philosophy. We will be working closely with you to understand your vision and objectives and then provide the right support and guidance in helping you achieve your goals.',
        imgSrc: 'https://placehold.co/300x200',
        imgAlt: 'Client-centric focus with collaboration example',
    },
    {
        icon: <WorkspacePremiumIcon sx={{ fontSize: 60 }} />,
        title: 'Expertise',
        description:
            'Our experts in the domain of digital marketing don’t only keep up to date with the latest trends and innovation in the industry but also collaborate to identify the best talent available in professional development where our practices drive results with current best practice.',
        imgSrc: 'https://placehold.co/300x200',
        imgAlt: 'Expertise in digital marketing with a screenshot of a professional working',
    },
];

const WhyToChooseUs = () => {
    return (
        <Container maxWidth="lg" sx={{ py: 6 }}>
            <Box mb={5}>
                <Typography variant="h4" sx={{ marginBottom: '18px', textAlign: 'center', fontWeight: 'bold', color: "primary.main", lineHeight: 1 }}>
                    Why Partner with AbilioIT ?
                </Typography>
                <Typography variant="body1" align="center" paragraph>
                    AbilioIT Solution is a company that provides so much more than service – It’s a partnership for success.<br /> Here’s why you should be our next customer:
                </Typography>
            </Box>
            <Grid container spacing={4}>

                <Grid item size={{xs:12, sm:7}} sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between" }} >
                    {features.map((feature, index) => (
                        <Box key={index} alignItems="flex-start" sx={{
                            my: 3, width: {
                                xs: "100%", md: "48%", transform: {
                                    xs: 'none',
                                    sm: 'none',
                                    md: index === 1 || index === 3 ? 'translateY(30px)' : 'translateY(0)',
                                },
                            }
                        }}>
                            <Typography  >
                                {feature.icon}
                            </Typography>
                            <Box>
                                <Typography variant="h6" gutterBottom>
                                    {feature.title}
                                </Typography>
                                <Typography variant="body1" textAlign={"justify"}>{feature.description}</Typography>
                            </Box>
                        </Box>
                    ))}
                </Grid>
                <Grid item size={{xs:12, md:5}} sx={{ display: "flex", justifyContent: "center" }}>
                    <Box
                        component="img"
                        loading="lazy"
                        src={partner}
                        alt="seo"
                        sx={{ width: "100%", borderRadius: 2, boxShadow: 3, }}
                    />
                </Grid>
            </Grid>
        </Container>
    );
};

export default WhyToChooseUs;
