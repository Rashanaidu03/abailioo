

import React, { useState, useRef, useMemo } from 'react';
import {
    AppBar, Toolbar, IconButton, Drawer,
    List, ListItemText, ListItemButton, Box, useTheme, useMediaQuery, Typography,
    Collapse, Container, Paper,

} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import logo from '../Assets/Images/brand-logo.svg';
import { useNavigate } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

const Navbar = () => {
    const navigate = useNavigate();
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [selectedMenu, setSelectedMenu] = useState('');
    const [showServices, setShowServices] = useState(false);
    const [showCompany, setShowCompany] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null)
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const closeTimeout = useRef(null);

    const toggleDrawer = (open) => () => {
        if (!drawerOpen) {
            setDrawerOpen(open);
        } else {
            setDrawerOpen(false)
        }
    };

    const handleCloseMenus = (link) => {
        if (typeof link === 'string') {
            navigate(link);
        }
        setShowCompany(false);
        setShowServices(false);
    };

    const companySubItems = [
        { name: 'About Us', link: '/about-us' },
        { name: 'Board of Executives', link: '/board-of-executives' },
        { name: 'Domain Expertise', link: '/domain-expertise' },
        { name: 'Our Events', link: '/our-events' },
        { name: 'Testimonials', link: '/testimonials' },
    ];

    const deskMenuItems = [
        { label: 'HOME', link: "/" },
        { label: 'OUR COMPANY', subItems: ["About Us"] },
        { label: 'SERVICES', subItems: ['ML & AI Services'] },
        { label: 'CLIENTS', link: '/our-clients' },
        // { label: 'PORTFOLIO', link: '/portfolio' },
        // { label: 'BLOG', link: '/blog' },
        { label: 'CONTACT US', link: '/contact-us' },
    ];

    const services = useMemo(() => ({
        'ML & AI Services': {
            link: "/services/ai-ml-development-services",
            items: [
                { name: 'Machine Learning Development', link: '/services/ai-ml-development-services#machine-learning' },
                { name: 'Predictive Analytics', link: '/services/ai-ml-development-services#predictive-analytics' },
                { name: 'Natural Language Processing (NLP)', link: '/services/ai-ml-development-services#natural-language' },
                { name: 'Computer Vision Solutions', link: '/services/ai-ml-development-services#computer-vision' },
                { name: 'Business Intelligence (BI) & Analytics', link: '/services/ai-ml-development-services#business-intelligence' },
            ]
        },
        'UX & UI Design': {
            link: "/services/ui-ux-design-company-in-hyderabad", items: [
                { name: 'Prototypes', link: '/services/ui-ux-design-company-in-hyderabad#prototypes' },
                { name: 'Wireframe Design', link: '/services/ui-ux-design-company-in-hyderabad#wireframes' },
                { name: 'Application Design', link: '/services/ui-ux-design-company-in-hyderabad#application-design' },
                { name: 'Web Design', link: '/services/ui-ux-design-company-in-hyderabad#web-appication-design' },
            ]
        },
        'Web Design & Development': {
            link: "/services/web-development-services", items: [
                { name: 'Angular Development', link: '/services/web-development-services#angular' },
                { name: 'React JS Development', link: '/services/web-development-services#reactjs' },
                { name: 'Node JS Development', link: '/services/web-development-services#nodejs' },
                { name: 'MongoDB Development', link: '/services/web-development-services#mongodb' },
                { name: 'PHP Development', link: '/services/web-development-services#php' },
            ]
        },
        'Mobile Application Development': {
            link: "/services/app-development-company-in-hyderabad", items: [
                { name: 'Android Apps Development', link: '/services/app-development-company-in-hyderabad#android' },
                { name: 'IOS Apps Development', link: '/services/app-development-company-in-hyderabad#ios' },
                { name: 'Ionic Apps Development', link: '/services/app-development-company-in-hyderabad#ionic' },
                { name: 'Wearable Apps Development', link: '/services/app-development-company-in-hyderabad#wearable' },
            ]
        },
        'Digital Marketing': {
            link: "/services/digital-marketing-agency-in-hyderabad", items: [
                { name: 'Search Engine Optimization', link: '/services/digital-marketing-agency-in-hyderabad#seo' },
                { name: 'Social Media Marketing', link: '/services/digital-marketing-agency-in-hyderabad#smm' },
                { name: 'Social Media Optimization', link: '/services/digital-marketing-agency-in-hyderabad#smo' },
                { name: 'Search Engine Marketing', link: '/services/digital-marketing-agency-in-hyderabad#sem' },
                { name: 'Pay per click', link: '/services/digital-marketing-agency-in-hyderabad#ppc' },
            ]
        },
        'SAP Consulting': {
            link: "/services/Sap-consulting-company", items: [
                { name: 'ABAP Cloud', link: '/services/Sap-consulting-company' },
                { name: 'ABAP Development Tools (ADT)', link: '/services/Sap-consulting-company' },
                { name: 'ABAP Managed Database Procedures (AMDP)', link: '/services/Sap-consulting-company' },
                { name: 'Application Programming Interface (API)', link: '/services/Sap-consulting-company' },
            ]
        },
        'IT Resource Expansion': {
            link: "/services/staff-augmentation", items: [
                { name: 'Tailored Solutions', link: '/services/staff-augmentation' },
                { name: 'Quality Assurance', link: '/services/staff-augmentation' },
                { name: 'Seamless Integration', link: '/services/staff-augmentation' },
                { name: 'Scalability', link: '/services/staff-augmentation' },
                { name: 'Continuous Support', link: '/services/staff-augmentation' },
            ]
        }

    }), []);


    const [openMain, setOpenMain] = useState(null); // 'OUR COMPANY' | 'SERVICES' | null
    // only one service category open at a time

    const handleMainToggle = (label) => {
        setOpenMain(prev => (prev === label ? null : label));
        setSelectedCategory(null);
    };

    const handleServiceCategoryClick = (category) => {
        setSelectedCategory(prev => (prev === category ? null : category));
    };

    const handleAndClose = (link) => {
        handleCloseMenus(link);
        toggleDrawer(false)();
        setOpenMain(null);
        setSelectedCategory(null);
    };
    const handleLogoClick = () => {
        navigate('/');
        window.location.reload();
    };





    return (
        <Container >
            <AppBar position="static" color="transparent" elevation={0} >
                <Toolbar sx={{ justifyContent: 'space-between', padding: '0 !important' }}>

                    <Box display="flex" alignItems="center" onClick={handleLogoClick} sx={{ cursor: "pointer" }}>

                        <img loading="lazy" src={logo} alt="Logo" style={{ height: 40, marginRight: 10 }} />
                    </Box>


                    {isMobile ? (
                        <IconButton disableFocusRipple disableRipple edge="end" color="inherit" onClick={toggleDrawer(true)}>
                            <MenuIcon />
                        </IconButton>
                    ) : (
                        <Box display="flex" gap={4} alignItems="center" position="relative">
                            {deskMenuItems.map((item, index) => (
                                <Box key={index}
                                    onMouseEnter={() => {
                                        clearTimeout(closeTimeout.current);
                                        if (item.label === 'OUR COMPANY') {
                                            setShowCompany(true);
                                            setShowServices(false);
                                        } else if (item.label === 'SERVICES') {
                                            setShowServices(true);
                                            setShowCompany(false);
                                        } else {
                                            setShowCompany(false);
                                            setShowServices(false);
                                        }
                                        setSelectedMenu(item.label);
                                    }}
                                    onMouseLeave={() => {
                                        closeTimeout.current = setTimeout(() => {
                                            // setShowCompany(false);
                                            setShowServices(false);
                                            setSelectedMenu('');
                                        }, 200);
                                    }}
                                    onClick={() => {
                                        if (item.link) handleCloseMenus(item.link);
                                    }}
                                    sx={{
                                        cursor: 'pointer', fontWeight: 600,
                                        fontSize: '0.875rem', fontFamily: 'Poppins, sans-serif',
                                        textTransform: 'uppercase',
                                        color: selectedMenu === item.label ? '#2B58D6E5' : 'black',
                                        display: 'flex', alignItems: 'center', gap: 0.5,
                                        '&:hover': {
                                            color: '#2B58D6E5',
                                        },
                                        '&:hover .arrow-icon': {
                                            transform: 'rotate(180deg)',
                                            color: '#2B58D6E5',
                                        },
                                    }}
                                >
                                    {item.label} {item.subItems && (
                                        <KeyboardArrowDownIcon
                                            fontSize="small"
                                            className="arrow-icon"
                                            sx={{
                                                transition: 'transform 0.1s ease, color 0.1s ease',
                                            }}
                                        />
                                    )}
                                </Box>
                            ))}


                            {/* OUR COMPANY Dropdown */}
                            {showCompany && (
                                <Paper elevation={3}
                                    onMouseEnter={() => clearTimeout(closeTimeout.current)}
                                    onMouseLeave={() => {
                                        closeTimeout.current = setTimeout(() => {
                                            setShowCompany(false);
                                            setSelectedMenu('');
                                        }, 200);
                                    }}
                                    sx={{
                                        position: 'absolute', top: '100%', left: '11%',
                                        mt: 1, zIndex: 999, minWidth: 150,
                                    }}
                                >
                                    {companySubItems.map((item, idx) => (
                                        <Typography key={idx} onClick={() => handleCloseMenus(item.link)}
                                            sx={{
                                                py: 0.5, px: 0.5, cursor: 'pointer', display: 'block', width: 'auto', paddingX: '10px',
                                                '&:hover': { color: '#2B58D6E5', backgroundColor: '#f9f9f9', },
                                            }} > {item.name}
                                        </Typography>
                                    ))}
                                </Paper>
                            )}


                            {/* SERVICES Dropdown */}
                            {showServices && (
                                <Paper elevation={3} onMouseEnter={() => clearTimeout(closeTimeout.current)}
                                    onMouseLeave={() => {
                                        closeTimeout.current = setTimeout(() => {
                                            setShowServices(false);
                                            setSelectedMenu('');
                                        }, 200);
                                    }}
                                    sx={{
                                        position: 'absolute', top: '30px', left: '-113%', mt: 1, p: 2,
                                        // zIndex: 999, // maxWidth: '90%', 
                                        width: '210%', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
                                        gap: 3, overflow: 'auto', maxHeight: '80vh',
                                    }}
                                >
                                    {Object.keys(services).map((category, idx) => (
                                        <Box key={idx}>
                                            {console.log(category.item, "category")}
                                            <Typography
                                                variant="body2" fontSize="14px"
                                                fontWeight="500" gutterBottom
                                                onClick={() => handleCloseMenus(services[category]?.link)}
                                                sx={{
                                                    cursor: 'pointer', backgroundColor: '#f5f6f7', padding: "5px 10px 5px 10px",

                                                    '& span': {
                                                        display: 'inline-block',
                                                        transition: 'transform 0.3s ease',
                                                    },
                                                    '&:hover span': {
                                                        transform: 'translateX(-5px)',
                                                    },
                                                }}
                                            >
                                                <span>{category}</span>
                                            </Typography>


                                            {services[category]?.items?.map((service, idx2) => (
                                                <Typography key={idx2} variant="body2" onClick={() => handleCloseMenus(service.link)}
                                                    sx={{
                                                        py: 0.5,
                                                        mb: 0,
                                                        cursor: 'pointer',
                                                        p: '6px 0px 6px 24px',
                                                        color: "rgba(0, 0, 0, 0.8)",
                                                        '&:hover': {
                                                            color: '#fff',
                                                            backgroundColor: '#2B58D6E5',
                                                        },
                                                    }}
                                                >
                                                    {service.name}
                                                </Typography>
                                            ))}

                                        </Box>
                                    ))}


                                </Paper>
                            )}
                        </Box>
                    )}
                </Toolbar>
            </AppBar>

            {/* Mobile Drawer */}
            <Drawer anchor="top"
                open={drawerOpen} onClose={toggleDrawer(false)}
                onKeyDown={(e) => e.key === 'Escape' && toggleDrawer(false)()}
            >
                <Box sx={{ width: '100%' }} role="presentation"
                    onClick={toggleDrawer(false)} onKeyDown={toggleDrawer(false)}
                >
                    <List disablePadding sx={{ marginTop: "100px" }}>
                        {deskMenuItems.map((item, index) => (
                            <React.Fragment key={index}>
                                <ListItemButton disableRipple disableFocusRipple sx={{
                                    '&:hover': { color: '#fff', backgroundColor: '#2B58D6E5', },
                                }} onClick={(e) => {
                                    e.stopPropagation();
                                    if (item.label === 'OUR COMPANY' || item.label === 'SERVICES') {
                                        handleMainToggle(item.label);
                                    } else {
                                        handleAndClose(item.link);
                                    }
                                }}
                                >
                                    <ListItemText primary={item.label} />
                                    {(item.label === 'OUR COMPANY' || item.label === 'SERVICES') && (
                                        <Typography variant="body2" sx={{ ml: 1 }}>
                                            {openMain === item.label ? <RemoveIcon /> : <AddIcon />}
                                        </Typography>
                                    )}
                                </ListItemButton>

                                {/* OUR COMPANY */}
                                {item.label === 'OUR COMPANY' && openMain === 'OUR COMPANY' && (
                                    <Collapse in={openMain === 'OUR COMPANY'} timeout="auto" unmountOnExit>
                                        <List component="div" disablePadding sx={{ pl: 2 }}>
                                            {companySubItems.map((subItem, idx) => (
                                                <ListItemButton disableRipple disableFocusRipple sx={{
                                                    '&:hover': {
                                                        color: '#fff',
                                                        backgroundColor: '#2B58D6E5',
                                                    },
                                                }}
                                                    key={idx}
                                                    onClick={() => handleAndClose(subItem.link)}
                                                >
                                                    <ListItemText primary={subItem.name} />
                                                </ListItemButton>
                                            ))}
                                        </List>
                                    </Collapse>
                                )}

                                {/* SERVICES */}
                                {item.label === 'SERVICES' && openMain === 'SERVICES' && (
                                    <Collapse in={openMain === 'SERVICES'} timeout="auto" unmountOnExit>
                                        <List component="div" disablePadding sx={{ pl: 2 }}>
                                            {Object.keys(services).map((category, idx) => (
                                                <React.Fragment key={idx}>
                                                    <ListItemButton disableRipple disableFocusRipple onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleServiceCategoryClick(category);
                                                    }}
                                                    > <ListItemText primary={category} />
                                                        <Typography variant="body2" sx={{ ml: 1, }}
                                                        >
                                                            {selectedCategory === category ? <RemoveIcon /> : <AddIcon />}
                                                        </Typography>
                                                    </ListItemButton>
                                                    <Collapse in={selectedCategory === category} timeout="auto" unmountOnExit>
                                                        <List component="div" disablePadding sx={{ pl: 4 }}>
                                                            {services[category].items.map((service, idx2) => (
                                                                <ListItemButton disableRipple disableFocusRipple key={idx2}
                                                                    onClick={() => handleAndClose(service.link)}
                                                                    sx={{
                                                                        '&:hover': { color: '#FFFFFF', backgroundColor: '#2B58D6E5', }
                                                                    }}
                                                                >  <ListItemText primary={service.name} sx={{
                                                                    '&:hover': { color: '#fff', }
                                                                }} />
                                                                </ListItemButton>
                                                            ))}
                                                        </List>
                                                    </Collapse>
                                                </React.Fragment>
                                            ))}
                                        </List>
                                    </Collapse>
                                )}
                            </React.Fragment>
                        ))}
                    </List>
                </Box>
            </Drawer>
        </Container>
    );
};

export default Navbar;


