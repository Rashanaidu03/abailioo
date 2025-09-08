import { Box, Container, Typography } from '@mui/material';
import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const HeaderPortfolio = ({ data }) => {

    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true
        });
    }, []);

    return (
        <Box
            sx={{
                background: data.InnerbgImg
                    ? `linear-gradient(${data.backgroundColor}, ${data.backgroundColor}), url(${data.InnerbgImg})`
                    : '#8F87F1',
                backgroundSize: 'cover', backgroundPosition: 'center',
                backgroundBlendMode: data.InnerbgImg ? 'overlay' : 'initial',
            }}
        >
            <Container>
                <Box data-aos="fade-right"
                    sx={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        flexDirection: { xs: 'column', md: 'row' },
                    }}
                >
                    {/* Left Section: Text */}
                    <Box sx={{ flex: 1, color: '#fff' }}>
                        <Typography variant='h3' fontWeight={700} mb={2} mt={1}>
                            {data.name}
                        </Typography>
                        <Typography variant='subtitle1' fontWeight={400}>{data.description}  </Typography>
                    </Box>

                    {/* Right Section: Image */}
                    <Box
                        sx={{
                            flex: 1,
                            textAlign: 'center',
                            p: { xs: 0, md: 4 },
                            mt: { xs: 4, md: 0 },
                        }}
                    >
                        <img
                            alt="laptopImg"
                            loading="lazy"
                            src={data.innerlaptopimg}
                            style={{ width: 'auto', maxWidth: 400 }}
                        />
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default HeaderPortfolio;
