import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Box, Container, Typography, Button } from '@mui/material';
import useResponsive from '../Hooks/useResponsive';
import HeaderProtfolio from '../Common/HeaderPortfolio';
import Footer from '../Components/Footer';
import { Helmet } from 'react-helmet';
import NavbarInfo from '../Components/NavbarInfo';
import Navbar from '../Components/Navbar';
import portfolio from '../Json/portfolio';

const Company = () => {
    const { isSmallScreen } = useResponsive();
    const location = useLocation();
    const navigate = useNavigate();
    const { overview, bgwebsites, name } = location.state;

    const findPortfolioItemByName = (portfolioName) => {
        return portfolio.find((item) => item.name === portfolioName);
    };

    const handleNavigation = (direction) => {
        const currentPortfolioItem = findPortfolioItemByName(name);

        const currentIndex = portfolio.indexOf(currentPortfolioItem);

        let newIndex = currentIndex;

        if (direction === 'next') {
            newIndex = (currentIndex + 1) % portfolio.length;
        } else if (direction === 'previous') {
            newIndex = (currentIndex - 1 + portfolio.length) % portfolio.length;
        }
        const newPortfolioItem = portfolio[newIndex];
        navigate(`/portfolios/${newPortfolioItem.name}`, { state: newPortfolioItem });
    };

    const renderHTMLContent = (htmlContent) => {
        return htmlContent.map((content, index) => (
            <Typography
                key={index}
                variant="body1"
                component="div"
                sx={{ mb: 2 }}
                dangerouslySetInnerHTML={{ __html: content }}
            />
        ));
    };

    return (
        <>
            <Box sx={{ position: "sticky", top: 0, zIndex: 9999, backgroundColor: "#FFFFFF" }}>
                <NavbarInfo />
                <Navbar />
            </Box>
            <Helmet>
                <title>Companies | Abilio IT Solutions | Empowering Leading Businesses</title>
                <meta name="description" content="Abilio IT Solutions offers custom IT services for diverse industries' needs." />
            </Helmet>

            <Box>
                <HeaderProtfolio data={location.state} />
            </Box>

            <Container style={{ padding: '20px' }}>
                <Typography
                    variant="h4"
                    sx={{ fontWeight: 'bold', mb: 6, fontSize: isSmallScreen ? '24px' : '36px', mt: 3 }}
                >
                    <span
                        style={{
                            textDecoration: 'underline',
                            textDecorationColor: '#FF8900',
                            textDecorationThickness: '3px',
                            textUnderlineOffset: '7px',
                        }}
                    >
                        About
                    </span>{' '}
                    Company
                </Typography>

                <div>{renderHTMLContent(overview)}</div>
            </Container>

            <Box>
                <img src={bgwebsites} width="100%" alt="Background" />
            </Box>

            {/* Navigation buttons */}
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3, gap: 3 }}>
                <Button
                    variant="contained"
                    sx={{
                        backgroundColor: '#FF8900',
                        color: '#fff',
                        '&:hover': {
                            backgroundColor: '#e67e00',
                        },
                    }}
                    onClick={() => handleNavigation('previous')}
                >
                    Previous
                </Button>

                <Button
                    variant="contained"
                    sx={{
                        backgroundColor: '#FF8900',
                        color: '#fff',
                        '&:hover': {
                            backgroundColor: '#e67e00',
                        },
                    }}
                    onClick={() => handleNavigation('next')}
                >
                    Next
                </Button>
            </Box>

            <Box sx={{ mt: 3 }}>
                <Footer />
            </Box>
        </>
    );
};

export default Company;
