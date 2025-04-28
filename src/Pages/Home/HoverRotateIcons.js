import React, { useState, useRef, useEffect } from "react";
import { Box, Typography, Container, Button } from "@mui/material";
import { color, motion, useMotionValue } from "framer-motion";

import webicon from '../../Assets/Images/web-icon.png';
import appicon from '../../Assets/Images/app-icon.png';
import mlicon from '../../Assets/Images/ml-icon.png';
import uiuxicon from '../../Assets/Images/uiux-icon.png';
import digitalicon from '../../Assets/Images/digital-icon.png';
import sassicon from '../../Assets/Images/saas-icon.png';
import staffingicon from '../../Assets/Images/staffing-icon.png';

import webimage from '../../Assets/Images/web-image.png';
import appimage from '../../Assets/Images/app-image.png';
import mlimage from '../../Assets/Images/ml-image.png';
import uiuximage from '../../Assets/Images/uiux-image.png';
import digitalimage from '../../Assets/Images/digital-image.png';
import sassimage from '../../Assets/Images/saas-image.png';
import staffingimage from '../../Assets/Images/staffing-image.png';
import useResponsive from "../../Hooks/useResponsive";
import { useNavigate } from "react-router-dom";

// const iconData = [
//     {
//         id: 1,
//         label: "Web App Development",
//         icon: webicon,
//         image: webimage,
//         content: "We create innovative web applications tailored to meet business goals, using cutting-edge technologies, expert strategy, and a client-focused approach that ensures scalable, secure, and seamless user experiences online.",
//         link: "/services/web-development"
//     },
//     {
//         id: 2,
//         label: "Mobile App Development",
//         icon: appicon,
//         image: appimage,
//         content: "We design and develop high-performance mobile applications for Android and iOS, delivering user-friendly, scalable, and efficient digital products that enhance productivity, engagement, and brand visibility across all platforms.",
//         link: "/services/mobile-app-development"
//     },
//     {
//         id: 3,
//         label: "ML & AI Services",
//         icon: mlicon,
//         image: mlimage,
//         content: "Our ML and AI solutions use intelligent algorithms to help automate processes, predict outcomes, improve decision-making, and create smart, efficient digital systems that transform your business operations successfully.",
//         link: "/services/ai-ml-development-services"
//     },
//     {
//         id: 4,
//         label: "UX & UI Design",
//         icon: uiuxicon,
//         image: uiuximage,
//         content: "We deliver compelling UX and UI design experiences that combine visual storytelling, intuitive navigation, and thoughtful branding to create digital products users love and businesses rely on for success.",
//         link: "/services/ux-ui-design"
//     },
//     {
//         id: 5,
//         label: "Digital Marketing",
//         icon: digitalicon,
//         image: digitalimage,
//         content: "Our digital marketing experts craft custom strategies that increase visibility, drive traffic, engage customers, and grow your brand online through SEO, content, social media, advertising, and performance-based campaigns.",
//         link: "/services/digital-marketing-agency-in-hyderabad"
//     },
//     {
//         id: 6,
//         label: "SAP",
//         icon: sassicon,
//         image: sassimage,
//         content: "We support seamless SAP implementations from start to finish, offering consultation, system integration, optimization, and continuous improvement that drive operational efficiency and digital transformation within your enterprise ecosystem.",
//         link: "/services/sap-consulting"
//     },
//     {
//         id: 7,
//         label: "IT Resource Expansion",
//         icon: staffingicon,
//         image: staffingimage,
//         content: "Our flexible IT staffing solutions help scale your team quickly, ensuring the right talent is in place to meet project needs while staying agile, cost-effective, and focused on delivery excellence.",
//         link: "/services/staff-augmentation"
//     },
// ];

const iconData = [
    {
        id: 1,
        label: "Web App Development",
        icon: webicon,
        image: webimage,
        content: "We create innovative web applications tailored to meet business goals, using cutting-edge technologies, expert strategy, and a client-focused approach that ensures scalable, secure, and seamless user experiences online.",
        link: "/services/web-development"
    },
    {
        id: 2,
        label: "Mobile App Development",
        icon: appicon,
        image: appimage,
        content: "We design and develop high-performance mobile applications for Android and iOS, delivering user-friendly, scalable, and efficient digital products that enhance productivity, engagement, and brand visibility across all platforms.",
        link: "/services/mobile-app-development"
    },
    {
        id: 3,
        label: "ML & AI Services",
        icon: mlicon,
        image: mlimage,
        content: "Our ML and AI solutions use intelligent algorithms to help automate processes, predict outcomes, improve decision-making, and create smart, efficient digital systems that transform your business operations successfully.",
        link: "/services/ai-ml-development-services"
    },
    {
        id: 4,
        label: "UX & UI Design",
        icon: uiuxicon,
        image: uiuximage,
        content: "We deliver compelling UX and UI design experiences that combine visual storytelling, intuitive navigation, and thoughtful branding to create digital products users love and businesses rely on for success.",
        link: "/services/ux-ui-design"
    },
    {
        id: 5,
        label: "Digital Marketing",
        icon: digitalicon,
        image: digitalimage,
        content: "Our digital marketing experts craft custom strategies that grow your brand online through SEO, social media, advertising, and performance-based campaigns.",
        link: "/services/digital-marketing-agency-in-hyderabad"
    },
    {
        id: 6,
        label: "SAP",
        icon: sassicon,
        image: sassimage,
        content: "We offer end-to-end SAP solutions including , seamless at implementation, optimization, and improvement efficiency and drive enterprise-wide digital transformation.",
        link: "/services/sap-consulting"
    },
    {
        id: 7,
        label: "IT Resource Expansion",
        icon: staffingicon,
        image: staffingimage,
        content: "We offer flexible IT resource expansion services that provide skilled professionals quickly, ensuring seamless team scaling, efficient delivery, and cost-effective execution of your business initiatives.",
        link: "/services/staff-augmentation"
    }

];


const HoverRotateIcons = () => {
    const { isSmallScreen } = useResponsive();
    const radius = isSmallScreen ? 130 : 180;
    const navigate = useNavigate()
    const [activeIcon, setActiveIcon] = useState(iconData[0]);
    const rotation = useMotionValue(0);
    const containerRef = useRef(null);
    const prevClientX = useRef(null);
    const prevClientY = useRef(null);
    const [isHovered, setIsHovered] = useState(false);
    const rotationSpeed = 0.3;

    const getClosestToLeft = (angleOffset = 0) => {
        let closest = null;
        let minDiff = 360;

        iconData.forEach((item, i) => {
            const angle = ((i / iconData.length) * 360 + angleOffset) % 360;
            const diff = Math.abs((angle - 180 + 360) % 360);
            if (diff < minDiff) {
                minDiff = diff;
                closest = item;
            }
        });

        return closest;
    };

    const handleDragStart = (event) => {
        const clientX = event.clientX || event.touches[0].clientX;
        const clientY = event.clientY || event.touches[0].clientY;
        prevClientX.current = clientX;
        prevClientY.current = clientY;
    };

    const handleDragMove = (event) => {
        if (!prevClientX.current || !prevClientY.current) return;

        const clientX = event.clientX || event.touches[0].clientX;
        const clientY = event.clientY || event.touches[0].clientY;

        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const dx = clientX - centerX;
        const dy = clientY - centerY;

        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        rotation.set(angle);

        prevClientX.current = clientX;
        prevClientY.current = clientY;
    };

    const handleDragEnd = () => {
        prevClientX.current = null;
        prevClientY.current = null;
    };

    useEffect(() => {
        const unsubscribe = rotation.onChange((v) => {
            const normalized = (v % 360 + 360) % 360;
            const icon = getClosestToLeft(normalized);
            setActiveIcon(icon);
        });

        return () => unsubscribe();
    }, [rotation]);

    useEffect(() => {
        let animationFrameId;

        const rotateIcons = () => {
            if (!isHovered) {
                rotation.set(rotation.get() + rotationSpeed);
            }
            animationFrameId = requestAnimationFrame(rotateIcons);
        };

        rotateIcons();

        return () => cancelAnimationFrame(animationFrameId);
    }, [rotation, isHovered]);

    return (
        <Box py={6} sx={{ backgroundColor: '#ABFFDB' }}>
            <Container sx={{ overflow: "hidden" }}>

                <Box sx={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: "wrap",
                    flexDirection: isSmallScreen ? "column" : "row",
                }}
                >
                    <Box sx={{ width: { xs: "100%", md: "50%" }, textAlign: { xs: 'center', md: 'left' } }}>
                        {activeIcon && (
                            <>
                                <Typography variant="h4"
                                    sx={{
                                        fontWeight: 'bold', textAlign: 'start',
                                        fontSize: isSmallScreen ? '24px' : '36px',
                                        paddingTop: "10px",
                                        marginBottom: 12
                                    }}
                                >
                                    <span style={{
                                        textDecoration: 'underline',
                                        textDecorationColor: '#FF8900',
                                        textDecorationThickness: '3px',
                                        textUnderlineOffset: '5px'
                                    }}> Our </span> {' '}Services
                                </Typography>
                                <Typography variant="h5" sx={{ marginBottom: "20px", fontSize: "30px" }}>
                                    {activeIcon.label}
                                </Typography>
                                {/* <Typography
                                    variant="body1"
                                    sx={{ width: { xs: "100%", md: "450px" }, mx: { xs: "auto", md: 0 } }}
                                >
                                    {activeIcon.content.split(" ").slice(0, 20).join(" ")}...
                                    <span
                                        onClick={() => navigate(activeIcon?.link)}
                                        style={{
                                            color: '#0057FF',
                                            borderRadius: '30px',
                                            textTransform: 'none',
                                            paddingLeft: 8,
                                            cursor: "pointer",
                                            textDecoration: "underline",
                                            fontWeight: 'bold',
                                        }}
                                    >
                                        view more
                                    </span>
                                </Typography> */}
                                <Typography
                                    variant="body1"
                                    sx={{
                                        width: { xs: "100%", md: "450px" },
                                        mx: { xs: "auto", md: 0 },
                                        minHeight: "80px", // or whatever height fits your content

                                    }}
                                >
                                    {activeIcon.content.split(" ").slice(0, 20).join(" ")}...
                                    <span
                                        onClick={() => navigate(activeIcon?.link)}
                                        style={{
                                            color: '#0057FF',
                                            borderRadius: '30px',
                                            textTransform: 'none',
                                            paddingLeft: 8,
                                            cursor: "pointer",
                                            textDecoration: "underline",
                                            fontWeight: 'bold',
                                        }}
                                    >
                                        view more
                                    </span>
                                </Typography>


                            </>
                        )}
                    </Box>

                    <Box sx={{
                        width: { xs: "100%", md: "50%" },
                        overflow: "hidden", display: "flex",
                        justifyContent: "center", alignItems: "center",
                    }}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                    >
                        <Box position="relative" ref={containerRef} sx={{
                            width: isSmallScreen ? '300px' : `${radius * 2 + 100}px`,
                            height: isSmallScreen ? 320 : 400, overflow: "visible",
                        }} >
                            <Box position="absolute" top="50%" left="50%"
                                sx={{
                                    width: isSmallScreen ? '260px' : `${radius * 2}px`,
                                    height: isSmallScreen ? '260px' : `${radius * 2}px`,
                                    borderRadius: "50%", border: "2px dotted #FFA200",
                                    transform: "translate(-50%, -50%)", zIndex: 0,
                                }}
                            />

                            <Box sx={{
                                position: "absolute", top: "50%", left: "50%",
                                transform: "translate(-50%, -50%)", pointerEvents: "none",
                                // zIndex: 1,
                            }} >
                                <img loading="lazy" src={activeIcon.image} draggable={false}
                                    alt="Main Graphic" width={isSmallScreen ? 140 : 250}
                                    height={isSmallScreen ? 140 : 250}
                                />
                            </Box>

                            <motion.div style={{
                                rotate: rotation, position: "absolute",
                                inset: 0, cursor: "grab", overflow: "visible",
                                transformOrigin: "center center", willChange: "transform",

                            }}
                                onMouseDown={handleDragStart}
                                onMouseMove={handleDragMove}
                                onMouseUp={handleDragEnd}
                                onTouchStart={handleDragStart}
                                onTouchMove={handleDragMove}
                                onTouchEnd={handleDragEnd}
                            >
                                {iconData.map((item, index) => {
                                    const angle = (index / iconData.length) * 2 * Math.PI;
                                    const x = radius * Math.cos(angle);
                                    const y = radius * Math.sin(angle);
                                    const isActive = activeIcon.id === item.id;

                                    return (
                                        <Box position="absolute"
                                            top={`calc(50% + ${y}px)`} left={`calc(50% + ${x}px)`}
                                            sx={{
                                                fontSize: isActive ? 40 : 30, zIndex: isActive ? 2 : 1,
                                                transform: `translate(-50%, -50%) scale(${isActive ? 1.5 : 1})`,
                                                transition: "transform 0.3s ease, font-size 0.3s ease",
                                                padding: "10px",
                                                overflow: "visible",
                                            }}
                                        >
                                            <img loading="lazy"
                                                src={item.icon}
                                                alt={item.label}
                                                style={{
                                                    width: isSmallScreen
                                                        ? isActive ? "35px" : "25px"
                                                        : isActive ? "50px" : "35px",
                                                    height: isSmallScreen
                                                        ? isActive ? "35px" : "25px"
                                                        : isActive ? "50px" : "35px",
                                                    objectFit: "contain",
                                                }}
                                            />
                                        </Box>
                                    );
                                })}
                            </motion.div>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}

export default HoverRotateIcons;
