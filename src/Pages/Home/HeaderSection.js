import { Container, Box, Typography, Button } from '@mui/material';
import React from 'react';
import logo from '../../Assets/Images/brand-logo.svg';
import useResponsive from '../../Hooks/useResponsive';
import bgRight from '../../Assets/Images/abiliobg.png';


const HeaderSection = () => {
    const { isSmallScreen } = useResponsive();

    return (
        <>
        <Box sx={{ background: 'linear-gradient(to bottom, #ffffff 0%, #2c64e3 40%, #2c64e3 100%)',
}}>

      
            <Container >

                <Box
                    sx={{
                        // background: 'linear-gradient(to bottom, #ffffff 0%, #2c64e3 40%, #2c64e3 100%)',
                        height: '100vh',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        color: 'white',
                        px: 2,
                        position: 'relative'
                    }}
                >
                    <Box
                        component="img"
                        src={bgRight}
                        alt="Background Right"
                        sx={{
                            position: 'absolute',
                            right:isSmallScreen?10: 0,
                            bottom:isSmallScreen?10: 2,
                            height: isSmallScreen ? '40%' : '80%',
                            opacity: 1,
                            pointerEvents: 'none',
                            zIndex: 0,
                        }}
                    />

                    {/* Logo and Contact */}
                    <Box sx={{
                        position: 'absolute',
                        top: isSmallScreen ? 10 : 20,
                        left: isSmallScreen ? 10 : 20,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                    }}
                    >
                        <img src={logo} alt="Abilio Logo"
                            style={{ height: isSmallScreen ? 40 : 50 }}
                        />

                    </Box>

                    <Button
                        variant="contained"
                        sx={{
                            position: 'absolute',
                            top: isSmallScreen ? 10 : 20,
                            right: isSmallScreen ? 10 : 20,
                            backgroundColor: '#0A50C6',
                            borderRadius: '8px',
                            textTransform: 'none',
                            fontSize: isSmallScreen ? '0.7rem' : '1rem',
                            px: isSmallScreen ? 2 : 3,
                            py: isSmallScreen ? 0.5 : 1,
                        }}
                    >
                        Contact Us
                    </Button>
<Container>

                    {/* Main Heading */}
                    <Typography
                        variant={isSmallScreen ? "h5" : "h4"}
                        component="h1"
                        sx={{ fontWeight: 700, mb: 2 }}
                    >
                        Get Website.
                    </Typography>
                    <Typography
                        variant={isSmallScreen ? "h4" : "h3"}
                        component="h2"
                        sx={{
                            fontWeight: 800,
                            color: '#FFA500',
                            mb: 2,
                        }}
                    >
                        Custom. Fast. Affordable.
                    </Typography>
                    <Typography
                        variant="subtitle1"
                        sx={{
                            maxWidth: 600,
                            mx: 'auto',
                            mb: 3,
                            fontSize: isSmallScreen ? '0.9rem' : '1rem'
                        }}
                    >
                        High-performance, affordable websites tailored just for you.
                    </Typography>
                    <Button
                        variant="contained"
                        sx={{
                            backgroundColor: '#24D17D',
                            color: 'white',
                            fontWeight: 600,
                            fontSize: isSmallScreen ? '0.9rem' : '1rem',
                            px: isSmallScreen ? 3 : 4,
                            py: isSmallScreen ? 1 : 1.5,
                            borderRadius: '8px',
                            boxShadow: 3,
                            textTransform: 'none',
                        }}
                    >
                        Get A Quote
                    </Button>
</Container>
                </Box>
            </Container>
            </Box>
        </>
    );
};

export default HeaderSection;


// import { Box, Typography, Button, Container } from '@mui/material';
// import React from 'react';
// import logo from '../../Assets/Images/brand-logo.svg';
// import useResponsive from '../../Hooks/useResponsive';
// import bgRight from '../../Assets/Images/abiliobg.png';

// const HeaderSection = () => {
//     const { isSmallScreen } = useResponsive();

//     return (
//         <>
//         {isSmallScreen ? (
//                 <>
//                 <Box sx={{display:'flex', alignItems:'center',justifyContent:'space-around',py:1,px:1}}>

//                 {/* Centered Logo */}
//                 <Box sx={{ zIndex: 1, display: 'flex', justifyContent: 'center' }}>
//                     <img src={logo} alt="Abilio Logo" style={{ height: 40 }} />
//                 </Box>

//                 {/* Contact Button at Bottom */}
//                 <Button   variant="contained"
//                     sx={{  backgroundColor: '#0A50C6',
//                         borderRadius: '8px', textTransform: 'none',  fontSize: '0.7rem', zIndex: 1,
//                         display: 'block', mx: 'auto',
//                     }}
//                 >
//                     Contact Us
//                 </Button>
//                 </Box>
                
//                 {/* Content Above Logo */}
//                 <Container sx={{ mb: 3, zIndex: 1, textAlign: 'center' }}>
//                     <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
//                         Get Website.
//                     </Typography>
//                     <Typography variant="h4" component="h2" sx={{ fontWeight: 800, color: '#FFA500', mb: 1 }}>
//                         Custom. Fast. Affordable.
//                     </Typography>
//                     <Typography
//                         variant="subtitle1"
//                         sx={{
//                             maxWidth: 600,
//                             mx: 'auto',
//                             mb: 2,
//                             fontSize: '0.9rem',
//                         }}
//                     >
//                         High-performance, affordable websites tailored just for you.
//                     </Typography>
//                     <Button
//                         variant="contained"
//                         sx={{
//                             backgroundColor: '#24D17D',
//                             color: 'white',
//                             fontWeight: 600,
//                             fontSize: '0.9rem',
//                             px: 3,
//                             py: 1,
//                             borderRadius: '8px',
//                             boxShadow: 3,
//                             textTransform: 'none',
//                         }}
//                     >
//                         Get A Quote
//                     </Button>
//                 </Container>
//                 </>
//             ) : (

//             <Box
//                 sx={{
//                     background: 'linear-gradient(to bottom, #ffffff 0%, #2c64e3 40%, #2c64e3 100%)',
//                     height: '100vh',
//                     display: 'flex',
//                     flexDirection: 'column',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     textAlign: 'center',
//                     color: 'white',
//                     px: 2,
//                     position: 'relative'
//                 }}
//             >
//                 <Box
//                     component="img"
//                     src={bgRight}
//                     alt="Background Right"
//                     sx={{
//                         position: 'absolute',
//                         right: isSmallScreen ? 10 : 0,
//                         bottom: isSmallScreen ? 10 : 2,
//                         height: isSmallScreen ? '40%' : '80%',
//                         opacity: 1,
//                         pointerEvents: 'none',
//                         zIndex: 0,
//                     }}
//                 />

//                 {/* Logo and Contact */}
//                 <Box sx={{
//                     position: 'absolute',
//                     top: isSmallScreen ? 10 : 20,
//                     left: isSmallScreen ? 10 : 20,
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: 1,
//                 }}>
//                     <img src={logo} alt="Abilio Logo" style={{ height: isSmallScreen ? 40 : 50 }} />
//                 </Box>

//                 <Button
//                     variant="contained"
//                     sx={{
//                         position: 'absolute',
//                         top: isSmallScreen ? 10 : 20,
//                         right: isSmallScreen ? 10 : 20,
//                         backgroundColor: '#0A50C6',
//                         borderRadius: '8px',
//                         textTransform: 'none',
//                         fontSize: isSmallScreen ? '0.7rem' : '1rem',
//                         px: isSmallScreen ? 2 : 3,
//                         py: isSmallScreen ? 0.5 : 1,
//                     }}
//                 >
//                     Contact Us
//                 </Button>

//                 {/* Content */}
//                 <Container sx={{ textAlign: 'center' }}>
//                     <Typography
//                         variant={isSmallScreen ? "h5" : "h3"}
//                         component="h1"
//                         sx={{ fontWeight: 700, mb: 2 }}
//                     >
//                         Get Website.
//                     </Typography>
//                     <Typography
//                         variant={isSmallScreen ? "h4" : "h3"}
//                         component="h2"
//                         sx={{
//                             fontWeight: 800,
//                             color: '#FFA500',
//                             mb: 2,
//                         }}
//                     >
//                         Custom. Fast. Affordable.
//                     </Typography>
//                     <Typography
//                         variant="subtitle1"
//                         sx={{
//                             maxWidth: 600,
//                             mx: 'auto',
//                             mb: 3,
//                             fontSize: isSmallScreen ? '0.9rem' : '1rem'
//                         }}
//                     >
//                         High-performance, affordable websites tailored just for you.
//                     </Typography>
//                     <Button
//                         variant="contained"
//                         sx={{
//                             backgroundColor: '#24D17D',
//                             color: 'white',
//                             fontWeight: 600,
//                             fontSize: isSmallScreen ? '0.9rem' : '1rem',
//                             px: isSmallScreen ? 3 : 4,
//                             py: isSmallScreen ? 1 : 1.5,
//                             borderRadius: '8px',
//                             boxShadow: 3,
//                             textTransform: 'none',
//                         }}
//                     >
//                         Get A Quote
//                     </Button>
//                 </Container>
//             </Box>
//             )}
//         </>
//     );
// };

// export default HeaderSection;

