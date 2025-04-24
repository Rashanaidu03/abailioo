// import { Box, Container, Typography, Button } from "@mui/material";
// import React from "react";
// import sampleImage from "../assets/whychooseus.png";
// import vedic from '../assets/vedic.png'
// import tchub from '../assets/tchub.png'
// import maangalyaam from '../assets/maangalyaam.png'
// import { ArrowForward, ArrowRight } from "@mui/icons-material";

// const portfolioData = [
//     {
//         image: tchub,
//         name: "THE CONNECTING HUB",
//         description: "The Connecting Hub is a platform that provides office spaces, co-working tables, and rental places for businesses, freelancers, and startups. It offers flexible workspace solutions with modern amenities to suit diverse professional needs.",
//         link: "#"
//     },
//     {
//         image: vedic,
//         name: "VEDIC ARCHITECTURE",
//         description: "Vedic Architecture focuses on designing spaces based on ancient architectural principles. It blends traditional Vastu Shastra with modern design elements to create harmonious and aesthetically pleasing structures for homes, offices, and commercial buildings.",
//         link: "#"
//     },
//     {
//         image: maangalyaam,
//         name: "Maangalyaam",
//         description: "Maangalyaam is a dedicated matrimony website designed to connect individuals seeking life partners. It offers advanced matchmaking features, personalized profiles, and a seamless user experience to help people find their perfect match.",
//         link: "#"
//     },
//     // {
//     //     image: sampleImage,
//     //     name: "Project Four",
//     //     description: "This is a description for project four. A great example of our portfolio.",
//     //     link: "#"
//     // },
//     // {
//     //     image: sampleImage,
//     //     name: "Project Five",
//     //     description: "This is a description for project five. Another wonderful project completed.",
//     //     link: "#"
//     // }
// ];

// const Portfolio = () => {
//     return (
//         <Box pt={3}>
//             <Typography variant="h4" fontWeight={600} color="primary.main" textAlign={'center'}>Our Portfolio</Typography>
//             <Container>
//                 {portfolioData.map((item, index) => (
//                     <Box
//                         key={index}
//                         sx={{
//                             display: "flex",
//                             flexDirection: { xs: "column", md: index % 2 === 0 ? "row" : "row-reverse" },
//                             alignItems: "center",
//                             gap: 3,
//                             marginBottom: 5,
//                             position: "relative",
//                             my: 8
//                         }}
//                     >
//                         {/* Image Box */}
//                         <Box
//                             sx={{
//                                 width: { xs: "100%", md: "60%" },
//                                 height: "60vh",
//                                 backgroundImage: `url(${item.image})`,
//                                 backgroundSize: "cover",
//                                 backgroundPosition: "center",
//                                 borderRadius: 2,
//                                 position: "relative",
//                                 border: '2px solid lightgrey'
//                             }}
//                         ></Box>

//                         {/* Content Box (Overlapping Image) */}
//                         <Box
//                             sx={{
//                                 width: { xs: "90%", md: "45%" },
//                                 padding: 3,
//                                 textAlign: { xs: "center", md: "left" },
//                                 backgroundColor: "#ffffff",
//                                 boxShadow: 3,
//                                 color: 'black',
//                                 borderRadius: 2,
//                                 position: "absolute",
//                                 border: '2px solid lightgrey',
//                                 height: '300px',
//                                 top: "50%",
//                                 left: index % 2 === 0 ? { xs: "50%", md: "50%" } : { xs: "50%", md: "5%" },
//                                 transform: { xs: "translate(-50%, -50%)", md: "translateY(-50%)" },
//                                 zIndex: 2,
//                             }}
//                         >
//                             <Typography variant="h5" sx={{ fontWeight: "bold", marginBottom: 2 }}>
//                                 {item.name}
//                             </Typography>
//                             <Typography variant="body1" sx={{ marginBottom: 2, textAlign:'justify' }}>
//                                 {item.description}
//                             </Typography>
//                             <Box
//                                 component="a"
//                                 href={item.link}
//                                 sx={{
//                                     display: "flex",
//                                     alignItems: "center",
//                                     justifyContent: "center",
//                                     boxShadow: "none",
//                                     mt: 3,
//                                     width: "40px",
//                                     height: "40px",
//                                     borderRadius: "50%",
//                                     backgroundColor: "primary.main",
//                                     color: "white",
//                                     textDecoration: "none",
//                                     cursor: "pointer",
//                                     "&:hover": {
//                                         backgroundColor: "primary.dark",
//                                     }
//                                 }}
//                             >
//                                 <ArrowForward />
//                             </Box>

//                         </Box>
//                     </Box>
//                 ))}
//             </Container>
//         </Box>
//     );
// };

// export default Portfolio;


import { Box, Container, Typography, Button } from "@mui/material";
import React, { useState } from "react";
import sampleImage from "../assets/whychooseus.png";
import vedic from '../assets/vedic.png';
import tchub from '../assets/tchub.png';
import maangalyaam from '../assets/maangalyaam.png';
import avakai from '../assets/avakai.jpg'
import LMS from '../assets/lms.png'
import { ArrowForward } from "@mui/icons-material";

const portfolioData = [
    {
        image: tchub,
        name: "THE CONNECTING HUB",
        description: "The Connecting Hub is a platform that provides office spaces, co-working tables, and rental places for businesses, freelancers, and startups. It offers flexible workspace solutions with modern amenities to suit diverse professional needs.",
        link: "#"
    },
    {
        image: vedic,
        name: "VEDIC ARCHITECTURE",
        description: "Vedic Architecture focuses on designing spaces based on ancient architectural principles. It blends traditional Vastu Shastra with modern design elements to create harmonious and aesthetically pleasing structures for homes, offices, and commercial buildings.",
        link: "#"
    },
    {
        image: maangalyaam,
        name: "Maangalyaam",
        description: "Maangalyaam is a dedicated matrimony website designed to connect individuals seeking life partners. It offers advanced matchmaking features, personalized profiles, and a seamless user experience to help people find their perfect match.",
        link: "#"
    },
    {
        image: avakai,
        name: "Avakaayaa Mart",
        description: "Avakaayaa Mart is an eCommerce platform specializing in selling authentic homemade pickles, offering a wide variety of flavors and ensuring doorstep delivery for a delightful culinary experience.",
        link: "#"
    },
    {
        image: LMS,
        name: "LMS",
        description: "LMS is a powerful e-learning platform that simplifies online education by providing course management, student tracking, and assessments, ensuring a seamless learning experience for users.",
        link: "#"
    },
    // {
    //     image: sampleImage,
    //     name: "Project Six",
    //     description: "This is a description for project six. A stunning representation of our work.",
    //     link: "#"
    // }
];

const Portfolio = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const itemsPerPage = 3;
    const totalItems = portfolioData.length;

    const nextItems = () => {
        if (currentIndex + itemsPerPage < totalItems) {
            setCurrentIndex(currentIndex + itemsPerPage);
        }
    };

    const prevItems = () => {
        if (currentIndex - itemsPerPage >= 0) {
            setCurrentIndex(currentIndex - itemsPerPage);
        }
    };

    return (
        <Box pt={3} position="relative" minHeight="100vh">
            <Typography variant="h4" fontWeight={600} color="primary.main" textAlign={'center'}>Our Portfolio</Typography>
            <Container>
                {portfolioData.slice(currentIndex, currentIndex + itemsPerPage).map((item, index) => (
                    <Box
                        key={index}
                        sx={{
                            display: "flex",
                            flexDirection: { xs: "column", md: index % 2 === 0 ? "row" : "row-reverse" },
                            alignItems: "center",
                            gap: 3,
                            marginBottom: 5,
                            position: "relative",
                            my: 8
                        }}
                    >
                        <Box
                            sx={{
                                width: { xs: "100%", md: "60%" },
                                height: "60vh",
                                backgroundImage: `url(${item.image})`,
                                loading: "lazy",
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                borderRadius: 2,
                                position: "relative",
                                border: '2px solid lightgrey'
                            }}
                        ></Box>
                        <Box
                            sx={{
                                width: { xs: "90%", md: "45%" },
                                padding: 3,
                                textAlign: { xs: "center", md: "left" },
                                backgroundColor: "#ffffff",
                                boxShadow: 3,
                                color: 'black',
                                borderRadius: 2,
                                position: "absolute",
                                border: '2px solid lightgrey',
                                height: '300px',
                                top: "50%",
                                left: index % 2 === 0 ? { xs: "50%", md: "50%" } : { xs: "50%", md: "5%" },
                                transform: { xs: "translate(-50%, -50%)", md: "translateY(-50%)" },
                                zIndex: 2,
                            }}
                        >
                            <Typography variant="h5" sx={{ fontWeight: "bold", marginBottom: 2 }}>
                                {item.name}
                            </Typography>
                            <Typography variant="body1" sx={{ marginBottom: 2, textAlign: 'justify' }}>
                                {item.description}
                            </Typography>
                            <Box
                                component="a"
                                href={item.link}
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    boxShadow: "none",
                                    mt: 3,
                                    width: "40px",
                                    height: "40px",
                                    borderRadius: "50%",
                                    backgroundColor: "primary.main",
                                    color: "white",
                                    textDecoration: "none",
                                    cursor: "pointer",
                                    "&:hover": {
                                        backgroundColor: "primary.dark",
                                    }
                                }}
                            >
                                <ArrowForward />
                            </Box>
                        </Box>
                    </Box>
                ))}
            </Container>
            <Box sx={{
                display: "flex",
                justifyContent: "center",
                gap: 2,
                // position: "sticky",
                // bottom: 0,
                // backgroundColor: "white",
                py: 2,
                zIndex: 3000
            }}>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={prevItems}
                    disabled={currentIndex === 0}
                    sx={{
                        "&.Mui-disabled": {
                            backgroundColor: "primary.main",
                            color: "white",
                            opacity: 0.9, // Adjust opacity if needed
                        }
                    }}
                >
                    Prev
                </Button>
                <Button variant="contained" onClick={nextItems} disabled={currentIndex + itemsPerPage >= totalItems}
                    sx={{
                        "&.Mui-disabled": {
                            backgroundColor: "primary.main",
                            color: "white",
                            opacity: 0.9, // Adjust opacity if needed
                        }
                    }}
                >Next</Button>
            </Box>
        </Box>
    );
};

export default Portfolio;
