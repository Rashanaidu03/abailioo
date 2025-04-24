import { Box, Typography, Paper, Container, useTheme, IconButton, Grid, Modal } from '@mui/material';
import React, { useRef, useState, useEffect } from 'react';
import Data from '../../Json/Data';
import { useLocation } from 'react-router-dom';
import useResponsive from '../../Hooks/useResponsive';
import process from '../../Json/Process';
import ContactForm from '../../Common/ContactForm';
import CloseIcon from '@mui/icons-material/Close'; // Import Close Icon
import NavbarInfo from '../../Components/NavbarInfo';
import Navbar from '../../Components/Navbar';
import Footer from '../../Components/Footer';
import { Helmet } from 'react-helmet';

const Service = () => {
  const { isSmallScreen } = useResponsive();
  const containerRef = useRef(null);
  const dotRefs = useRef([]);
  const theme = useTheme();
  const location = useLocation();

  const [fillHeight, setFillHeight] = useState(0);
  const [showContactForm, setShowContactForm] = useState(false);

  const filterData = Data.filter((val) => val.slugName === location.pathname);
  console.log(filterData, "filedta")
  const filteredProcess = process.filter((val) => val.slugName === location.pathname);

  const handleScroll = () => {
    const container = containerRef.current;
    if (container) {
      const windowHeight = window.innerHeight;
      const containerHeight = container.offsetHeight;

      const scrollY = window.scrollY;
      const containerTop = container.offsetTop;
      const scrollProgress = (scrollY + windowHeight - containerTop) / (containerHeight + windowHeight);

      const clampedProgress = Math.min(Math.max(scrollProgress, 0), 1);
      setFillHeight(clampedProgress * 90);
    }
  };


  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    handleScroll();

    const timer = setTimeout(() => {
      setShowContactForm(true);
    }, 2000);

    // Scroll to section ID if hash exists
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        setTimeout(() => {
          const yOffset = -100;
          const yPosition = targetElement.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: yPosition, behavior: 'smooth' });
        }, 100);
      }
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, [location]);



  // useEffect(() => {
  //   window.addEventListener('scroll', handleScroll);
  //   handleScroll();

  //   const timer = setTimeout(() => {
  //     setShowContactForm(true);
  //   }, 3000);

  //   return () => {
  //     window.removeEventListener('scroll', handleScroll);
  //     clearTimeout(timer);
  //   };
  // }, []);

  // Function to close the contact form popup
  const closeContactForm = () => {
    setShowContactForm(false);
  };
  return (

    <Container>

      <Helmet>
        {/* Google Tag Manager */}
        <script>{`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-MCHFP96W');
        `}</script>
      </Helmet>

      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-MCHFP96W"
          height="0"
          width="0"
          style={{ display: 'none', visibility: 'hidden' }}
          title="gtm"
        ></iframe>
      </noscript>
      <Box sx={{ paddingY: isSmallScreen ? 0 : 3 }}>
        {filterData.length > 0 ? (
          filterData.map((item, index) => {
            const isOdd = (index + 1) % 2 !== 0;

            return (
              <Paper
                key={index}
                id={item.id}
                sx={{
                  padding: isSmallScreen ? 2 : 2,
                  marginBottom: 3,
                  display: 'flex',
                  flexDirection: { xs: 'column', md: isOdd ? 'row-reverse' : 'row' },
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                {item.image && (
                  <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center', width: { xs: '100%', md: 'auto' }, mb: { xs: 2, md: 0 } }}>
                    <img loading="lazy" src={item.image} width="80%" alt="Service" draggable={false} />
                  </Box>
                )}

                <Box sx={{ flex: 1.1, paddingLeft: isSmallScreen ? 0 : 2, width: { xs: '100%', md: 'auto' } }}>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 'bold',
                      lineHeight: 1.5,
                      fontSize: '27px',
                      mb: 1,
                      '&::after': {
                        content: '""',
                        display: 'block',
                        width: '100px',
                        borderBottom: '3px solid #FF8900',
                        marginBottom: '-3px',
                      },
                      textDecoration: 'none',
                    }}
                  >
                    {item.title}
                  </Typography>

                  {item.paragraphs.map((para, idx) => (
                    <div key={idx} style={{ paddingLeft: '0px' }} dangerouslySetInnerHTML={{ __html: para }} />
                  ))}
                </Box>
              </Paper>
            );
          })
        ) : (
          <Typography variant="h6" color="textSecondary">
            No content found for this service.
          </Typography>
        )}
      </Box>

      {filteredProcess.length > 0 && (
        <Box>
          <Box ref={containerRef} sx={{ px: isSmallScreen ? 2 : 6, py: 6, position: 'relative', minHeight: '200px' }}>
            <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 6, fontSize: isSmallScreen ? '24px' : '36px' }}>
              <span
                style={{
                  textDecoration: 'underline',
                  textDecorationColor: '#FF8900',
                  textDecorationThickness: '3px',
                  textUnderlineOffset: '7px',
                }}
              >
                Our
              </span>{' '}
              Process
            </Typography>

            <Box sx={{ position: 'absolute', left: isSmallScreen ? '20px' : 'calc(50% - 2px)', top: 120, height: isSmallScreen ? 'calc(92% - 60px);' : 'calc(88% - 60px)', width: '6px', backgroundColor: theme.palette.grey[300], zIndex: 0 }} />

            <Box sx={{ position: 'absolute', left: isSmallScreen ? '20px' : 'calc(50% - 1px)', top: 120, height: `calc(${fillHeight}% - 40px)`, overflow: 'hidden', width: '6px', backgroundColor: theme.palette.primary.main, zIndex: 0, transition: 'height 0.3s ease-out' }} />

    <>
      <Box sx={{ position: "sticky", top: 0, zIndex: 9999, backgroundColor: "#FFFFFF" }}>
        <NavbarInfo />
        <Navbar />
      </Box>
      <Container>

        <Box sx={{ paddingY: isSmallScreen ? 0 : 3 }}>
          {filterData.length > 0 ? (
            filterData.map((item, index) => {
              const isOdd = (index + 1) % 2 !== 0;

              return (
                <Paper
                  key={index}
                  id={item.id}
                  sx={{
                    padding: isSmallScreen ? 2 : 2,
                    marginBottom: 3,
                    display: 'flex',
                    flexDirection: { xs: 'column', md: isOdd ? 'row-reverse' : 'row' },
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  {item.image && (
                    <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center', width: { xs: '100%', md: 'auto' }, mb: { xs: 2, md: 0 } }}>
                      <img loading="lazy" src={item.image} width="80%" alt="Service" draggable={false} />
                    </Box>
                  )}

                  <Box sx={{ flex: 1.1, paddingLeft: isSmallScreen ? 0 : 2, width: { xs: '100%', md: 'auto' } }}>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 'bold',
                        lineHeight: 1.5,
                        fontSize: '27px',
                        mb: 1,
                        '&::after': {
                          content: '""',
                          display: 'block',
                          width: '100px',
                          borderBottom: '3px solid #FF8900',
                          marginBottom: '-3px',
                        },
                        textDecoration: 'none',
                      }}
                    >
                      {item.title}
                    </Typography>

                    {item.paragraphs.map((para, idx) => (
                      <div key={idx} style={{ paddingLeft: '0px' }} dangerouslySetInnerHTML={{ __html: para }} />
                    ))}
                  </Box>
                </Paper>
              );
            })
          ) : (
            <Typography variant="h6" color="textSecondary">
              No content found for this service.
            </Typography>
          )}
        </Box>

        {filteredProcess.length > 0 && (
          <Box>
            <Box ref={containerRef} sx={{ px: isSmallScreen ? 2 : 6, py: 6, position: 'relative', minHeight: '200px' }}>
              <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 6, fontSize: isSmallScreen ? '24px' : '36px' }}>
                <span
                  style={{
                    textDecoration: 'underline',
                    textDecorationColor: '#FF8900',
                    textDecorationThickness: '3px',
                    textUnderlineOffset: '7px',
                  }}
                >
                  Our
                </span>{' '}
                Process
              </Typography>

              <Box sx={{ position: 'absolute', left: isSmallScreen ? '20px' : 'calc(50% - 2px)', top: 120, height: isSmallScreen ? 'calc(92% - 60px);' : 'calc(88% - 60px)', width: '6px', backgroundColor: theme.palette.grey[300], zIndex: 0 }} />

              <Box sx={{ position: 'absolute', left: isSmallScreen ? '20px' : 'calc(50% - 1px)', top: 120, height: `calc(${fillHeight}% - 40px)`, overflow: 'hidden', width: '6px', backgroundColor: theme.palette.primary.main, zIndex: 0, transition: 'height 0.3s ease-out' }} />

              {filteredProcess.map((item, index) => {
                const isLeft = index % 2 === 1;

                const dotTop = dotRefs.current[index]?.getBoundingClientRect().top ?? 0;
                const containerTop = containerRef.current?.getBoundingClientRect().top ?? 0;
                const containerHeight = containerRef.current?.offsetHeight ?? 0;

                const relativeDotTop = dotTop - containerTop;
                const currentFillHeight = (fillHeight / 100) * containerHeight;
                const isDotFilled = currentFillHeight >= relativeDotTop;

                return (
                  <Box key={index} sx={{ display: 'flex', flexDirection: isSmallScreen ? 'column' : isLeft ? 'row-reverse' : 'row', alignItems: 'flex-start', justifyContent: 'center', mb: 10, position: 'relative', paddingLeft: isSmallScreen ? '25px' : '0px', zIndex: 0 }}>
                    <Box
                      ref={(el) => (dotRefs.current[index] = el)}
                      sx={{
                        position: 'absolute',
                        zIndex: 0,
                        top: 0,
                        left: isSmallScreen ? '-5px' : 'calc(50% - 10px)',
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        backgroundColor: isDotFilled ? theme.palette.primary.main : theme.palette.grey[500],
                      }}
                    />

                    <Box sx={{ textAlign: isLeft ? 'left' : 'right', px: isSmallScreen ? 2 : 6, pt: 1, flex: 1 }}>
                      <img loading="lazy" src={item.icon} height={100} width={100} alt="icon" />
                    </Box>

                    <Box sx={{ flex: 1, whiteSpace: 'pre-line', px: isSmallScreen ? 2 : 6 }}>
                      <Typography variant="h5" sx={{ mb: 1 }}>
                        {item.title}
                      </Typography>
                      <Box dangerouslySetInnerHTML={{ __html: item.content }} sx={{ fontSize: '15px', color: '#444' }} />
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Box>
        )}

        {/* {showContactForm && (
        <Box
          sx={{
            position: 'fixed',
            top: 50,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'transparent',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            // zIndex: 9999,
          }}
        >
            <Box
              sx={{
                // backgroundColor: 'white',
                // padding: 4,
                borderRadius: 2,
                // width: '80%',
                boxShadow: 'none',
                position: 'relative',
              }}
            >
              <IconButton
                sx={{
                  position: 'absolute',
                  top: '50px !important',
                  right: 10,
                  color: 'grey.700',
                }}
                onClick={closeContactForm}
              >
                <CloseIcon />
              </IconButton>
              <ContactForm />
            </Box>

        </Box>
      )} */}

        <Modal open={showContactForm} onClose={() => setShowContactForm(false)} closeAfterTransition
          aria-labelledby="popup-modal" aria-describedby="popup-modal-description"
          sx={{ marginTop: '30px' }}
        >
          <Grid
            container
            justifyContent="center"
            alignItems="center"
            sx={{ height: "100vh" }}
          >

            <IconButton onClick={() => setShowContactForm(false)}
              sx={{
                position: 'absolute', top: "65px",
                right: isSmallScreen ? '25px' : 90,

                backgroundColor: 'transparent', zIndex: 1,
                '&:hover': { backgroundColor: 'transparent', },
              }}   ><CloseIcon sx={{ color: '#000000' }} />
            </IconButton>


              <ContactForm />

            </Box>

          </Grid>
        </Modal>
      </Container>
      <Footer />
    </>
  );
};

export default Service;

