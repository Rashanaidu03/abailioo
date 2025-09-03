import React, { useState } from 'react';
import {
    Box, Typography, Container, Grid, Popover, IconButton
} from '@mui/material';
import { Helmet } from 'react-helmet';
import NavbarInfo from '../../Components/NavbarInfo';
import Navbar from '../../Components/Navbar';
import Footer from '../../Components/Footer';
import useResponsive from '../../Hooks/useResponsive';
import Blogsdata from '../../Json/Blogsdata';
import Header from '../../Common/Header';
import abilioheader from '../../Assets/Images/abilioheader.png';
import ShareIcon from '@mui/icons-material/Share';
import { useNavigate } from 'react-router-dom';
// MUI Icons
import ComputerIcon from '@mui/icons-material/Computer';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import blogheaderimg from '../../Assets/Images/blogheaderimg.webp';

const trendingTopics = [
    { label: 'Technology', color: 'primary', icon: <ComputerIcon fontSize="small" /> },
];

const getTruncatedExcerpt = (text, maxChars = 200) => {
    if (!text) return '';
    if (text.length <= maxChars) return text;
    return text.substring(0, maxChars).trim() + '...';
};

const getShareUrls = (blog) => {
    const shareUrl = window.location.origin + '/blogs/' + blog.slug;
    return [
        {
            label: 'WhatsApp',
            url: `https://wa.me/?text=${encodeURIComponent(blog.title + ' - ' + shareUrl)}`,
            icon: <WhatsAppIcon fontSize="small" color="success" />,
        },
        {
            label: 'Twitter',
            url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(blog.title)}&url=${encodeURIComponent(shareUrl)}`,
            icon: <TwitterIcon fontSize="small" sx={{ color: "#1DA1F2" }} />,
        },
        {
            label: 'Facebook',
            url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
            icon: <FacebookIcon fontSize="small" sx={{ color: "#1877F3" }} />,
        },
        {
            label: 'LinkedIn',
            url: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(blog.title)}`,
            icon: <LinkedInIcon fontSize="small" sx={{ color: "#0A66C2" }} />,
        },
    ];
};


const Blog = () => {
    const { isSmallScreen } = useResponsive();
    const navigate = useNavigate();
    const [selectedTopic, setSelectedTopic] = useState('All');
    const [shareAnchorEl, setShareAnchorEl] = useState(null);
    const [shareBlog, setShareBlog] = useState(null);
    const filteredBlogs = (
        selectedTopic === 'All' ? Blogsdata : Blogsdata.filter((blog) => blog.category === selectedTopic)).slice().sort((a, b) => new Date(b.date) - new Date(a.date));


    const handleShareClick = (event, blog) => {
        event.stopPropagation();
        const shareData = {
            title: blog.title,
            text: blog.excerpt,
            url: window.location.origin + `/blogs/${blog.id}`,
        };
        if (navigator.share) {
            navigator.share(shareData).catch(() => { });
        } else {
            setShareAnchorEl(event.currentTarget);
            setShareBlog(blog);
        }
    };

    const handleShareClose = () => {
        setShareAnchorEl(null);
        setShareBlog(null);
    };

    return (
        <>
            <Helmet>
                <title>Blog | Abilio IT Solutions | Latest Tech Insights & Trends</title>
                <meta name="description" content="Stay updated with the latest technology trends, insights, and industry news from Abilio IT Solutions. Expert analysis on web development, digital marketing, and IT solutions." />
            </Helmet>

            <Box sx={{ position: 'sticky', top: 0, zIndex: 9999, backgroundColor: '#FFFFFF' }}>
                <NavbarInfo />
                <Navbar />
            </Box>

            <Box sx={{ py: 5, position: 'relative' }}>
                <Header
                    backgroundColor='linear-gradient(90deg, rgba(43, 88, 214, 0.9) 0%, rgba(0, 16,20, 0.9) 100%)'
                    backgroundImage={abilioheader} title="Blogs"
                    description="Digital Creation made easy"
                />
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
                            display: 'inline-block', px: 2.5, py: 1, mb: 1,
                            fontWeight: selectedTopic === 'All' ? 700 : 500,
                            fontSize: 15, borderRadius: 3, border: '1.5px solid #e0e0e0',
                            background: selectedTopic === 'All' ? '#e3f2fd' : '#fff', color: '#222',
                            boxShadow: selectedTopic === 'All' ? '0 2px 8px 0 rgba(43,88,214,0.08)' : 'none',
                            cursor: 'pointer', transition: 'background 0.2s', mr: 1,
                        }}
                    >
                        All
                    </Box>
                    {trendingTopics.map((topic) => (
                        <Box
                            key={topic.label}
                            onClick={() => setSelectedTopic(topic.label)}
                            sx={{
                                display: 'inline-block', px: 2.5, py: 1, mb: 1,
                                fontWeight: selectedTopic === topic.label ? 700 : 500,
                                fontSize: 13, borderRadius: 3, border: '1.5px solid #e0e0e0',
                                background: selectedTopic === topic.label ? '#e3f2fd' : '#fff',
                                color: '#222',
                                boxShadow: selectedTopic === topic.label ? '0 2px 8px 0 rgba(43,88,214,0.08)' : 'none',
                                cursor: 'pointer', transition: 'background 0.2s', mr: 1,
                            }}
                        >
                            {topic.label}
                        </Box>
                    ))}
                </Box>

                <Grid container spacing={3}>
                    {filteredBlogs.map((blog) => (
                        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={blog.id}>
                            <Box
                                sx={{
                                    borderRadius: 3,
                                    mb: 2,
                                    bgcolor: '#fff',
                                    cursor: 'pointer',
                                    transition: 'box-shadow 0.1s',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    height: '100%',
                                    position: 'relative',
                                }}
                            >
                                <Box sx={{ position: 'relative', mb: 2 }}>
                                    <img
                                        src={blog.image}
                                        alt={blog.title}
                                        style={{ width: '100%', height: 170, objectFit: 'cover', borderRadius: 12 }}
                                    />
                                    <Box sx={{ position: 'absolute', top: 10, left: 10, display: 'flex', gap: 1 }}>
                                        {blog.tags.map((tag) => (
                                            <Box
                                                key={tag}
                                                sx={{
                                                    fontWeight: 700, bgcolor: '#fff', fontSize: 12,
                                                    borderRadius: 1, p: 0.5, mr: 1,
                                                }}
                                            >
                                                {tag}
                                            </Box>
                                        ))}
                                    </Box>

                                    {/* Share Button inside image */}
                                    <Box
                                        onClick={(event) => {
                                            event.stopPropagation();
                                            handleShareClick(event, blog);
                                        }}
                                        sx={{
                                            position: 'absolute',
                                            bottom: 10, right: 10, display: 'flex',
                                            alignItems: 'center', gap: 0.5,
                                            backgroundColor: '#fff', padding: '6px 10px',
                                            borderRadius: '2px', fontSize: 12,
                                            fontWeight: 500, color: '#333', boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                                            zIndex: 1, cursor: 'pointer',
                                        }}
                                    >
                                        <IconButton size="small" aria-label="share" sx={{ p: 0 }}>
                                            <ShareIcon sx={{ fontSize: 16 }} />
                                        </IconButton>
                                        Share
                                    </Box>

                                </Box>
                                <Box onClick={() => navigate(`/blogs/${blog.slug}`)}>
                                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500, mb: 0.5 }}>
                                        {blog.date}
                                    </Typography>

                                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, mt: 0.5 }}>
                                        {blog.title}
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        sx={{
                                            fontSize: 14,
                                            color: '#555',
                                            lineHeight: '1.6em',
                                            minHeight: '6.4em',
                                            mb: 1,
                                        }}
                                    >
                                        {getTruncatedExcerpt(blog.excerpt, 200)}{' '}
                                        <span
                                            style={{
                                                cursor: 'pointer',
                                                color: '#bcbcbc',
                                                borderBottom: '2px solid #FFA200',
                                            }}
                                        >
                                            Read More
                                        </span>
                                    </Typography>
                                </Box>
                            </Box>
                        </Grid>
                    ))}
                </Grid>

                {/* Share Popover */}
                <Popover
                    open={Boolean(shareAnchorEl)}
                    anchorEl={shareAnchorEl}
                    onClose={handleShareClose}
                    anchorOrigin={{
                        vertical: 'bottom',
                        horizontal: 'right',
                    }}
                    transformOrigin={{
                        vertical: 'top',
                        horizontal: 'right',
                    }}
                >
                    <Box sx={{ p: 2, minWidth: 180 }}>
                        <Typography sx={{ fontWeight: 700, mb: 1 }}>Share via</Typography>
                        {shareBlog &&
                            getShareUrls(shareBlog).map((option) => (
                                <Box key={option.label} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                    <IconButton
                                        size="small"
                                        component="a"
                                        href={option.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        sx={{ mr: 1 }}
                                    >
                                        {option.icon}
                                    </IconButton>
                                    <Typography variant="body2">{option.label}</Typography>
                                </Box>
                            ))}
                    </Box>
                </Popover>

            </Container>

            <Footer />
        </>
    );
};

export default Blog;
