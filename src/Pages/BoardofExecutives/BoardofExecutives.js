import { Box, Card, CardContent, CardMedia, Container, Grid, Typography } from '@mui/material'
import React from 'react'
import Header from '../../Common/Header'
import boardOfexecutiveHeading from "../../Assets/Images/boadofExecutive.png"
import srdesigner from '../../Assets/Images/employedesigner.webp'
import srdesigner1 from '../../Assets/Images/employedesigner01.webp'
import boardMember from "../../Assets/Images/boardmenber.png"
import developer01 from "../../Assets/Images/developer01.png"
import developer02 from "../../Assets/Images/developer02.png"
import developer03 from "../../Assets/Images/developer03.png"
import developer05 from "../../Assets/Images/developer04.png"
import developer04 from "../../Assets/Images/datascientist.png"
import developer06 from "../../Assets/Images/employe6.png"
import developer07 from "../../Assets/Images/employe5.png"
import developer08 from "../../Assets/Images/developer08.webp"
import ceo from "../../Assets/Images/ceo.png"
import bdm from "../../Assets/Images/bdm.png"
import bdm1 from "../../Assets/Images/bdm1.png"
import employe1 from "../../Assets/Images/employe1.png"
import employe2 from "../../Assets/Images/employe2.png"
import employe3 from "../../Assets/Images/employe3.webp"
import employe8 from "../../Assets/Images/employe08.png"
import digitalmarket01 from "../../Assets/Images/digmarket01.png"
import opmanager from "../../Assets/Images/oparationalmanager.png"
import employe4 from "../../Assets/Images/employe4.png"
// import employe001 from "../../Assets/Images/employeetrainee.webp"
import employe001 from "../../Assets/Images/scrumMaster01.webp"
import developer09 from "../../Assets/Images/developer09.webp"
import developer10 from "../../Assets/Images/developerr10.webp"
import developer11 from "../../Assets/Images/developer11.webp"
import developer12 from "../../Assets/Images/developer12.webp"
import developer13 from "../../Assets/Images/developer13.png"

import bda from '../../Assets/Images/bda.webp'
import flutterdeveloper from '../../Assets/Images/flutterdeveloper.webp'
import flutterdeveloper01 from '../../Assets/Images/flutterdeveloper01.webp'
import jritrecruiter from '../../Assets/Images/jritrecruiter.webp'
import digitalmarketingemploye from '../../Assets/Images/digitalmarketingemploye.webp'
import tester from '../../Assets/Images/tester.webp'
import phpdeveloper from '../../Assets/Images/phpdeveloper.webp'
import tester1 from '../../Assets/Images/tester1.webp'
import bda1 from '../../Assets/Images/bda1.jpg'

import NavbarInfo from '../../Components/NavbarInfo'
import Navbar from '../../Components/Navbar'
import Footer from '../../Components/Footer'
import { Helmet } from 'react-helmet'
import useResponsive from '../../Hooks/useResponsive'

const BoardofExecutives = () => {
    const OurCEO = [
        {
            image: ceo,
            name: "Suresh Babu",
            designation: "CEO",
        }
    ];

    const manager = [
        {
            image: employe001,
            name: "Harsha Vardhan",
            designation: "Project Manager",
        }
    ];

    const OurExpertsTeam = [
        {
            image: developer02,
            name: "Raghavendra M",
            designation: "Full Stack Developer",
        },

        {
            image: phpdeveloper,
            name: "Shankar P",
            designation: "Sr. PHP Developer",
        },
        {
            image: developer08,
            name: "Suresh Kumar",
            designation: "Sr. PHP Developer",
        },
        {
            image: flutterdeveloper01,
            name: "Anil kumar",
            designation: "Sr. Flutter Developer",
        },
        {
            image: flutterdeveloper,
            name: "Susil Kumar",
            designation: "Flutter Developer",
        },
        {
            image: developer11,
            name: "K Lohit Satya Sai",
            designation: "Sr. Flutter Developer",
        },
        {
            image: developer05,
            name: "Venkatraju k",
            designation: "Frontend Developer",
        },
        {
            image: developer01,
            name: "Vishal J",
            designation: "Frontend Developer",
        },
        {
            image: developer03,
            name: "Reshander",
            designation: "Jr. Frontend Developer",
        },
        {
            image: developer04,
            name: "Manjunath ",
            designation: "Jr. Data Scientist",
        },
        {
            image: developer09,
            name: "Rasha Naidu",
            designation: "Frontend Developer",
        },
        {
            image: developer10,
            name: "Tirupathi Rao",
            designation: "Frontend Developer",
        },


    ];
    const softwareTest = [
        // {
        //     image: tester,
        //     name: "SivaPrasad",
        //     designation: "Sr. Tester",
        // },
        {
            image: developer13,
            name: "Santosh G",
            designation: "Jr. Tester",
        },
        {
            image: tester1,
            name: "Khajabee",
            designation: "Jr. Tester",
        },

        // {
        //     image: bdm,
        //     name: "Shantosh",
        //     designation: "Jr. Tester",
        // },

    ]

    const DesignTeam = [
        {
            image: srdesigner,
            name: "Mahesh",
            designation: "Sr. UI/UX Designer",
        },
        {
            image: developer12,
            name: "Sekhar",
            designation: "Sr. UI/UX Designer",
        },
        {
            image: developer06,
            name: "Yugendar",
            designation: "UI/UX Designer",
        },

        {
            image: developer07,
            name: "D.S Bhanu Prakash",
            designation: "Jr. UI/UX Designer",
        },
        // {
        //     image: graphicdesigner,
        //     name: "AliPriya Das ",
        //     designation: "Graphic Designing",
        // },
    ]

    const digitalmarketing = [
        {
            image: srdesigner1,
            name: "Hema Parvathi",
            designation: "Sr. Digital Marketing",
        },
        {
            image: digitalmarket01,
            name: " Rama krishna",
            designation: "Sr. Digital Marketing",
        },
        {
            image: employe3,
            name: "Siva kumar",
            designation: "Jr. Digital Marketing",
        },
        {
            image: employe4,
            name: "Hima Bindu",
            designation: "Jr.Digital Marketing",
        },
        {
            image: digitalmarketingemploye,
            name: "Suraj C",
            designation: "Jr.Digital Marketing",
        },
    ];

    const BusinessPromoters = [
        {
            image: bdm,
            name: "Shiva Krishna",
            designation: "Tech Consultant",
        },
        {
            image: employe2,
            name: "Shalini",
            designation: "Sr. Tech Consultant",

        },
        {
            image: bdm1,
            name: "Venkatesh",
            designation: " Jr. Tech Consultant",

        },
        // {
        //     image: bdm1,
        //     name: "Venkatesh",
        //     designation: " Jr. Tech Consultant",

        // },

    ];
    const OperationalTeam = [

        {
            image: opmanager,
            name: "Rahul Kumar P",
            designation: "Operational Manager"

        },
        {
            image: bda,
            name: "Sai Charan",
            designation: "Business Development Manager"
        },
        {
            image: bda1,
            name: "Swamy",
            designation: "Business Development Analyst",
        },
        {
            image: employe1,
            name: "Anusha",
            designation: "Project Co-ordinator"

        },
        {
            image: employe8,
            name: "Moulika",
            designation: "Financial Operations",
        },



    ];
    const HumanresourcesTeam = [

        // {
        //     image: itrecruiter,
        //     name: "Mamta.M",
        //     designation: "Sr. IT Recruiter"
        // },
        {
            image: jritrecruiter,
            name: "Vaishnavi mishra",
            designation: "Jr. IT Recruiter"
        },
    ];


    const { isSmallScreen } = useResponsive()
    return (
        <>
            <Box sx={{ position: "sticky", top: 0, zIndex: 9999, backgroundColor: "#FFFFFF" }}>
                <NavbarInfo />
                <Navbar />
            </Box>

            <Helmet>
                <title>Abilio's Executive Leadership Team | Abilio</title>
                <meta name="description" content="Meet Abilio's executive leadership team driving innovation, excellence, and growth through expert web app development and digital marketing in Hyderabad." />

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
                <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MCHFP96W"
                    height="0" width="0" title="gtm"
                    style={{ display: 'none', visibility: 'hidden' }}
                ></iframe>
            </noscript>
            <Box sx={{ width: "100%" }}>
                <Header
                    backgroundColor="linear-gradient(90deg, rgba(43, 88, 214, 0.9) 0%, rgba(255, 162, 0, 0.9) 100%)"
                    backgroundImage={boardOfexecutiveHeading} title="Board of Executives" description="The magic team behind the wheels."
                />
            </Box>
            <Container>
                <Box sx={{ marginTop: "30px" }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }} component="h1"> Abilio's Executive Leadership Team
                            <Box sx={{ height: '4px', width: '20%', bgcolor: '#f59e0b', position: 'absolute', bottom: -8, left: 0, }} />
                        </Typography>
                    </Box>
                    <Grid container spacing={isSmallScreen ? 3 : 4} justifyContent="start">
                        {OurCEO.map((director, index) => (
                            <Grid
                                item
                                key={index}
                                sx={{
                                    width: isSmallScreen ? 130 : 160,
                                    padding: "10px",

                                    boxSizing: "border-box",
                                    textAlign: "center",
                                }}
                            >
                                <Box>
                                    <img
                                        loading="lazy"
                                        src={director.image}
                                        alt={director.name}
                                        height={180}
                                        style={{
                                            width: '100%',
                                            objectFit: "cover",

                                        }}
                                    />
                                    <Typography variant="body1" component="div" sx={{ marginTop: 1 }}>
                                        {director.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {director.designation}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {director.heading}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                <Box sx={{ marginTop: "30px" }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }} component="h1"> Project Manager
                            <Box sx={{ height: '4px', width: '20%', bgcolor: '#f59e0b', position: 'absolute', bottom: -8, left: 0, }} />
                        </Typography>
                    </Box>
                    <Grid container spacing={isSmallScreen ? 3 : 4} justifyContent="start">
                        {manager.map((director, index) => (
                            <Grid
                                item
                                key={index}
                                sx={{
                                    width: isSmallScreen ? 130 : 160,
                                    padding: "10px",

                                    boxSizing: "border-box",
                                    textAlign: "center",
                                }}
                            >
                                <Box>
                                    <img
                                        loading="lazy"
                                        src={director.image}
                                        alt={director.name}
                                        height={180}
                                        style={{
                                            width: '100%',
                                            objectFit: "cover",

                                        }}
                                    />
                                    <Typography variant="body1" component="div" sx={{ marginTop: 1 }}>
                                        {director.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {director.designation}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {director.heading}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>

                <Box sx={{ marginTop: "30px" }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }}>
                            Our Experts Team
                            <Box sx={{ height: '4px', width: '40%', bgcolor: '#f59e0b', position: 'absolute', bottom: -8, left: 0, }} />
                        </Typography>
                    </Box>

                    <Grid container spacing={isSmallScreen ? 3 : 4} justifyContent="start">
                        {OurExpertsTeam.map((director, index) => (
                            <Grid
                                item
                                key={index}
                                sx={{
                                    width: isSmallScreen ? 130 : 160,
                                    padding: "10px",

                                    boxSizing: "border-box",
                                    textAlign: "center",
                                }}
                            >
                                <Box>
                                    <img
                                        loading="lazy"
                                        src={director.image}
                                        alt={director.name}
                                        height={180}
                                        style={{
                                            width: '100%',
                                            objectFit: "cover",
                                        }}
                                    />
                                    <Typography variant="body1" component="div" sx={{ marginTop: 1 }}>
                                        {director.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {director.designation}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {director.heading}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
                <Box sx={{ marginTop: "30px" }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }}>
                            Designing Team
                            <Box sx={{ height: '4px', width: '40%', bgcolor: '#f59e0b', position: 'absolute', bottom: -8, left: 0, }} />
                        </Typography>
                    </Box>

                    <Grid container spacing={isSmallScreen ? 3 : 4} justifyContent="start">
                        {DesignTeam.map((director, index) => (
                            <Grid
                                item
                                key={index}
                                sx={{
                                    width: isSmallScreen ? 130 : 160,
                                    padding: "10px",

                                    boxSizing: "border-box",
                                    textAlign: "center",
                                }}
                            >
                                <Box>
                                    <img
                                        loading="lazy"
                                        src={director.image}
                                        alt={director.name}
                                        height={180}
                                        style={{ width: '100%', objectFit: "cover", }}
                                    />
                                    <Typography variant="body1" component="div" sx={{ marginTop: 1 }}>
                                        {director.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {director.designation}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {director.heading}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
                <Box sx={{ marginTop: "30px" }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }}>
                            Software Testing Team
                            <Box sx={{ height: '4px', width: '40%', bgcolor: '#f59e0b', position: 'absolute', bottom: -8, left: 0, }} />
                        </Typography>
                    </Box>

                    <Grid container spacing={isSmallScreen ? 3 : 4} justifyContent="start">
                        {softwareTest.map((director, index) => (
                            <Grid
                                item
                                key={index}
                                sx={{
                                    width: isSmallScreen ? 130 : 160,
                                    padding: "10px",

                                    boxSizing: "border-box",
                                    textAlign: "center",
                                }}
                            >
                                <Box>
                                    <img
                                        loading="lazy"
                                        src={director.image}
                                        alt={director.name}
                                        height={180}
                                        style={{
                                            width: '100%',
                                            objectFit: "cover", // maintain aspect ratio and crop if needed

                                        }}
                                    />
                                    <Typography variant="body1" component="div" sx={{ marginTop: 1 }}>
                                        {director.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {director.designation}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {director.heading}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
                <Box sx={{ marginTop: "30px" }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }}>
                            Digital Marketing Team
                            <Box sx={{ height: '4px', width: '40%', bgcolor: '#f59e0b', position: 'absolute', bottom: -8, left: 0 }} />
                        </Typography>
                    </Box>

                    <Grid container spacing={isSmallScreen ? 3 : 4} justifyContent="start">
                        {digitalmarketing.map((director, index) => (
                            <Grid
                                item
                                key={index}
                                sx={{
                                    width: isSmallScreen ? 130 : 160,
                                    padding: "10px",

                                    boxSizing: "border-box",
                                    textAlign: "center",
                                }}
                            >
                                <Box>
                                    <img
                                        loading="lazy"
                                        src={director.image}
                                        alt={director.name}
                                        height={180}
                                        style={{
                                            width: '100%',
                                            objectFit: "cover", // maintain aspect ratio and crop if needed

                                        }}
                                    />
                                    <Typography variant="body1" component="div" sx={{ marginTop: 1 }}>
                                        {director.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {director.designation}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {director.heading}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
                <Box sx={{ marginY: "30px" }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }}>
                            Operation's Team
                            <Box sx={{ height: '4px', width: '40%', bgcolor: '#f59e0b', position: 'absolute', bottom: -8, left: 0, }}
                            />
                        </Typography>
                    </Box>

                    {/* <Grid container spacing={isSmallScreen ? 3 : 4}>
                        {OperationalTeam.map((director, index) => (
                            <Grid item xs={12} sm={4}  key={index} sx={{ padding: "10px", width: "30%" }}>
                                <Box sx={{ width: "100%" }}>
                                    <img loading="lazy" height="140" src={director.image} alt={director.name} />
                                    <Box sx={{ textAlign: "center" }}>
                                        <Typography variant="body1" component="div">  {director.name}  </Typography>
                                        <Typography variant="body2" color="text.secondary"> {director.designation}</Typography>
                                        <Typography variant="body2" color="text.secondary"> {director.heading} </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        ))}
                    </Grid> */}

                    <Grid container spacing={isSmallScreen ? 3 : 4} justifyContent="start">
                        {OperationalTeam.map((director, index) => (
                            <Grid
                                item
                                key={index}
                                sx={{
                                    width: isSmallScreen ? 165 : 160,
                                    padding: "10px",

                                    boxSizing: "border-box",
                                    textAlign: "center",
                                }}
                            >
                                <Box>
                                    <img
                                        loading="lazy"
                                        src={director.image}
                                        alt={director.name}
                                        height={180}
                                        style={{
                                            width: isSmallScreen ? '100%' : '100%',
                                            objectFit: "cover", // maintain aspect ratio and crop if needed

                                        }}
                                    />
                                    <Typography variant="body1" component="div" sx={{ marginTop: 1 }}>
                                        {director.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {director.designation}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {director.heading}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>

                </Box>
                <Box sx={{ marginTop: "30px" }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }}>
                            Business Team
                            <Box sx={{ height: '4px', width: '40%', bgcolor: '#f59e0b', position: 'absolute', bottom: -8, left: 0, }} />
                        </Typography>
                    </Box>
                    <Grid container spacing={isSmallScreen ? 3 : 4} justifyContent="start">
                        {BusinessPromoters.map((director, index) => (
                            <Grid
                                item
                                key={index}
                                sx={{
                                    width: isSmallScreen ? 130 : 160,
                                    padding: "10px",

                                    boxSizing: "border-box",
                                    textAlign: "center",
                                }}
                            >
                                <Box>
                                    <img
                                        loading="lazy"
                                        src={director.image}
                                        alt={director.name}
                                        height={180}
                                        style={{
                                            width: '100%',
                                            objectFit: "cover", // maintain aspect ratio and crop if needed

                                        }}
                                    />
                                    <Typography variant="body1" component="div" sx={{ marginTop: 1 }}>
                                        {director.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {director.designation}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {director.heading}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
                <Box sx={{ marginTop: "30px" }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }}>
                            Human Resources Team
                            <Box sx={{ height: '4px', width: '40%', bgcolor: '#f59e0b', position: 'absolute', bottom: -8, left: 0, }} />
                        </Typography>
                    </Box>

                    <Grid container spacing={isSmallScreen ? 3 : 4} justifyContent="start">
                        {HumanresourcesTeam.map((director, index) => (
                            <Grid item key={index}
                                sx={{ width: isSmallScreen ? 130 : 160, padding: "10px", boxSizing: "border-box", textAlign: "center", }} >
                                <Box>
                                    <img loading="lazy" src={director.image}
                                        alt={director.name} height={180}
                                        style={{ width: '100%', objectFit: "cover", }}
                                    />
                                    <Typography variant="body1" component="div" sx={{ marginTop: 1 }}>
                                        {director.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {director.designation}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {director.heading}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            </Container>
            <Footer />
        </>
    )
}

export default BoardofExecutives