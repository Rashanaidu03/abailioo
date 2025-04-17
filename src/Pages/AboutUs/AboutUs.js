// import React from 'react';
// import Header from '../../Common/Header'
// import aboutus from "../../Assets/Images/aboutus-background.png"
// import {
//     Box,
//     Typography,
//     Container,
//     Paper,
//     Avatar,
//     useTheme
// } from '@mui/material';
// import useResponsive from '../../Hooks/useResponsive';
// import languages from '../../Assets/Images/launguages.png'

// const AboutUs = () => {
//     const theme = useTheme();
//         const { isSmallScreen } = useResponsive();


//     const aboutUsContent = {
//         companyName: "Abilio IT Solutions - Your one stop partner for everything design,technology and marketing.",
//         intro: "Our rich background lies in earning hard experiences in software development and digital marketing from working with 180+ clients worldwide. We’re a bold thinking company for brands that want to make a real difference, and walk an extra mile to serve a common goal. With us, our workflow will automatically enable you to create high-fidelity technological systems that you can expand to make your business goals come to life",
//         highlight: "With us, you win. With us, your goal is our goal.",
//         cards: [
//             {
//                 title: "Vision",
//                 prefix: "Our",
//                 description:
//                     "Empowering global progress through transformative technology, visionary design, and collaborative innovation, forging a future where every business achieves its  potential.",
//                 bgColor: "#D6E4FF",
//                 icon: "https://img.icons8.com/color/48/light-on.png"
//             },
//             {
//                 title: "Mission",
//                 prefix: "Our",
//                 description:
//                     "We specialize in building category-defining products through the latest technology built by the best craftsmen you can rely on. We are transparent, simple and nimble– the combination to be your perfect partner.",
//                 bgColor: "#96FFE1",
//                 icon: "https://img.icons8.com/color/48/target.png"
//             },
//             {
//                 title: "Values",
//                 prefix: "Our",
//                 description: [
//                     "Honesty, to give and deliver the best outcome always.",
//                     "Empathy, to see things from the other side, the user side.",
//                     "Reliability, to be with companies long term, constantly delivering on promises."
//                 ],
//                 bgColor: "#FFD79E",
//                 icon: "https://img.icons8.com/color/48/diamond.png"
//             }
//         ]
//     };

//     return (
//         <>
//             <Box>
//                 <Header backgroundColor="#26D287E5" backgroundImage={aboutus} title="About Us" description="Our vision is to serve you with best solutions." />
//             </Box>
//             <Box sx={{ py: 6 }}>
//                 <Container maxWidth="lg">
//                     <Box sx={{ display: 'flex', gap: '15px' }}>

//                         <Box sx={{ py: 6, }}>


//                             <Typography variant="h4"
//                                 sx={{
//                                     fontWeight: 'bold',
//                                     // textAlign: 'start',
//                                     mb: 6, fontSize: isSmallScreen ? '24px' : '36px',
//                                 }}
//                             >
//                                 <span style={{
//                                     textDecoration: 'underline',
//                                     textDecorationColor: '#FF8900',
//                                     textDecorationThickness: '3px',
//                                     textUnderlineOffset: '5px'
//                                 }}>
//                                     About
//                                 </span>
//                                 {' '}Us
//                             </Typography>

//                             <Typography variant="subtitle2" gutterBottom>
//                                 {aboutUsContent.companyName}
//                             </Typography>
//                             <Typography variant="body1" gutterBottom sx={{ width: '90%' }}>
//                                 {aboutUsContent.intro}
//                             </Typography>

//                             <Typography
//                                 variant="body1"
//                                 sx={{ fontWeight: 600, mt: 1, mb: 4 }}
//                                 color="text.primary"
//                             >
//                                 {aboutUsContent.highlight}
//                             </Typography>
//                         </Box>
//                         <Box sx={{ display: 'flex', flexDirection: 'column' }}>

//                             <Box sx={{ display: 'flex', gap: '10px' }}>

//                                 <Box sx={{ mb: 1 }}>
//                                     <Paper
//                                         elevation={3}
//                                         sx={{
//                                             backgroundColor: aboutUsContent.cards[0].bgColor,
//                                             p: 2,
//                                             borderRadius: 3,
//                                             position: 'relative'
//                                         }}
//                                     >
//                                         <Typography variant="h5" fontWeight="bold" gutterBottom>
//                                             {aboutUsContent.cards[0].prefix}
//                                         </Typography>
//                                         <Typography variant="h5" fontWeight="bold">
//                                             {aboutUsContent.cards[0].title}
//                                         </Typography>
//                                         <Typography variant="body2" sx={{ mt: 1 }}>
//                                             {aboutUsContent.cards[0].description}
//                                         </Typography>
//                                         <Avatar
//                                             src={aboutUsContent.cards[0].icon}
//                                             alt="Vision Icon"
//                                             sx={{
//                                                 width: 48,
//                                                 height: 48,
//                                                 position: 'absolute',
//                                                 top: 16,
//                                                 right: 16
//                                             }}
//                                         />
//                                     </Paper>
//                                 </Box>

//                                 {/* Card 2: Mission */}
//                                 <Box sx={{ mb: 1 }}>
//                                     <Paper
//                                         elevation={3}
//                                         sx={{
//                                             backgroundColor: aboutUsContent.cards[1].bgColor,
//                                             p: 2,
//                                             borderRadius: 3,
//                                             position: 'relative'
//                                         }}
//                                     >
//                                         <Typography variant="h5" fontWeight="bold" gutterBottom>
//                                             {aboutUsContent.cards[1].prefix}
//                                         </Typography>
//                                         <Typography variant="h5" fontWeight="bold">
//                                             {aboutUsContent.cards[1].title}
//                                         </Typography>
//                                         <Typography variant="body2" sx={{ mt: 1 }}>
//                                             {aboutUsContent.cards[1].description}
//                                         </Typography>
//                                         <Avatar
//                                             src={aboutUsContent.cards[1].icon}
//                                             alt="Mission Icon"
//                                             sx={{
//                                                 width: 48,
//                                                 height: 48,
//                                                 position: 'absolute',
//                                                 top: 16,
//                                                 right: 16
//                                             }}
//                                         />
//                                     </Paper>
//                                 </Box>
//                             </Box>

//                             {/* Card 3: Values */}
//                             <Box >
//                                 <Paper elevation={3}
//                                     sx={{
//                                         backgroundColor: aboutUsContent.cards[2].bgColor, p: 1,
//                                         borderRadius: 3,  position: 'relative'
//                                     }}
//                                 >
//                                     <Typography variant="h5" fontWeight="bold" gutterBottom>
//                                         {aboutUsContent.cards[2].prefix}
//                                     </Typography>
//                                     <Typography variant="h5" fontWeight="bold">
//                                         {aboutUsContent.cards[2].title}
//                                     </Typography>
//                                     <Box sx={{ mt: 1 }}>
//                                         {aboutUsContent.cards[2].description.map((point, i) => (
//                                             <Typography variant="body2" key={i} >
//                                                 • {point}
//                                             </Typography>
//                                         ))}
//                                     </Box>
//                                     <Avatar
//                                         src={aboutUsContent.cards[2].icon}
//                                         alt="Values Icon"
//                                         sx={{
//                                             width: 48,
//                                             height: 48,
//                                             position: 'absolute',
//                                             bottom: 16,
//                                             right: 16
//                                         }}
//                                     />
//                                 </Paper>
//                             </Box>
//                         </Box>
//                     </Box>

//                     {/* Our Technologies */}
//                     <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} alignItems='center' py={4} >
//                         <Box flex="1">
//                             <img
//                                 src={languages}
//                                 alt="Abilio IT Solutions"
//                                 style={{ width: '100%', height: 'auto', borderRadius: '8px' }}
//                             />
//                         </Box>

//                         <Box
//                             flex="1"
//                             sx={{
//                                 display: 'flex',
//                                 flexDirection: 'column',
//                                 justifyContent: { xs: 'flex-start', md: 'flex-end' }, // bottom-align only on md+
//                                 alignItems: 'flex-start',
//                                 px: { xs: 0, md: 4 },
//                                 py: { xs: 4, md: 0 },
//                             }}
//                         >
//                             <Typography
//                                 variant="h4"
//                                 sx={{
//                                     fontWeight: 'bold',
//                                     mb: 3,
//                                     fontSize: isSmallScreen ? '24px' : '36px',
//                                 }}
//                             >
//                                 <span
//                                     style={{
//                                         textDecoration: 'underline',
//                                         textDecorationColor: '#FF8900',
//                                         textDecorationThickness: '3px',
//                                         textUnderlineOffset: '5px',
//                                     }}
//                                 >
//                                     Our
//                                 </span>{' '}
//                                 Technologies
//                             </Typography>

//                             <Typography variant="body2" gutterBottom>
//                                 The standard thing to expect from any other experienced company like ours is probably mobile apps, websites, digital marketing etc. But at Versatile IT Solutions, we do more. We let you expect more. Our work starts with consulting with you on what your brand wants to do in the voice that people want to hear it in. Next, we design a collaborative process where everyone is involved and aligned to achieve a common front. Doing this creates an overall experience like no other. Our core focus is building relationships that matter, above all.
//                             </Typography>

//                             <Typography variant="body2">
//                                 We deliver big ideas and bigger results because we believe that we know the industry by pulse. Our USP lies in applying our near-expert knowledge to various verticals, and creating use cases that set the standard for the entire industry.
//                             </Typography>
//                         </Box>
//                     </Box>


//                 </Container>
//             </Box>
//         </>
//     );
// };

// export default AboutUs;


// import React from 'react';
// import Header from '../../Common/Header';
// import aboutus from '../../Assets/Images/aboutus-background.png';
// import {
//     Box,
//     Typography,
//     Container,
//     Paper,
//     Avatar,
//     useTheme,
//     Stack,
// } from '@mui/material';
// import useResponsive from '../../Hooks/useResponsive';
// import languages from '../../Assets/Images/launguages.png';

// const AboutUs = () => {
//     const theme = useTheme();
//     const { isSmallScreen } = useResponsive();

//     const aboutUsContent = {
//         companyName: "Abilio IT Solutions - Your one stop partner for everything design, technology and marketing.",
//         intro: "Our rich background lies in earning hard experiences in software development and digital marketing from working with 180+ clients worldwide. We’re a bold thinking company for brands that want to make a real difference, and walk an extra mile to serve a common goal. With us, our workflow will automatically enable you to create high-fidelity technological systems that you can expand to make your business goals come to life",
//         highlight: "With us, you win. With us, your goal is our goal.",
//         cards: [
//             {
//                 title: "Vision",
//                 prefix: "Our",
//                 description:
//                     "Empowering global progress through transformative technology, visionary design, and collaborative innovation, forging a future where every business achieves its potential.",
//                 bgColor: "#D6E4FF",
//                 icon: "https://img.icons8.com/color/48/light-on.png"
//             },
//             {
//                 title: "Mission",
//                 prefix: "Our",
//                 description:
//                     "We specialize in building category-defining products through the latest technology built by the best craftsmen you can rely on. We are transparent, simple and nimble– the combination to be your perfect partner.",
//                 bgColor: "#96FFE1",
//                 icon: "https://img.icons8.com/color/48/target.png"
//             },
//             {
//                 title: "Values",
//                 prefix: "Our",
//                 description: [
//                     "Honesty, to give and deliver the best outcome always.",
//                     "Empathy, to see things from the other side, the user side.",
//                     "Reliability, to be with companies long term, constantly delivering on promises."
//                 ],
//                 bgColor: "#FFD79E",
//                 icon: "https://img.icons8.com/color/48/diamond.png"
//             }
//         ]
//     };

//     return (
//         <>
//             <Box>
//                 <Header
//                     backgroundColor="#26D287E5"
//                     backgroundImage={aboutus}
//                     title="About Us"
//                     description="Our vision is to serve you with best solutions."
//                 />
//             </Box>

//             <Box sx={{ py: 6 }}>
//                 <Container maxWidth="lg">
//                     <Stack
//                         direction={{ xs: 'column', md: 'row' }}
//                         spacing={4}
//                         alignItems="flex-start"
//                     >
//                         {/* Left Side Content */}
//                         <Box sx={{ flex: 1 }}>
//                             <Typography
//                                 variant="h4"
//                                 sx={{
//                                     fontWeight: 'bold',
//                                     mb: 3,
//                                     fontSize: isSmallScreen ? '24px' : '36px',
//                                 }}
//                             >
//                                 <span
//                                     style={{
//                                         textDecoration: 'underline',
//                                         textDecorationColor: '#FF8900',
//                                         textDecorationThickness: '3px',
//                                         textUnderlineOffset: '5px',
//                                     }}
//                                 >
//                                     About
//                                 </span>{' '}
//                                 Us
//                             </Typography>

//                             <Typography variant="subtitle2" gutterBottom>
//                                 {aboutUsContent.companyName}
//                             </Typography>
//                             <Typography variant="body1" gutterBottom sx={{ width: '100%' }}>
//                                 {aboutUsContent.intro}
//                             </Typography>
//                             <Typography
//                                 variant="body1"
//                                 sx={{ fontWeight: 600, mt: 2, mb: 4 }}
//                                 color="text.primary"
//                             >
//                                 {aboutUsContent.highlight}
//                             </Typography>
//                         </Box>

//                         {/* Right Side Cards */}
//                         <Box sx={{ flex: 1 }}>
//                             <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
//                                 {/* Card 1: Vision */}
//                                 <Paper
//                                     elevation={3}
//                                     sx={{
//                                         backgroundColor: aboutUsContent.cards[0].bgColor,
//                                         p: 2,
//                                         borderRadius: 3,
//                                         position: 'relative',
//                                         flex: 1,
//                                     }}
//                                 >
//                                     <Typography variant="h6" fontWeight="bold" gutterBottom>
//                                         {aboutUsContent.cards[0].prefix}
//                                     </Typography>
//                                     <Typography variant="h5" fontWeight="bold">
//                                         {aboutUsContent.cards[0].title}
//                                     </Typography>
//                                     <Typography variant="body2" sx={{ mt: 1 }}>
//                                         {aboutUsContent.cards[0].description}
//                                     </Typography>
//                                     <Avatar
//                                         src={aboutUsContent.cards[0].icon}
//                                         alt="Vision Icon"
//                                         sx={{
//                                             width: 48,
//                                             height: 48,
//                                             position: 'absolute',
//                                             top: 16,
//                                             right: 16,
//                                         }}
//                                     />
//                                 </Paper>

//                                 {/* Card 2: Mission */}
//                                 <Paper
//                                     elevation={3}
//                                     sx={{
//                                         backgroundColor: aboutUsContent.cards[1].bgColor,
//                                         p: 2,
//                                         borderRadius: 3,
//                                         position: 'relative',
//                                         flex: 1,
//                                     }}
//                                 >
//                                     <Typography variant="h6" fontWeight="bold" gutterBottom>
//                                         {aboutUsContent.cards[1].prefix}
//                                     </Typography>
//                                     <Typography variant="h5" fontWeight="bold">
//                                         {aboutUsContent.cards[1].title}
//                                     </Typography>
//                                     <Typography variant="body2" sx={{ mt: 1 }}>
//                                         {aboutUsContent.cards[1].description}
//                                     </Typography>
//                                     <Avatar
//                                         src={aboutUsContent.cards[1].icon}
//                                         alt="Mission Icon"
//                                         sx={{
//                                             width: 48,
//                                             height: 48,
//                                             position: 'absolute',
//                                             top: 16,
//                                             right: 16,
//                                         }}
//                                     />
//                                 </Paper>
//                             </Stack>

//                             {/* Card 3: Values */}
//                             <Paper
//                                 elevation={3}
//                                 sx={{
//                                     backgroundColor: aboutUsContent.cards[2].bgColor,
//                                     p: 2,
//                                     borderRadius: 3,
//                                     mt: 2,
//                                     position: 'relative',
//                                 }}
//                             >
//                                 <Typography variant="h6" fontWeight="bold" gutterBottom>
//                                     {aboutUsContent.cards[2].prefix}
//                                 </Typography>
//                                 <Typography variant="h5" fontWeight="bold">
//                                     {aboutUsContent.cards[2].title}
//                                 </Typography>
//                                 <Box sx={{ mt: 1 }}>
//                                     {aboutUsContent.cards[2].description.map((point, index) => (
//                                         <Typography variant="body2" key={index}>
//                                             • {point}
//                                         </Typography>
//                                     ))}
//                                 </Box>
//                                 <Avatar
//                                     src={aboutUsContent.cards[2].icon}
//                                     alt="Values Icon"
//                                     sx={{
//                                         width: 48,
//                                         height: 48,
//                                         position: 'absolute',
//                                         bottom: 16,
//                                         right: 16,
//                                     }}
//                                 />
//                             </Paper>
//                         </Box>
//                     </Stack>

//                     {/* Our Technologies */}
//                     <Stack
//                         direction={{ xs: 'column', md: 'row' }}
//                         spacing={4}
//                         alignItems="center"
//                         py={6}
//                     >
//                         <Box flex="1">
//                             <img
//                                 src={languages}
//                                 alt="Technologies"
//                                 style={{
//                                     width: '100%',
//                                     height: 'auto',
//                                     borderRadius: '8px',
//                                 }}
//                             />
//                         </Box>

//                         <Box
//                             flex="1"
//                             sx={{
//                                 display: 'flex',
//                                 flexDirection: 'column',
//                                 justifyContent: 'center',
//                                 alignItems: 'flex-start',
//                                 px: { xs: 0, md: 4 },
//                                 pt: { xs: 4, md: 0 },
//                             }}
//                         >
//                             <Typography
//                                 variant="h4"
//                                 sx={{
//                                     fontWeight: 'bold',
//                                     mb: 3,
//                                     fontSize: isSmallScreen ? '24px' : '36px',
//                                     textAlign: isSmallScreen ? 'center' : 'left',
//                                     width: '100%', // ensures it centers within parent
//                                 }}
//                             >
//                                 <span
//                                     style={{
//                                         textDecoration: 'underline',
//                                         textDecorationColor: '#FF8900',
//                                         textDecorationThickness: '3px',
//                                         textUnderlineOffset: '5px',
//                                     }}
//                                 >
//                                     Our
//                                 </span>{' '}
//                                 Technologies
//                             </Typography>

//                             <Typography variant="body2" gutterBottom>
//                                 The standard thing to expect from any other experienced company like ours is probably mobile apps, websites, digital marketing etc. But at Versatile IT Solutions, we do more. We let you expect more. Our work starts with consulting with you on what your brand wants to do in the voice that people want to hear it in...
//                             </Typography>
//                             <Typography variant="body2">
//                             We deliver big ideas and bigger results because we believe that we know the industry by pulse. Our USP lies in applying our near-expert knowledge to various verticals, and creating use cases that set the standard for the entire industry.                            </Typography>
//                         </Box>
//                     </Stack>
//                 </Container>
//             </Box>
//         </>
//     );
// };

// export default AboutUs;


import React from 'react';
import Header from '../../Common/Header';
import aboutus from '../../Assets/Images/aboutus-background.png';
import {Box, Typography,Container,Paper,Avatar,useTheme,Stack,} from '@mui/material';
import useResponsive from '../../Hooks/useResponsive';
import languages from '../../Assets/Images/launguages.png';

const AboutUs = () => {
    const theme = useTheme();
    const { isSmallScreen } = useResponsive();

    const aboutUsContent = {
        companyName:
            "Abilio IT Solutions - Your one stop partner for everything design, technology and marketing.",
        intro:
            "Our rich background lies in earning hard experiences in software development and digital marketing from working with 180+ clients worldwide. We’re a bold thinking company for brands that want to make a real difference, and walk an extra mile to serve a common goal. With us, our workflow will automatically enable you to create high-fidelity technological systems that you can expand to make your business goals come to life",
        highlight: "With us, you win. With us, your goal is our goal.",
        cards: [
            {
                title: "Vision",
                prefix: "Our",
                description:
                    "Empowering global progress through transformative technology, visionary design, and collaborative innovation, forging a future where every business achieves its potential.",
                bgColor: "#D6E4FF",
                icon: "https://img.icons8.com/color/48/light-on.png",
            },
            {
                title: "Mission",
                prefix: "Our",
                description:
                    "We specialize in building category-defining products through the latest technology built by the best craftsmen you can rely on. We are transparent, simple and nimble– the combination to be your perfect partner.",
                bgColor: "#96FFE1",
                icon: "https://img.icons8.com/color/48/target.png",
            },
            {
                title: "Values",
                prefix: "Our",
                description: [
                    "Honesty, to give and deliver the best outcome always.",
                    "Empathy, to see things from the other side, the user side.",
                    "Reliability, to be with companies long term, constantly delivering on promises.",
                ],
                bgColor: "#FFD79E",
                icon: "https://img.icons8.com/color/48/diamond.png",
            },
        ],
        technologies: {
            title: "Our Technologies",
            image: languages,
            content: [
                "The standard thing to expect from any other experienced company like ours is probably mobile apps, websites, digital marketing etc. But at Versatile IT Solutions, we do more. We let you expect more. Our work starts with consulting with you on what your brand wants to do in the voice that people want to hear it in...",
                "We deliver big ideas and bigger results because we believe that we know the industry by pulse. Our USP lies in applying our near-expert knowledge to various verticals, and creating use cases that set the standard for the entire industry.",
            ],
        },
    };

    return (
        <>
            <Box>
                <Header
                    backgroundColor="#26D287E5"
                    backgroundImage={aboutus}
                    title="About Us"
                    description="Our vision is to serve you with best solutions."
                />
            </Box>

            <Box sx={{ py: 6 }}>
                <Container maxWidth="lg">
                    {/* Intro and Cards */}
                    <Stack
                        direction={{ xs: 'column', md: 'row' }}
                        spacing={4}
                        alignItems="center"
                    >
                        {/* Left: Text */}
                        <Box sx={{ flex: 1 }}>
                            <Typography
                                variant="h4"
                                sx={{
                                    fontWeight: 'bold',
                                    mb: 3,
                                    fontSize: isSmallScreen ? '24px' : '36px',
                                }}
                            >
                                <span
                                    style={{
                                        textDecoration: 'underline',
                                        textDecorationColor: '#FF8900',
                                        textDecorationThickness: '3px',
                                        textUnderlineOffset: '5px',
                                    }}
                                >
                                    About
                                </span>{' '}
                                Us
                            </Typography>

                            <Typography variant="subtitle2" gutterBottom>
                                {aboutUsContent.companyName}
                            </Typography>
                            <Typography variant="body1  " gutterBottom sx={{ width: '95%' }}>
                                {aboutUsContent.intro}
                            </Typography>
                            <Typography
                                variant="body1"
                                sx={{ fontWeight: 600, mt: 2, mb: 4 }}
                                color="text.primary"
                            >
                                {aboutUsContent.highlight}
                            </Typography>
                        </Box>

                        {/* Right: Cards */}
                        <Box sx={{ flex: 1 }}>
                            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                                {aboutUsContent.cards.slice(0, 2).map((card, index) => (
                                    <Paper
                                        key={index}
                                        elevation={3}
                                        sx={{
                                            backgroundColor: card.bgColor,
                                            p: 2,
                                            borderRadius: 3,
                                            position: 'relative',
                                            flex: 1,
                                        }}
                                    >
                                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                                            {card.prefix}
                                        </Typography>
                                        <Typography variant="h5" fontWeight="bold">
                                            {card.title}
                                        </Typography>
                                        <Typography variant="body2" sx={{ mt: 1 }}>
                                            {card.description}
                                        </Typography>
                                        <Avatar
                                            src={card.icon}
                                            alt={`${card.title} Icon`}
                                            sx={{
                                                width: 48,
                                                height: 48,
                                                position: 'absolute',
                                                top: 16,
                                                right: 16,
                                            }}
                                        />
                                    </Paper>
                                ))}
                            </Stack>

                            {/* Card 3: Values */}
                            <Paper
                                elevation={3}
                                sx={{
                                    backgroundColor: aboutUsContent.cards[2].bgColor,
                                    p: 2,
                                    borderRadius: 3,
                                    mt: 2,
                                    position: 'relative',
                                }}
                            >
                                <Typography variant="h6" fontWeight="bold" gutterBottom>
                                    {aboutUsContent.cards[2].prefix}
                                </Typography>
                                <Typography variant="h5" fontWeight="bold">
                                    {aboutUsContent.cards[2].title}
                                </Typography>
                                <Box sx={{ mt: 1 }}>
                                    {aboutUsContent.cards[2].description.map((point, i) => (
                                        <Typography variant="body2" key={i}>
                                            • {point}
                                        </Typography>
                                    ))}
                                </Box>
                                <Avatar
                                    src={aboutUsContent.cards[2].icon}
                                    alt="Values Icon"
                                    sx={{
                                        width: 48,
                                        height: 48,
                                        position: 'absolute',
                                        bottom: 16,
                                        right: 16,
                                    }}
                                />
                            </Paper>
                        </Box>
                    </Stack>

                    {/* Our Technologies */}
                    <Stack
                        direction={{ xs: 'column', md: 'row' }}
                        spacing={4}
                        alignItems="center"
                        py={6}
                    >
                        {/* Image */}
                        <Box flex="1">
                            <img
                                src={aboutUsContent.technologies.image}
                                alt="Technologies"
                                style={{
                                    width: '100%',
                                    height: 'auto',
                                    borderRadius: '8px',
                                }}
                            />
                        </Box>

                        {/* Text */}
                        <Box
                            flex="1"
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                alignItems: isSmallScreen ? 'center' : 'flex-start',
                                textAlign: isSmallScreen ? 'center' : 'left',
                                px: { xs: 0, md: 4 },
                                pt: { xs: 4, md: 0 },
                            }}
                        >
                            <Typography
                                variant="h4"
                                sx={{
                                    fontWeight: 'bold',
                                    mb: 3,
                                    fontSize: isSmallScreen ? '24px' : '36px',
                                    width: '100%',
                                    textAlign: isSmallScreen ? 'center' : 'left',
                                }}
                            >
                                <span
                                    style={{
                                        textDecoration: 'underline',
                                        textDecorationColor: '#FF8900',
                                        textDecorationThickness: '3px',
                                        textUnderlineOffset: '5px',
                                    }}
                                >
                                    Our
                                </span>{' '}
                                Technologies
                            </Typography>

                            {aboutUsContent.technologies.content.map((para, index) => (
                                <Typography variant="body2" gutterBottom key={index}>
                                    {para}
                                </Typography>
                            ))}
                        </Box>
                    </Stack>
                </Container>
            </Box>
        </>
    );
};

export default AboutUs;
