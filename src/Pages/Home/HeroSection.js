import React from 'react';
import { Box, Typography, Stack, Container } from '@mui/material';
import useResponsive from '../../Hooks/useResponsive';

import abilioheader from '../../Assets/Images/abilioheader.png';
import peoples from '../../Assets/Images/peoples.png';
import iso from '../../Assets/Images/iso.png';
import startupind from '../../Assets/Images/startupind.png';
import msmi from '../../Assets/Images/msmi.png';
import otabu from '../../Assets/Images/otabu.png';
import dot from '../../Assets/Images/dot.png';
import dot2 from '../../Assets/Images/dot2.png';
import homeAppDevImg from "../../Assets/Images/homeAppDev.png"
import DoneIcon from '@mui/icons-material/Done';
import vector from '../../Assets/Images/Vector.png'

const HeroSection = () => {
  const { isSmallScreen } = useResponsive();

  return (
    <Box>
      <Box sx={{
        display: 'flex', alignItems: 'center', py: { xs: 4, md: 6 }, backgroundColor: "#FFFFFF",
        //  borderRadius: "0px 0px 50px 50px", boxShadow: "0px 4px 4px 0px #00000040"
      }}>
        <Container maxWidth="lg">
          <Box display="flex" justifyContent="space-between" flexWrap="wrap" alignItems="center" >
            {/* Left Content Area */}
            <Box flex={1} >
              {/* Headings and Description */}
              <Box textAlign={{ xs: 'center', md: 'left' }} sx={{ position: "relative" }} >
                <Typography variant={isSmallScreen ? 'h4' : 'h3'} fontWeight="bold" sx={{ position: 'relative', zIndex: 0 }} gutterBottom
                >
                  Unlock Your Potential   Discover&nbsp;
                  <Box
                    component="span"  color="primary.main"
                    sx={{ fontWeight: 'bold', fontSize: isSmallScreen ? '1.5rem' : '2.5rem', lineHeight: 1, display: 'inline', }} >
                    Success Strategies!
                  </Box>
                </Typography>
                <Typography variant="body1" sx={{ maxWidth: 680, mb: 4, mx: { xs: 'auto', md: 0 } }}>
                  Our approach combines personal growth, effective planning, and focused action. Our strategies can help you harness your capabilities and provide you with a roadmap for success.
                </Typography>

                <Box sx={{ display: isSmallScreen ? 'none' : 'auto', position: 'absolute', right: -100, top: -42, }}>
                  <img src={vector} height={150} width={150} />
                </Box>
              </Box>

              {/* Trusted by Section */}
              <Stack direction={{ xs: 'column', sm: 'row' }}
                spacing={2} alignItems="center" justifyContent={{ xs: 'center', md: 'flex-start' }} sx={{ mb: 4 }}
              >
                <img loading='lazy' src={peoples} alt="people" height={isSmallScreen ? 40 : 60}
                  style={{ marginBottom: isSmallScreen ? 8 : 0 }}
                />
                <Typography variant="body1" textAlign={{ xs: 'center', sm: 'left' }}> Trusted by 50+ companies around the world
                </Typography>
              </Stack>


              {/* <Stack direction="row" spacing={4} justifyContent="flex-start" mb={4}>
              <img src={iso} alt="cert1" height={80} width={80} />
              <img src={startupind} alt="cert2" height={80} width={80} />
              <img src={msmi} alt="cert3" height={80} width={80} />
              <img src={otabu} alt="cert4" height={80} width={80} />
            </Stack> */}
              <Stack direction={{ xs: 'row', sm: 'row' }}
                spacing={{ xs: 2, sm: 4 }} justifyContent="flex-start"
                alignItems={{ xs: 'flex-start', sm: 'center' }} mb={4}
              >
                <img loading='lazy' src={iso} alt="cert1" height={70} width={70} />
                <img loading='lazy' src={startupind} alt="cert2" height={70} width={70} />
                <img loading='lazy' src={msmi} alt="cert3" height={70} width={70} />
                <img loading='lazy' src={otabu} alt="cert4" height={70} width={70} />
              </Stack>


              <Typography variant="h5" fontWeight="bold"> 7+ Years Of Experience </Typography>
            </Box>


            {/* Right Image with Responsive Background Dots */}
            <Box
              sx={{
                display: 'flex', flexDirection: 'column', alignItems: 'flex-end', position: "relative",
                gap: 2, mt: { xs: 4, md: 0 }, width: isSmallScreen ? 300 : 400,
                height: isSmallScreen ? 300 : 420,
                position: 'relative',
                top: 0,
                backgroundImage: `url(${dot}), url(${dot2})`,
                backgroundRepeat: 'no-repeat, no-repeat',
                backgroundPosition: 'top right, bottom left',
                backgroundSize: isSmallScreen ? '80px, 80px' : '200px, 200px',
              }}
            >
              <img loading='lazy' src={abilioheader} alt="Abilio Header"
                style={{ height: isSmallScreen ? 280 : 450, width: isSmallScreen ? 280 : 450, }}
              />
            </Box>
            {/* <Box sx={{position:"absolute",top:0,right:0}}>
              <img src={dot} />
            </Box> */}
          </Box>
        </Container>
      </Box>
      <Box sx={{ pt: isSmallScreen ? 2 : 17, pb: "50px", marginTop: "-50px", zIndex: "1000px" }}>
        <Container>
          <Typography variant="h1" sx={{ fontWeight: 'bold', mb: 1, textAlign: 'center', fontSize: isSmallScreen ? '29px' : '40px' }}>
            App Development Company in Hyderabad
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, textAlign: 'center' }}>
            For over 7+ years, we've fueled the growth of our clients and partners by combining strategic insight with cutting-edge technology.
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', justifyContent: 'space-between' }}>
            {/* Left Text Column */}
            <Box sx={{ flex: 1 }}>
              <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
                Our Endless Curiosity In:
              </Typography>

              {[
                'UI / UX Design',
                'Web/Mobile Application Development',
                'Digital Marketing Services',
                'Enterprise Solutions',
                'Machine Learning & Artificial Intelligence',
                'Internet of Things (IoT)',
                'IT Consulting',
                'Tech Support'
              ].map((item, index) => (
                <Box key={index} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <DoneIcon sx={{ color: '#26D287', mr: 1 }} />
                  <Typography variant="body1">{item}</Typography>
                </Box>
              ))}

              <Typography variant="body1" sx={{ mt: 3, maxWidth: 500 }}>
                We speak the language of customer needs and satisfaction. Our goal is to deliver precise solutions that create lasting value, empowering our clients to drive transformational change in their industry.
              </Typography>    </Box>

            {/* Right Image */}
            <Box sx={{ flex: 1, textAlign: 'center', mt: { xs: 4, md: 0 } }}>
              <img loading="lazy" src={homeAppDevImg} alt="App Development" style={{ maxWidth: '100%', height: 'auto' }} />
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default HeroSection;
