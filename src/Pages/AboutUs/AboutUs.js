import React, { useEffect, useRef, useState } from 'react';
import Header from '../../Common/Header';
import aboutus from '../../Assets/Images/aboutus-background.png';
import { Box, Typography, Container, Paper, Avatar, useTheme, Stack, } from '@mui/material';
import useResponsive from '../../Hooks/useResponsive';
import languages from '../../Assets/Images/launguages.png';
import { styled } from '@mui/system';

import visions from '../../Assets/Images/visions.png'
import values from '../../Assets/Images/values.png'
import missions from '../../Assets/Images/Missions.png'

const AboutUs = () => {
    const theme = useTheme();
    const { isSmallScreen } = useResponsive();
    const containerRef = useRef(null);
    const dotRefs = useRef([]);

    const [fillHeight, setFillHeight] = useState(0);

    const historydata = [
        {
            year: '2018–2021',
            description:
                'Every beginning is an exciting journey into the unknown! Abilio IT Solutions was founded in 2012 with the goal of becoming a complete technology partner for businesses—ranging from startups to large enterprises. By 2013, we laid a strong foundation by focusing on essential services. With each passing month and year, we continued to expand our offerings and grow with the industry.',
            align: 'right',
        },
        {
            year: '2021–2024',
            description:
                "The second phase of our journey took off like a rocket! By 2014, Abilio IT Solutions had built a solid reputation, serving over 40 loyal clients who relied on us for end-to-end tech and marketing solutions. Our ability to address challenges and drive growth made us a trusted partner. By 2017, we had grown into a 50+ member team, marking a remarkable 100% growth!",
            align: 'left',
        },
        {
            year: '2024–Present',
            description:
                "Since early 2018, Abilio IT Solutions has seen exciting transformations. From our humble beginnings in 2012 to a dynamic, evolving present—we’ve strengthened our team’s skills and capabilities. Today, we’re more efficient and forward-thinking than ever, continuing to build strong client relationships and pushing innovation. From a passionate 5-member team, we’ve grown to 70+ experts working to reshape the tech landscape!",
            align: 'right',
        },
    ];



    const handleScroll = () => {
        const container = containerRef.current;
        if (container) {
            const rect = container.getBoundingClientRect();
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
        handleScroll(); // Run once on mount
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);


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
                icon: visions,
            },
            {
                title: "Mission",
                prefix: "Our",
                description:
                    "We specialize in building category-defining products through the latest technology built by the best craftsmen you can rely on. We are transparent, simple and nimble– the combination to be your perfect partner.",
                bgColor: "#96FFE1",
                icon: missions,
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
                icon: values,
            },
        ],
        technologies: {
            title: "Our Technologies",
            image: languages,
            content: [
                "At Abilio IT Solutions, we go beyond the conventional offerings of mobile apps, websites, and digital marketing. We empower you to expect more. Our journey begins by understanding your brand's aspirations and articulating them in a voice that resonates with your audience.​",
                "We transform bold ideas into impactful outcomes. Our deep industry insights enable us to craft solutions that set new benchmarks. By applying near-expert knowledge across various sectors, we create use cases that redefine industry standards.",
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

            <Container>
            <Box sx={{ py: 6 }}>
                <Box >
                    {/* Intro and Cards */}
                    <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} alignItems="center">

                        <Box sx={{ flex: 1 }}>
                            <Typography variant="h4"
                                sx={{ fontWeight: 'bold', mb: 3, fontSize: isSmallScreen ? '24px' : '36px', }}   >
                                <span style={{
                                    textDecoration: 'underline',
                                    textDecorationColor: '#FF8900',
                                    textDecorationThickness: '3px',
                                    textUnderlineOffset: '5px',
                                }}> About  </span> Us</Typography>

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
                                        bottom: 45,
                                        right: 16,
                                    }}
                                />
                            </Paper>
                        </Box>
                    </Stack>


                    {/* Our History */}
                    <Box ref={containerRef} sx={{ px: isSmallScreen ? 2 : 0, py: 6, position: 'relative', minHeight: '200px', }}>
                        <Typography variant="h4" sx={{
                            fontWeight: 'bold', mb: 6, fontSize: isSmallScreen ? '24px' : '36px',
                        }}>
                            <span style={{
                                textDecoration: 'underline',
                                textDecorationColor: '#FF8900',
                                textDecorationThickness: '3px',
                                textUnderlineOffset: '7px',
                            }}  > Our  </span>  History
                        </Typography>

                        {/* Gray Base Line */}
                        <Box sx={{
                            position: 'absolute', left: isSmallScreen ? '20px' : 'calc(50% - 2px)',
                            top: 120, height: 'calc(81% - 60px)',
                            width: '6px', backgroundColor: theme.palette.grey[300], zIndex: 0,
                        }}
                        />

                        {/* Blue Fill Line */}
                        <Box sx={{
                            position: 'absolute', left: isSmallScreen ? '20px' : 'calc(50% - 1px)',
                            top: 120, height: `calc(${fillHeight}% - 40px)`, overflow: 'hidden', width: '6px',
                            backgroundColor: theme.palette.primary.main, zIndex:0,
                            transition: 'height 0.3s ease-out',
                            
                        }}
                        />

                        {historydata.map((item, index) => {
                            const isLeft = index % 2 === 1;

                            const dotTop = dotRefs.current[index]?.getBoundingClientRect().top ?? 0;
                            const containerTop = containerRef.current?.getBoundingClientRect().top ?? 0;
                            const containerHeight = containerRef.current?.offsetHeight ?? 0;

                            const relativeDotTop = dotTop - containerTop;
                            const currentFillHeight = (fillHeight / 100) * containerHeight;

                            const isDotFilled = currentFillHeight >= relativeDotTop;

                            return (
                                <Box key={index}
                                    sx={{
                                        display: 'flex', flexDirection: isSmallScreen ? 'column' : isLeft ? 'row-reverse' : 'row',
                                        alignItems: 'flex-start', justifyContent: 'center', mb: 10, position: 'relative', zIndex: 0,
                                    }}
                                >
                                    {/* DOT */}
                                    <Box ref={(el) => (dotRefs.current[index] = el)}
                                        sx={{
                                            position: 'absolute', top: 0, left: isSmallScreen ? '-5px' : 'calc(50% - 10px)',
                                            width: 24, height: 24, borderRadius: '50%',
                                            backgroundColor: isDotFilled
                                                ? theme.palette.primary.main
                                                : theme.palette.grey[500],
                                            zIndex: 0,
                                        }}
                                    />

                                    {/* LEFT/RIGHT CONTENTS */}
                                    <Box sx={{
                                        textAlign: isSmallScreen ? 'left' : isLeft ? 'left' : 'right',
                                        px: 2, pt: 1, pl: isSmallScreen ? '40px' : 2, flex: 1,
                                    }}
                                    >
                                        <Typography variant="h5" sx={{
                                            // fontWeight: 700,// fontSize: '20px',
                                            mb: 1, marginLeft: item.year === '2023–2024' ? '15px' : '0px',
                                            marginRight: item.year === '2023–2024' ? '0px' : '15px',
                                        }}
                                        >  {item.year}
                                        </Typography>
                                    </Box>

                                    <Box sx={{
                                        flex: 1, textAlign: item.year === '2023–2024' ? 'start' : 'left',
                                        px: 2, pl: isSmallScreen ? '40px' : 2, whiteSpace: 'pre-line',
                                    }}
                                    >
                                        <Typography variant="body2" sx={{ color: '#444', fontSize: '14px', marginLeft: '15px' }}>
                                            {item.description}
                                        </Typography>
                                    </Box>
                                </Box>
                            );
                        })}

                        {/* {historydata.map((item, index) => {
    const isLeft = index % 2 === 1;

    // Calculate the threshold for each dot
    const dotThreshold = (index / (historydata.length - 1)) * 100;

    return (
        <Box
            key={index}
            sx={{
                display: 'flex',
                flexDirection: isSmallScreen ? 'column' : isLeft ? 'row-reverse' : 'row',
                alignItems: 'flex-start',
                justifyContent: 'center',
                mb: 10,
                position: 'relative',
                zIndex: 2,
            }}
        >
            <Box
                sx={{
                    position: 'absolute',
                    top: 0,
                    left: isSmallScreen ? '-5px' : 'calc(50% - 10px)',
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    backgroundColor:
                        fillHeight >= dotThreshold
                            ? theme.palette.primary.main // Blue if scrolled past
                            : theme.palette.grey[500], // Grey if not
                    zIndex: 3,
                }}
            />

            <Box
                sx={{
                    flex: 1,
                    textAlign: isSmallScreen ? 'left' : isLeft ? 'left' : 'right',
                    px: 2,
                    pt: 1,
                    pl: isSmallScreen ? '40px' : 2,
                }}
            >
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 700,
                        mb: 1,
                        fontSize: '20px',
                        marginLeft: item.year === '2023–2024' ? '15px' : '0px',
                        marginRight: item.year === '2023–2024' ? '0px' : '15px',
                    }}
                >
                    {item.year}
                </Typography>
            </Box>

            <Box
                sx={{
                    flex: 1,
                    textAlign: item.year === '2023–2024' ? 'start' : 'left',
                    px: 2,
                    pl: isSmallScreen ? '40px' : 2,
                    whiteSpace: 'pre-line',
                }}
            >
                <Typography variant="body2" sx={{ color: '#444', fontSize: '14px', marginLeft: '15px' }}>
                    {item.description}
                </Typography>
            </Box>
        </Box>
    );
})} */}

                    </Box>




                    {/* Our Technologies */}
                    <Stack
                        direction={{ xs: 'column', md: 'row' }}
                        spacing={4}
                        alignItems="center"
                        py={6}
                    >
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
                </Box>
            </Box>
            </Container>
        </>
    );
};

export default AboutUs;