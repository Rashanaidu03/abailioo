import { Box, Card, CardContent, CardMedia, Container, Grid, Typography } from '@mui/material'
import React from 'react'
import Header from '../../Common/Header'
import boardOfexecutiveHeading from "../../Assets/Images/boadofExecutive.png"
import boardMember from "../../Assets/Images/boardmenber.png"
import developer01 from "../../Assets/Images/developer01.png"
import developer02 from "../../Assets/Images/developer02.png"
import developer03 from "../../Assets/Images/developer03.png"
import developer05 from "../../Assets/Images/developer04.png"
import developer04 from "../../Assets/Images/datascientist.png"
import developer06 from "../../Assets/Images/employe6.png"
import developer07 from "../../Assets/Images/employe5.png"
import ceo from "../../Assets/Images/ceo.png"
import bdm from "../../Assets/Images/bdm.png"
import bdm1 from "../../Assets/Images/bdm1.png"
import employe1 from "../../Assets/Images/employe1.png"
import employe2 from "../../Assets/Images/employe2.png"
import employe3 from "../../Assets/Images/employe3.png"
import employe8 from "../../Assets/Images/employe08.png"
import digitalmarket01 from "../../Assets/Images/digmarket01.png"
import opmanager from "../../Assets/Images/oparationalmanager.png"
import employe4 from "../../Assets/Images/employe4.png"
import NavbarInfo from '../../Components/NavbarInfo'
import Navbar from '../../Components/Navbar'
import Footer from '../../Components/Footer'
import { Helmet } from 'react-helmet'

const BoardofExecutives = () => {
    const OurCEO = [
        {
            image: ceo,
            name: "Suresh Babu",
            designation: "CEO",
        }
    ];
    // const OurDirectors = [
    //     {
    //         image: boardMember,
    //         name: "Akhil Akula",
    //         designation: "Director",
    //         heading: "Design with Purpose",
    //     }

    // ];
    // const AssociatePartners = [
    //     {
    //         image: boardMember,
    //         name: "Anika Sharma",
    //         designation: "Lead Designer",
    //         heading: "Design with Purpose",
    //     },
    //     {
    //         image: boardMember,
    //         name: "Ravi Kumar",
    //         designation: "Full Stack Developer",
    //         heading: "Code That Connects",
    //     },
    //     {
    //         image: boardMember,
    //         name: "Maya Patel",
    //         designation: "Marketing Strategist",
    //         heading: "Ideas That Scale",
    //     },

    // ];
    const OurExpertsTeam = [
        {
            image: developer02,
            name: "Raghavendra M",
            designation: "Full Stack Developer",

        },
        {
            image: developer06,
            name: "Yugendar",
            designation: "Sr. UI/UX Designer",

        },

        {
            image: developer05,
            name: "Venkataraju K",
            designation: "MERN Developer",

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
            image: developer07,
            name: "D.S Bhanu Prakash",
            designation: "Jr. UI/UX Designer",

        },
    ];


    const digitalmarketing = [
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
            designation: "Jr. Tech Consultant",

        },
        {
            image: bdm1,
            name: "Venkatesh",
            designation: " Jr. Tech Consultant",

        },

    ];
    const OperationalTeam = [
        {
            image: opmanager,
            name: "Rahul Kumar P",
            designation: "Operational Manager"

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


    return (
        <>
            <Box sx={{ position: "sticky", top: 0, zIndex: 9999, backgroundColor: "#FFFFFF" }}>
                <NavbarInfo />
                <Navbar />
            </Box>

            <Helmet>
                <title>Board Of Executives</title>
                <meta name="description" content="Our Board of Executives comprises a group of seasoned leaders with diverse expertise, guiding the strategic direction and vision of the company." />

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
            <Box sx={{
                width: "100%"
            }}>
                <Header
                    backgroundColor="linear-gradient(90deg, rgba(43, 88, 214, 0.9) 0%, rgba(255, 162, 0, 0.9) 100%)"
                    backgroundImage={boardOfexecutiveHeading} title="Board of Executives"
                    description="The magic team behind the wheels."
                />
            </Box>
            <Container>
                <Box sx={{ marginTop: "30px" }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }}>
                            Our CEO
                            <Box sx={{
                                height: '4px', width: '40%', bgcolor: '#f59e0b', position: 'absolute', bottom: -8, left: 0,
                            }}
                            />
                        </Typography>
                    </Box>
                    <Grid container spacing={3}>
                        {OurCEO.map((director, index) => (
                            <Grid item xs={12} sm={4} key={index} sx={{ padding: "10px", borderRadius: "10px" }}>
                                <Box>
                                    <img
                                        loading="lazy"
                                        height="140"
                                        src={director.image}
                                        alt={director.name}
                                    />
                                    <Box sx={{ textAlign: "center" }}>
                                        <Typography variant="body1" component="div">
                                            {director.name}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {director.designation}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {director.heading}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>


                    {/* <Box sx={{ mb: 3, marginTop: "30px" }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }}>
                            Our Directors
                            <Box
                                sx={{
                                    height: '4px',
                                    width: '40%',
                                    bgcolor: '#f59e0b',
                                    position: 'absolute',
                                    bottom: -8,
                                    left: 0,

                                }}
                            />
                        </Typography>
                    </Box>

                 <Grid container spacing={3}>
                        {OurDirectors.map((director, index) => (
                            <Grid item xs={12} sm={4} key={index} sx={{ border: "1px solid #D9D9D9", padding: "10px", borderRadius: "10px" }}>
                                <Box>
                                    <img
                                        loading="lazy"
                                        height="140"
                                        src={director.image}
                                        alt={director.name}
                                    />
                                    <Box sx={{ textAlign: "center" }}>
                                        <Typography variant="h6" component="div">
                                            {director.name}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {director.designation}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {director.heading}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        ))}
                    </Grid> */}

                </Box>
                {/* <Box sx={{ marginTop: "30px" }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }}>
                            Associate Partners
                            <Box sx={{
                                    height: '4px',
                                    width: '40%',
                                    bgcolor: '#f59e0b',
                                    position: 'absolute',
                                    bottom: -8,
                                    left: 0,

                                }}
                            />
                        </Typography>
                    </Box>

                    <Grid container spacing={4}>
                        {AssociatePartners.map((director, index) => (
                            <Grid item xs={12} sm={4} key={index} sx={{ border: "1px solid #D9D9D9", padding: "10px", borderRadius: "10px" }}>
                                <Box>
                                    <img loading="lazy"

                                        height="140"
                                        src={director.image}
                                        alt={director.name}
                                    />
                                    <Box sx={{ textAlign: "center" }}>
                                        <Typography variant="h6" component="div">
                                            {director.name}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {director.designation}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {director.heading}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box> */}
                <Box sx={{ marginTop: "30px" }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }}>
                            Our Experts Team
                            <Box sx={{
                                height: '4px', width: '40%', bgcolor: '#f59e0b', position: 'absolute', bottom: -8, left: 0,
                            }}
                            />
                        </Typography>
                    </Box>

                    <Grid container spacing={6}>
                        {OurExpertsTeam.map((director, index) => (
                            <Grid item xs={12} sm={4} key={index} sx={{ padding: "10px", borderRadius: "10px" }}>
                                <Box sx={{ textAlign: 'center' }}>
                                    <img loading="lazy"
                                        height="140" src={director.image} alt={director.name}
                                    />
                                    <Box sx={{ textAlign: "center" }}>
                                        <Typography variant="body1" component="div">  {director.name} </Typography>
                                        <Typography variant="body2" color="text.secondary">  {director.designation}</Typography>
                                        <Typography variant="body2" color="text.secondary"> {director.heading} </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
                <Box sx={{ marginTop: "30px" }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }}>
                            Digital Marketing
                            <Box sx={{ height: '4px', width: '40%', bgcolor: '#f59e0b', position: 'absolute', bottom: -8, left: 0 }} />
                        </Typography>
                    </Box>

                    <Grid container spacing={4}>
                        {digitalmarketing.map((director, index) => (
                            <Grid item xs={12} sm={4} key={index} sx={{ padding: "10px", borderRadius: "10px" }}>
                                <Box>
                                    <img loading="lazy"
                                        height="140"
                                        src={director.image}
                                        alt={director.name}
                                    />
                                    <Box sx={{ textAlign: "center" }}>
                                        <Typography variant="h6" component="div">
                                            {director.name}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary"> {director.designation}</Typography>



                                    </Box>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
                <Box sx={{ marginY: "30px" }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }}>
                            Operational Team
                            <Box sx={{ height: '4px', width: '40%', bgcolor: '#f59e0b', position: 'absolute', bottom: -8, left: 0, }}
                            />
                        </Typography>
                    </Box>

                    <Grid container spacing={6}>
                        {OperationalTeam.map((director, index) => (
                            <Grid item xs={12} sm={4} key={index} sx={{ padding: "10px", borderRadius: "10px" }}>
                                <Box>
                                    <img loading="lazy" height="140" src={director.image} alt={director.name} />
                                    <Box sx={{ textAlign: "center" }}>
                                        <Typography variant="body1" component="div">  {director.name}  </Typography>
                                        <Typography variant="body2" color="text.secondary"> {director.designation}</Typography>
                                        <Typography variant="body2" color="text.secondary"> {director.heading} </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
                <Box sx={{ marginTop: "30px" }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }}>
                            Business Promoters
                            <Box
                                sx={{
                                    height: '4px',
                                    width: '40%',
                                    bgcolor: '#f59e0b',
                                    position: 'absolute',
                                    bottom: -8,
                                    left: 0,

                                }}
                            />
                        </Typography>
                    </Box>

                    <Grid container spacing={4} mb={2}>
                        {BusinessPromoters.map((director, index) => (
                            <Grid item xs={12} sm={4} key={index} sx={{ padding: "10px", borderRadius: "10px" }}>
                                <Box>
                                    <img loading="lazy" height="140" src={director.image} alt={director.name}
                                    />
                                    <Box sx={{ textAlign: "center" }}>
                                        <Typography variant="h6" component="div">
                                            {director.name}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {director.designation}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {director.heading}
                                        </Typography>
                                    </Box>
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