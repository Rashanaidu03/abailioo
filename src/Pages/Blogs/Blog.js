import React, { useState } from 'react';
import { Box, Typography, Chip, Container, Grid, Card, CardMedia, CardContent, Stack, Link } from '@mui/material';
import { Helmet } from 'react-helmet';
import NavbarInfo from '../../Components/NavbarInfo';
import Navbar from '../../Components/Navbar';
import Footer from '../../Components/Footer';
import useResponsive from '../../Hooks/useResponsive';
import Blogsdata from '../../Json/Blogsdata';
import Header from '../../Common/Header';
import abilioheader from '../../Assets/Images/abilioheader.png';
import { useNavigate } from 'react-router-dom';
// MUI Icons
import ComputerIcon from '@mui/icons-material/Computer';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import NewspaperIcon from '@mui/icons-material/Newspaper';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import TravelExploreIcon from '@mui/icons-material/TravelExplore';
import HomeWorkIcon from '@mui/icons-material/HomeWork';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import StorefrontIcon from '@mui/icons-material/Storefront';
import blogheaderimg from '../../Assets/Images/blogheaderimg.webp';
import BlogHeader from '../../Common/BlogHeader';

const trendingTopics = [
    { label: 'Technology', color: 'primary', icon: <ComputerIcon fontSize="small" /> },
    { label: 'Business', color: 'default', icon: <BusinessCenterIcon fontSize="small" /> },
    { label: 'News', color: 'secondary', icon: <NewspaperIcon fontSize="small" /> },
    { label: 'Health Care', color: 'success', icon: <LocalHospitalIcon fontSize="small" /> },
    { label: 'Sports', color: 'info', icon: <SportsSoccerIcon fontSize="small" /> },
    { label: 'Travel', color: 'warning', icon: <TravelExploreIcon fontSize="small" /> },
    { label: 'Real-estate', color: 'default', icon: <HomeWorkIcon fontSize="small" /> },
    { label: 'Trending', color: 'error', icon: <WhatshotIcon fontSize="small" /> },
    { label: 'SME', color: 'primary', icon: <StorefrontIcon fontSize="small" /> },
];

const Blog = () => {
    const { isSmallScreen } = useResponsive();
    const navigate = useNavigate();
    const [selectedTopic, setSelectedTopic] = useState('All');

    const filteredBlogs = selectedTopic === 'All' ? Blogsdata : Blogsdata.filter(blog => blog.category === selectedTopic);

    const blogHeaderData = {
        name: 'Blogs',
        description: 'Digital Creation made easy',
        backgroundColor: '90deg, rgba(43, 88, 214, 0.9) 0%, rgba(0, 16,20, 0.9) 100%',
        InnerbgImg: abilioheader,
        innerlaptopimg: blogheaderimg,
    };

    return (
        <>
            <Helmet>
                <title>Blog | Abilio IT Solutions | Latest Tech Insights & Trends</title>
                <meta name="description" content="Stay updated with the latest technology trends, insights, and industry news from Abilio IT Solutions. Expert analysis on web development, digital marketing, and IT solutions." />
            </Helmet>
            <Box sx={{ position: 'sticky', top: 0, zIndex: 9999, backgroundColor: '#FFFFFF', }}  >
                <NavbarInfo />
                <Navbar />
            </Box>
            <Box sx={{ py: 5, position: 'relative' }}>
                <Header
                    backgroundColor='linear-gradient(90deg, rgba(43, 88, 214, 0.9) 0%, rgba(0, 16,20, 0.9) 100%)'
                    backgroundImage={abilioheader}
                    title="Blogs" description="Digital Creation made easy"
                />
                {/* <Box
                    sx={{
                        position: 'absolute', top: '50%',
                        right: { xs: 16, md: 48 },
                        transform: 'translateY(-50%)',
                        zIndex: 2,
                        display: { xs: 'none', sm: 'block' },
                    }}
                >
                    <img
                        src={blogheaderimg} alt="Blog Header Illustration"
                        style={{ width: 260, height: 240, borderRadius: 12, boxShadow: '0 4px 24px rgba(0,0,0,0.08)', objectFit: 'cover' }}
                    />
                </Box> */}
            </Box>
            <Container maxWidth="lg" sx={{ mt: 4, mb: 6 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                    Explore Trending Topics in Tech
                </Typography>
                <Box
                    sx={{
                        display: 'flex', flexWrap: 'wrap', gap: 2, mb: 4,
                        justifyContent: { xs: 'center', sm: 'flex-start' },
                    }}
                >
                    <Box
                        key="All"
                        onClick={() => setSelectedTopic('All')}
                        sx={{
                            display: 'inline-block',
                            px: 2.5,
                            py: 1, mb: 1,
                            fontWeight: selectedTopic === 'All' ? 700 : 500,
                            fontSize: 15,
                            borderRadius: 3,
                            border: '1.5px solid #e0e0e0',
                            background: selectedTopic === 'All' ? '#e3f2fd' : '#fff',
                            color: '#222',
                            boxShadow: selectedTopic === 'All' ? '0 2px 8px 0 rgba(43,88,214,0.08)' : 'none',
                            cursor: 'pointer', transition: 'background 0.2s', mr: 1,
                        }}
                    >All</Box>
                    {trendingTopics.map((topic, idx) => (
                        <Box
                            key={topic.label}
                            onClick={() => setSelectedTopic(topic.label)}
                            sx={{
                                display: 'inline-block',
                                px: 2.5,
                                py: 1, mb: 1,
                                fontWeight: selectedTopic === topic.label ? 700 : 500,
                                fontSize: 15,
                                borderRadius: 3,
                                border: '1.5px solid #e0e0e0',
                                background: selectedTopic === topic.label ? '#e3f2fd' : '#fff',
                                color: '#222',
                                boxShadow: selectedTopic === topic.label ? '0 2px 8px 0 rgba(43,88,214,0.08)' : 'none',
                                cursor: 'pointer', transition: 'background 0.2s', mr: 1,
                            }}  > {topic.label}
                        </Box>
                    ))}
                </Box>
                <Grid container spacing={3}>
                    {filteredBlogs.map((blog) => (
                        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={blog.id}>
                            <Box
                                onClick={() => navigate(`/blogs/${blog.slug}`)}
                                sx={{
                                    borderRadius: 3,
                                    //   border: '1.5px solid #e0e0e0',
                                    p: 2,
                                    mb: 2,
                                    bgcolor: '#fff',
                                    cursor: 'pointer',
                                    transition: 'box-shadow 0.2s',
                                    '&:hover': { boxShadow: '0 4px 24px 0 rgba(43,88,214,0.12)' },
                                    display: 'flex',
                                    flexDirection: 'column',
                                    height: '100%',
                                }}
                            >
                                <Box sx={{ position: 'relative', mb: 2 }}>
                                    <img
                                        src={blog.image}
                                        alt={blog.title}
                                        style={{ width: '100%', height: 170, objectFit: 'cover', borderRadius: 12 }}
                                    />
                                    <Box sx={{ position: 'absolute', top: 10, left: 10, display: 'flex', gap: 1 }}>
                                        {blog.tags.map((tag, i) => (
                                            <Box
                                                key={tag}
                                                sx={{
                                                    fontWeight: 700,
                                                    bgcolor: '#fff',
                                                    color: '#1976d2',
                                                    border: '1.5px solid #1976d2',
                                                    borderRadius: 1.5,
                                                    px: 1,
                                                    fontSize: 13,
                                                    mr: 1,
                                                }}
                                            >
                                                {tag}
                                            </Box>
                                        ))}
                                    </Box>
                                </Box>
                                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500, mb: 0.5 }}>
                                    {blog.date}
                                </Typography>
                                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, mt: 0.5 }}>
                                    {blog.title}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ fontSize: 15, mb: 0.5 }}>
                                    {blog.excerpt} <span style={{ fontWeight: 600, color: '#1976d2', cursor: 'pointer' }}>Read More</span>
                                </Typography>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Container>
            <Footer />
        </>
    );
};

export default Blog;
