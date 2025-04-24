// import React from "react";
// import { Box, Typography } from "@mui/material";

// import html from '../assets/html.png'
// import css from '../assets/css.png'
// import js from '../assets/js.png'
// import react from '../assets/react.png'
// import bootstrap from '../assets/bootstrap.png'
// import node from '../assets/node.png'
// import express from '../assets/express.png'
// import mongodb from '../assets/mongodb.png'
// import mysql from '../assets/mysql.png'

// const images1 = [
//     html, css, js, react, bootstrap, node, express, mongodb, mysql
// ];

// const Technologies = () => {
//     const scrollAnimation = (direction) => ({
//         display: "flex",
//         gap: "100px", // Increased gap between images
//         animation: `${direction === "right" ? "scrollRight" : "scrollLeft"} 35s linear infinite`
//     });

//     return (
//         <Box py={4}>
//             <Typography variant="h4" fontWeight={600} textAlign={'center'} my={2} color="primary.main">Technologies We Use</Typography>
//             <Box sx={{ overflow: "hidden", width: "100%", position: "relative", bgcolor: "#f8f8f8", py: 2 }}>
//             {/* First Row - Right to Left */}
//             <Box sx={{ display: "flex", overflow: "hidden", whiteSpace: "nowrap", mb: 2, py:3 }}>
//                 <Box sx={scrollAnimation("right")}>
//                     {[...images1, ...images1].map((src, index) => (
//                         <Box
//                             key={index}
//                             component="img"
//                             src={src}
//                             alt={`img-${index}`}
//                             sx={{ width: 80, height: "auto", objectFit: "contain" }}
//                         />
//                     ))}
//                 </Box>
//             </Box>

//             {/* Keyframes for animations */}
//             <style>
//                 {`
//           @keyframes scrollRight {
//             from { transform: translateX(0); }
//             to { transform: translateX(-50%); }
//           }

//           @keyframes scrollLeft {
//             from { transform: translateX(-50%); }
//             to { transform: translateX(0); }
//           }
//         `}
//             </style>
//         </Box>
//         </Box>
//     );
// };

// export default Technologies;


import React from "react";
import { Box, Typography, Grid, Container } from "@mui/material";

import html from '../assets/html.png';
import css from '../assets/css.png';
import js from '../assets/js.png';
import react from '../assets/react.png';
import bootstrap from '../assets/bootstrap.png';
import node from '../assets/node.png';
import express from '../assets/express.png';
import mongodb from '../assets/mongodb.png';
import mysql from '../assets/mysql.png';
import typescript from '../assets/typescript.png'

const images1 = [
    html, css, js, typescript, react, bootstrap, node, express, mongodb, mysql
];

const Technologies = () => {
    return (
        <Box py={8} bgcolor="white">
            <Container maxWidth="lg">
                <Grid container spacing={4} alignItems="center">
                    <Grid item size={{xs:12, md:6,}} textAlign={'left'}>
                        <Typography variant="h4" color="primary.main" fontWeight={600} mb={2}>
                            Technologies We Use
                        </Typography>
                        <Typography variant="body1" paragraph>
                            At Abilio IT Solutions, we leverage a wide range of both fundamental and advanced technologies to deliver top-notch web development solutions. Our toolkit includes technologies for front-end and back-end development, databases, cloud hosting, and content management. We utilize HTML, CSS, and JavaScript to create dynamic interfaces, while Node.js, Express js, MongoDB and MySQL power our back-end development. We provide comprehensive solutions tailored to meet the unique needs of each business.                        </Typography>
                    </Grid>
                    <Grid item size={{xs:12, md:6}}>
                        <Grid container spacing={3} columnSpacing={6} justifyContent="space-evenly">
                            {images1.map((src, index) => (
                                <Grid item key={index}>
                                    <Box
                                        component="img"
                                        src={src}
                                        loading="lazy"
                                        alt={`Technology logo ${index}`}
                                        sx={{ width: 60, height: 60, objectFit: "contain" }}
                                    />
                                </Grid>
                            ))}
                        </Grid>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default Technologies;