// import { Box, Container, Grid, Typography, Button } from '@mui/material';
// import React from 'react';
// import certifiedImge from '../../Assets/Images/certified.png';
// import springImage from '../../Assets/Images/spring1.png';
// import herologo from '../../Assets/Images/herologo.png';
// import heroImage from '../../Assets/Images/mainImage.png';
// import peopleImage from '../../Assets/Images/peoples.png';
// import ratings from '../../Assets/Images/heroratting.png';
// import springImage2 from '../../Assets/Images/spring2.png';
// import startupImage from '../../Assets/Images/startup.png';
// import msmeImage from '../../Assets/Images/msme.png';
// import DoneIcon from '@mui/icons-material/Done';
// import homeAppDevImg from "../../Assets/Images/homeAppDev.png"
// import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
// import headerImage from "../../Assets/Images/hero.png"

// import frame from "../../Assets/Images/Frame.png"
// import useResponsive from '../../Hooks/useResponsive';
// const HeroSection = () => {
//     const { isSmallScreen, isMediumScreen } = useResponsive();
//     return (
//         <>
//             <Box sx={{ backgroundColor: "#EBF0FF" }}>
//                 <Box sx={{
//                     // height:"100vh",
//                     backgroundColor: "#FFFFFF", borderRadius: "0px 0px 50px 50px", boxShadow: "0px 4px 4px 0px #00000040"
//                 }}>
//                     <Container sx={{ mt: 4, }} >
//                         <Box >
//                             {/* Top Section with Positioned Images */}
//                             <Grid container spacing={4} alignItems="center" justifyContent="space-between">
//                                 <Grid item xs={12} md={4} sx={{ display: isSmallScreen ? "none" : "flex" }}>
//                                     <Box sx={{ textAlign: 'center', position: 'relative' }}>
//                                         {/* <img loading="lazy"  src={msmeImage} alt="MSME Certified" style={{ width: '100px' }} /> */}
//                                         <Box sx={{ position: 'absolute', right: '-182px' }}>
//                                             <img loading="lazy" src={springImage} alt="Spring" style={{ maxWidth: '86px' }} />
//                                         </Box>
//                                     </Box>
//                                 </Grid>



//                                 <Grid item xs={12} size={isSmallScreen ? 12 : 8} sx={{ textAlign: isSmallScreen ? 'left' : 'center', mt: isSmallScreen ? "10px" : "0px" }}>
//                                     <Typography variant="h2" fontWeight="bold" sx={{ fontSize: isSmallScreen ? '28px' : '50px' }}>
//                                         Unlock Your Potential
//                                     </Typography>
//                                     <Typography variant="h2" fontWeight="bold" sx={{ mt: 1, fontSize: isSmallScreen ? '28px' : '50px' }}>
//                                         Discover{' '}
//                                         <Box component="span" sx={{ color: '#2979ff', textDecoration: 'none' }}>
//                                             Success Strategies!
//                                         </Box>
//                                     </Typography>
//                                 </Grid>

//                                 <Grid item xs={12} md={4} sx={{ display: isSmallScreen ? 'none' : 'block', }}>
//                                     <Box sx={{ textAlign: 'center', position: 'relative' }}>
//                                         {/* <img loading="lazy"  src={certifiedImge} alt="Certified" style={{ width: '100px' }} /> */}
//                                         <Box sx={{ position: 'absolute', top: '0px', left: '-200px' }}>
//                                             <img loading="lazy" src={springImage2} alt="Spring 2" style={{ maxWidth: '70px' }} />
//                                         </Box>
//                                     </Box>
//                                 </Grid>
//                             </Grid>

//                             {/* Bottom Section with Relative Parent for Positioned Logos */}
//                             <Box sx={{ position: '', display: isSmallScreen ? 'none' : 'block', }}>
//                                 <Grid container spacing={4} alignItems="center" sx={{ display: 'flex', justifyContent: 'space-between', }}>

//                                     <Grid item xs={12} size={4}>
//                                         <Typography variant="body1" width="90%">
//                                             Our approach integrates personal development, strategic planning, and purposeful action.
//                                             Our methods empower you to unlock your potential and offer a clear roadmap to success.
//                                         </Typography>
//                                         <Box sx={{ display: "flex", alignItems: "center", paddingTop: "20px" }}>
//                                             <img src={startupImage} width="90px" height="90px" alt='' style={{ padding: " 0px 20px" }} loading="lazy" />
//                                             <img src={msmeImage} width="90px" height="90px"  alt=""style={{ padding: "0px 20px" }} loading="lazy" />
//                                         </Box>
//                                     </Grid>

//                                     <Grid item xs={12} size={4}>
//                                         <Box sx={{ display: 'flex', justifyContent: 'center', }}>
//                                             <img loading="lazy" src={headerImage} alt="Hero" style={{ width: '550px', height: "350px" }} />
//                                         </Box>
//                                     </Grid>

//                                     <Grid item xs={12} size={4} sx={{ textAlign: 'center' }}>
//                                         <img loading="lazy" src={peopleImage} alt="People" style={{ maxWidth: '150px' }} />
//                                         <Typography variant="body2" sx={{
//                                             mt: 1
//                                         }}
//                                         >
//                                             Trusted by 50+ companies around the world
//                                         </Typography>
//                                         <Box sx={{ display: "flex", alignItems: "center", paddingTop: "20px", justifyContent: "end" }}>
//                                             <img src={certifiedImge} width="90px" height="90px" style={{ padding: " 0px 20px" }} loading="lazy" />
//                                             <img src={herologo} width="90px" height="90px" style={{ padding: "0px 20px" }} loading="lazy" />
//                                         </Box>
//                                     </Grid>
//                                 </Grid>

//                                 {/* Positioned Logos */}
//                                 {/* <Box sx={{ position: 'absolute', top: 13, left: 350, transform: 'translateX(-50%)', display: isSmallScreen ? 'none' : 'block', }}>
//                                     <img src={herologo} alt="Hero Logo" style={{ width: '100px' }} />
//                                 </Box> */}

//                                 {/* <Box sx={{ position: 'absolute', top: 6, right: 300, display: isSmallScreen ? 'none' : 'block', }}>
//                                     <img src={startupImage} alt="Startup" style={{ width: '100px', height: '100px' }} />
//                                 </Box> */}
//                                 {/* <Box sx={{ position: 'absolute', bottom: 0, right: "270px", top: "165px", display: isSmallScreen ? 'none' : 'block', }}>
//                                     <img src={frame} alt="Startup" style={{ width: '250px', background: 'transparent', opacity: 0.1 }} />
//                                 </Box>
//                                 <Box sx={{ position: 'absolute', top: -71, right: 146, display: isSmallScreen ? 'none' : 'block', }}>
//                                     <img src={frame} alt="Startup" style={{ width: '250px', background: 'transparent', opacity: 0.1, }} />
//                                 </Box> */}


//                             </Box>

//                             {/* responsive  */}
//                             <Box sx={{ position: '', display: isSmallScreen ? 'flex' : 'none', flexDirection: "column", mt: 2, mb: 2 }}>
//                                 <Grid container spacing={4} alignItems="center" sx={{ display: 'flex', }}>
//                                     <Grid item xs={12} size={12} >
//                                         <Box sx={{ display: 'flex', justifyContent: 'center', }}>
//                                             <img loading="lazy" src={headerImage} alt="Hero" style={{ width: '100%' }} />
//                                         </Box>
//                                         {/* <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
//                                             <Button variant="contained" color="primary" sx={{ backgroundColor: '#2979ff', color: '#fff', padding: '5px 10px', borderRadius: '50px', boxShadow: "0px 4px 4px 0px #00000040" }}>
//                                                 <Typography variant='body1' color='#FFF'>Get In Touch</Typography></Button>
//                                         </Box> */}
//                                     </Grid>
//                                     <Grid item xs={12} size={12}>
//                                         <Typography variant="body1">
//                                             Our approach combines personal growth, effective planning, and focused action.
//                                             Our strategies can help you harness your capabilities and provide you with a roadmap for success.
//                                         </Typography>
//                                     </Grid>
//                                     <Grid item xs={12} size={12} sx={{ textAlign: 'center' }}>
//                                         <img loading="lazy" src={peopleImage} alt="People" style={{ maxWidth: '150px' }} />
//                                         <Typography variant="body2" sx={{ mt: 1 }}>
//                                             Trusted by 50+ companies around the world
//                                         </Typography>
//                                         <img loading="lazy" src={ratings} alt="Ratings" style={{ width: '150px', marginTop: '10px' }} />
//                                         <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: "10px" }}>
//                                             <Typography variant="h4" fontWeight="bold">
//                                                 7 Years
//                                             </Typography>
//                                             <Typography variant="body2" sx={{ mb: 2 }}>Of Experience</Typography>
//                                         </Box>
//                                         {/* <Box sx={{ display: "flex",justifyContent:'space-between', alignItems: "center", paddingTop: "20px" }}>
//                                             <img src={startupImage} width="80px" height="80px" style={{ padding: " 5px 10px" }} loading="lazy" />
//                                             <img src={msmeImage} width="80px" height="80px" style={{ padding: "5px 10px" }} loading="lazy" />
//                                             <img src={certifiedImge} width="80px" height="80px" style={{ padding: " 5px 10px" }} loading="lazy" />
//                                             <img src={herologo} width="80px" height="80px" style={{ padding: "5px 10px" }} loading="lazy" />
//                                         </Box> */}
//                                          <Box sx={{ display: "flex", alignItems: "center", paddingTop: "20px" }}>
//                                             <img src={startupImage} width={isSmallScreen ? '60px' : "60px"} height={isSmallScreen ? '60px' : "90px"} style={{ padding: " 5px 10px" }} loading="lazy" />
//                                             <img src={msmeImage} width={isSmallScreen ? '60px' : "60px"} height={isSmallScreen ? '60px' : "90px"} style={{ padding: "5px 10px" }} loading="lazy" />
//                                             <img src={certifiedImge} width={isSmallScreen ? '60px' : "60px"} height={isSmallScreen ? '60px' : "90px"} style={{ padding: " 5px 10px" }} loading="lazy" />
//                                             <img src={herologo} width={isSmallScreen ? '60px' : "60px"} height={isSmallScreen ? '60px' : "90px"} style={{ padding: "5px 10px" }} loading="lazy" />
//                                         </Box>
//                                     </Grid>
//                                 </Grid>
//                             </Box>

//                         </Box>
//                         {/* <Box sx={{ alignItems: 'center', justifyContent: 'center', gap: "10px", display: isSmallScreen ? 'none' : 'flex', }}>
//                             <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: "center", width: "300px", backgroundColor: "#FFF", padding: '10px 20px', borderRadius: "10px", border: "1px solid #E8E8E8", marginBottom: "-30px" }}>

//                                 <Button variant="contained" color="primary" sx={{ backgroundColor: '#2979ff', color: '#fff', padding: '10px 20px', borderRadius: '5px', width: "200px", borderRadius: "50px" }}>
//                                     <Typography variant='body1' color='#FFF'>Get In Touch</Typography></Button>
//                             </Box>
//                         </Box> */}
//                     </Container>
//                 </Box>
//                 <Box sx={{ backgroundColor: '', pt: 17, pb: "50px", marginTop: "-50px", zIndex: "1000px" }}>
//                     <Container>
//                         <Typography variant="h2" sx={{ fontWeight: 'bold', mb: 1, textAlign: 'center', fontSize: '40px' }}>
//                             App Development Company in Hyderabad
//                         </Typography>
//                         <Typography variant="h6" sx={{ mb: 4, textAlign: 'center' }}>
//                             For over 7 years, we've fueled the growth of our clients and partners by combining strategic insight with cutting-edge technology.                        </Typography>

//                         <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', justifyContent: 'space-between' }}>
//                             {/* Left Text Column */}
//                             <Box sx={{ flex: 1 }}>
//                                 <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
//                                     Our Endless Curiosity In:
//                                 </Typography>

//                                 {[
//                                     'UI / UX Design',
//                                     'Web/Mobile Application Development',
//                                     'Digital Marketing Services',
//                                     'Enterprise Solutions',
//                                     'Machine Learning & Artificial Intelligence',
//                                     'Internet of Things (IoT)',
//                                     'IT Consulting',
//                                     'Tech Support'
//                                 ].map((item, index) => (
//                                     <Box key={index} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
//                                         <DoneIcon sx={{ color: '#26D287', mr: 1 }} />
//                                         <Typography variant="body1">{item}</Typography>
//                                     </Box>
//                                 ))}

//                                 <Typography variant="body1" sx={{ mt: 3, maxWidth: 500 }}>
//                                     We speak the language of customer needs and satisfaction. Our goal is to deliver precise solutions that create lasting value, empowering our clients to drive transformational change in their industry.
//                                 </Typography>    </Box>

//                             {/* Right Image */}
//                             <Box sx={{ flex: 1, textAlign: 'center', mt: { xs: 4, md: 0 } }}>
//                                 <img loading="lazy" src={homeAppDevImg} alt="App Development" style={{ maxWidth: '100%', height: 'auto' }} />
//                             </Box>
//                         </Box>
//                     </Container>
//                 </Box>
//             </Box>
//         </>

//     );
// };

// export default HeroSection;



// import React from 'react';
// import { Box, Typography, Avatar, Stack, Grid, Container } from '@mui/material';
// import abilioheader from '../../Assets/Images/abilioheader.png'
// import peoples from '../../Assets/Images/peoples.png'
// import iso from '../../Assets/Images/iso.png'
// import startupind from '../../Assets/Images/startupind.png'
// import msmi from '../../Assets/Images/msmi.png'
// import otabu from '../../Assets/Images/otabu.png'
// import useResponsive from '../../Hooks/useResponsive';

// const HeroSection = () => {
//         const { isSmallScreen } = useResponsive();
//   return (
//     <Box sx={{  py: 6 }}>
//       <Container maxWidth="lg">
//         <Box display="flex" justifyContent="space-between" flexWrap="wrap">
//           {/* Left Content Area */}
//           <Box flex={1} minWidth={300} mr={4}>
//             <Typography variant="h3" fontWeight="bold" gutterBottom>
//               Unlock Your Potential Discover
//             </Typography>
//             <Typography variant="h2" fontWeight="bold" color="primary" gutterBottom>
//               Success Strategies!
//             </Typography>
//             <Typography variant="body1" sx={{ maxWidth: 600, mb: 4 }}>
//               Our approach combines personal growth, effective planning, and focused action. Our strategies can help you harness your capabilities and provide you with a roadmap for success.
//             </Typography>

//             <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 4 }}>
//               <Stack direction="row" spacing={-1}>
//               <img src={peoples} alt="cert1" height={60} />
//               </Stack>
//               <Typography variant="body1">
//                 Trusted by 50+ companies around the world
//               </Typography>
//             </Stack>

//             <Stack direction="row" spacing={4} justifyContent="flex-start" mb={4}>
//               <img src={iso} alt="cert1" height={90} width={90}/>
//               <img src={startupind} alt="cert2" height={90} width={90}/>
//               <img src={msmi} alt="cert3" height={90} width={90}/>
//               <img src={otabu} alt="cert4" height={90} width={90}/>
//             </Stack>

//             <Typography variant="h5" fontWeight="bold">
//               7 Years Of Experience
//             </Typography>
//           </Box>

//           {/* Right Image Dummy Area */}
//           <Box
//             flexShrink={0}
//             sx={{
//               display: 'flex',
//               flexDirection: 'column',
//               alignItems: 'flex-end',
//               gap: 2,
//               mt: { xs: 4, md: 0 },
//               width: 300,
//             }}
//           >
//             <img src={abilioheader} style={{height:400,width:400}}/>
//           </Box>
//         </Box>
//       </Container>
//     </Box>
//   );
// };

// export default HeroSection;





// ----------------------------------------------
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
        display: 'flex', alignItems: 'center',
        //  height: { md: '100vh', xs: 'auto' },
        py: { xs: 4, md: 6 }, backgroundColor: "#FFFFFF", borderRadius: "0px 0px 50px 50px", boxShadow: "0px 4px 4px 0px #00000040"
      }}>
        <Container maxWidth="lg">
          <Box sx={{}} display="flex" justifyContent="space-between" flexWrap="wrap" alignItems="center" >
            {/* Left Content Area */}
            <Box flex={1} >
              {/* Headings and Description */}
              <Box textAlign={{ xs: 'center', md: 'left' }} sx={{ position: "relative" }} >
                <Typography variant={isSmallScreen ? 'h4' : 'h3'} fontWeight="bold"
                  //  sx={{position:'relative',zIndex:1}}
                  gutterBottom >
                  Unlock Your Potential Discover
                </Typography>
                <Typography variant={isSmallScreen ? 'h5' : 'h3'} fontWeight="bold" color="primary" gutterBottom  >
                  Success Strategies!
                </Typography>
                <Typography variant="body1" sx={{ maxWidth: 680, mb: 4, mx: { xs: 'auto', md: 0 } }}>
                  Our approach combines personal growth, effective planning, and focused action. Our strategies can help you harness your capabilities and provide you with a roadmap for success.
                </Typography>

                <Box sx={{ display: isSmallScreen ? 'none' : 'auto', position: 'absolute', right: -86, top: -42, }}>
                  <img src={vector} height={180} width={180} alt='' />
                </Box>
              </Box>

              {/* Trusted by Section */}
              <Stack direction={{ xs: 'column', sm: 'row' }}
                spacing={2} alignItems="center" justifyContent={{ xs: 'center', md: 'flex-start' }} sx={{ mb: 4 }}
              >
                <img src={peoples} alt="people" height={isSmallScreen ? 40 : 60}
                  style={{ marginBottom: isSmallScreen ? 8 : 0 }}
                />
                <Typography variant="body1" textAlign={{ xs: 'center', sm: 'left' }}>
                  Trusted by 50+ companies around the world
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
                <img src={iso} alt="cert1" height={80} width={80} />
                <img src={startupind} alt="cert2" height={80} width={80} />
                <img src={msmi} alt="cert3" height={80} width={80} />
                <img src={otabu} alt="cert4" height={80} width={80} />
              </Stack>


              <Typography variant="h5" fontWeight="bold"> 7 Years Of Experience </Typography>
            </Box>


            {/* Right Image with Responsive Background Dots */}
            <Box sx={{ position: "relative" }}>
              <Box
                flexShrink={0}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-end',
                  position: '',
                  gap: 2,

                  mt: { xs: 4, md: 0 },
                  width: isSmallScreen ? 300 : 400,
                  height: isSmallScreen ? 300 : 400,
                }}
              >
                {/* Decorative dot top-right */}
                <Box
                  component="img"
                  src={dot}
                  alt="Dot Top Right"
                  sx={{
                    position: 'absolute',
                    top: -50,
                    right: 40,
                    display: isSmallScreen ? 'none' : 'flex',
                    width: isSmallScreen ? 80 : 120,
                    height: isSmallScreen ? 80 : 120,
                  }}
                />

                {/* Decorative dot bottom-left */}
                <Box
                  component="img"
                  src={dot2}
                  alt="Dot Bottom Left"
                  sx={{
                    position: 'absolute',
                    bottom: -43,
                    left: -30,
                    width: isSmallScreen ? 80 : 120,
                    height: isSmallScreen ? 80 : 150,
                    display: isSmallScreen ? 'none' : 'flex'
                  }}
                />

                {/* Main image */}
                <Box>

                </Box>
                <img
                  src={abilioheader}
                  alt="Abilio Header"
                  style={{
                    height: isSmallScreen ? 200 : 400,
                    width: isSmallScreen ? 200 : 400,
                    zIndex: 1
                  }}
                />
              </Box>
            </Box>

          </Box>
        </Container>
      </Box>
      <Box sx={{ pt: 17, pb: "50px", marginTop: "-50px", zIndex: "1000px" }}>
        <Container>
          <Typography variant="h2" sx={{ fontWeight: 'bold', mb: 1, textAlign: 'center', fontSize: '40px' }}>
            App Development Company in Hyderabad
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, textAlign: 'center' }}>
            For over 7 years, we've fueled the growth of our clients and partners by combining strategic insight with cutting-edge technology.                        </Typography>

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
