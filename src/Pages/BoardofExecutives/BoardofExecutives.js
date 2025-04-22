import { Box, Card, CardContent, CardMedia, Container, Grid, Typography } from '@mui/material'
import React from 'react'
import Header from '../../Common/Header'
import boardOfexecutiveHeading from "../../Assets/Images/boadofExecutive.png"
import boardMember from "../../Assets/Images/boardmenber.png"
import dev from "../../Assets/Images/dev.png"
import dev1 from "../../Assets/Images/dev1.png"
import dev2 from "../../Assets/Images/dev2.png"
import dev3 from "../../Assets/Images/dev3.png"
import dev4 from "../../Assets/Images/dev4.png"
import dev5 from "../../Assets/Images/dev5.png"
import dev6 from "../../Assets/Images/dev6.png"

const BoardofExecutives = () => {
    const OurCEO = [
        {
            image: boardMember,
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
            image: dev,
            name: "Raghavendra Madhani",
            designation: "Full Stack Developer",
            heading: "Leading with Vision",
        },
        {
            image: dev3,
            name: "Venkataraju Kanakam",
            designation: "MERN Developer",
            heading: "Bridging Frontend & Backend",
        },
        {
            image: dev2,
            name: "Vishal Janganapalli",
            designation: "Frontend Developer",
            heading: "Crafting Clean Interfaces",
        },
        {
            image: dev5,
            name: "Reshander Padakala",
            designation: "Jr. Frontend Developer",
            heading: "Building Seamless Experiences",
        },
    ];


    // const coreTeam = [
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
    const BusinessPromoters = [
        {
            image: dev6,
            name: "Shiva Krishna",
            designation: "Tech Consultant",
            heading: "Design with Purpose",
        },
        {
            image: dev4,
            name: "Shalini",
            designation: "BDA",
            heading: "Code That Connects",
        },
        {
            image: dev1,
            name: "Venkatesh",
            designation: "BDA",
            heading: "Ideas That Scale",
        },

    ];
    // const AdvisorsCouncil = [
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

    return (
        <>
            <Box sx={{
                width: "100%"
            }}>
                <Header
                    backgroundColor="linear-gradient(90deg, rgba(43, 88, 214, 0.9) 0%, rgba(255, 162, 0, 0.9) 100%)"
                    backgroundImage={boardOfexecutiveHeading}
                    title="Board of Executives"
                    description="The magic team behind the wheels."
                />
            </Box>
            <Container>
                <Box sx={{ marginTop: "30px" }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }}>
                            Our CEO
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
                        {OurCEO.map((director, index) => (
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

                    <Grid container spacing={6}>
                        {OurExpertsTeam.map((director, index) => (
                            <Grid item xs={12} sm={4} key={index} sx={{ border: "1px solid #D9D9D9", padding: "10px", borderRadius: "10px" }}>
                                <Box sx={{ textAlign: 'center' }}>
                                    <img loading="lazy" 
                                        height="140"  src={director.image}  alt={director.name}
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
                {/* <Box sx={{ marginTop: "30px" }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }}>
                            Core Team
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

                    <Grid container spacing={4}>
                        {coreTeam.map((director, index) => (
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
                <Box sx={{ marginY: "30px" }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }}>
                            Business Team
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

                    <Grid container spacing={6}>
                        {BusinessPromoters.map((director, index) => (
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
                </Box>
                {/* <Box sx={{ marginTop: "30px" }}>
                    <Box sx={{ mb: 3 }}>
                        <Typography variant="h4" fontWeight="bold" sx={{ position: 'relative', display: 'inline-block' }}>
                            Advisors Council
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

                    <Grid container spacing={4}>
                        {AdvisorsCouncil.map((director, index) => (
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
            </Container>
        </>
    )
}

export default BoardofExecutives