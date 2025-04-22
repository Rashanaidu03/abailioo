

// import React, { useState, useMemo } from 'react';
// import {
//     AppBar, Toolbar, IconButton, Drawer,
//     List, ListItemText,
//     ListItemButton,
//     Box,
//     Menu,
//     MenuItem,
//     useTheme,
//     useMediaQuery,
//     Typography,
//     Collapse,
//     Container,
// } from '@mui/material';
// import MenuIcon from '@mui/icons-material/Menu';
// import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
// import logo from '../Assets/Images/brand-logo.svg';
// import { useNavigate } from 'react-router-dom';

// const Navbar = () => {
//     const navigate = useNavigate();
//     const [drawerOpen, setDrawerOpen] = useState(false);
//     const [anchorElCompany, setAnchorElCompany] = useState(null);
//     const [anchorElServices, setAnchorElServices] = useState(null);
//     const [selectedMenu, setSelectedMenu] = useState('HOME');
//     const [selectedCategory, setSelectedCategory] = useState(null);
//     const [showServices, setShowServices] = useState(false);
//     const [showCompany, setShowCompany] = useState(false);

//     const [loading, setLoading] = useState(false);

//     const theme = useTheme();
//     const isMobile = useMediaQuery(theme.breakpoints.down('md'));

//     const toggleDrawer = (open) => () => setDrawerOpen(open);

//     const handleOpenCompany = (event) => setAnchorElCompany(event.currentTarget);
//     const handleOpenServices = (event) => setAnchorElServices(event.currentTarget);

//     const handleCloseMenus = (link) => {
//         if (typeof link === 'string') {
//             setLoading(true);
//             navigate(link); // Navigate to the path
//             setTimeout(() => {
//                 setLoading(false);
//             }, 1000);
//         }

//         setAnchorElServices(null);
//         setDrawerOpen(false);
//         setShowServices(false);
//         setSelectedCategory(null);
//     };

//     const companySubItems = [
//         { name: 'About Us', link: '/about-us' },
//         { name: 'Board of Executives', link: '/board-of-executives' },
//         { name: 'Domain Expertise', link: '/domain-expertise' },
//         { name: 'Our Events', link: '/our-events' },
//         { name: 'Testimonials', link: '/testimonials' },
//     ];

//     const deskMenuItems = [
//         { label: 'HOME', link: "/" },
//         {
//             label: 'OUR COMPANY',
//             subItems: ["About Us"],
//             onClick: handleOpenCompany, // Use onClick here
//         },
//         {
//             label: 'SERVICES',
//             subItems: ['ML & AI Services'],
//             onClick: handleOpenServices, // Use onClick here
//         },
//         { label: 'CLIENTS', link: '/clients' },
//         { label: 'PORTFOLIO', link: '/portfolio' },
//         { label: 'BLOG', link: '/blog' },
//         { label: 'CONTACT US', link: '/contact-us' },
//     ];

//     const services = useMemo(() => ({
//         'ML & AI Services': [
//             { name: 'Machine Learning Development', link: '/services/ml-ai-services' },
//             { name: 'Predictive Analytics', link: '/services/ml-ai-services' },
//             { name: 'Natural Language Processing (NLP)', link: '/services/ml-ai-services' },
//             { name: 'Computer Vision Solutions', link: '/services/ml-ai-services' },
//             { name: 'Business Intelligence (BI) & Analytics', link: '/services/ml-ai-services' },
//         ],
//         'UX & UI Design': [
//             { name: 'Prototypes', link: '/services/ux-ui-design' },
//             { name: 'Wireframe Design', link: '/services/ux-ui-design' },
//             { name: 'Application Design', link: '/services/ux-ui-design' },
//             { name: 'Web Design', link: '/services/ux-ui-design' },
//         ],
//         'Web Design & Development': [
//             { name: 'Angular Development', link: '/services/web-development' },
//             { name: 'React JS Development', link: '/services/web-development' },
//             { name: 'Node JS Development', link: '/services/web-development' },
//             { name: 'MongoDB Development', link: '/services/web-development' },
//             { name: 'PHP Development', link: '/services/web-development' },
//         ],
//         'Mobile Application Development': [
//             { name: 'Android Apps Development', link: '/services/mobile-app-development' },
//             { name: 'IOS Apps Development', link: '/services/mobile-app-development' },
//             { name: 'Ionic Apps Development', link: '/services/mobile-app-development' },
//             { name: 'Wearable Apps Development', link: '/services/mobile-app-development' },
//         ],
//         'Digital Marketing': [
//             { name: 'Search Engine Optimization', link: '/services/digital-marketing' },
//             { name: 'Social Media Marketing', link: '/services/digital-marketing' },
//             { name: 'Social Media Optimization', link: '/services/digital-marketing' },
//             { name: 'Search Engine Marketing', link: '/services/digital-marketing' },
//             { name: 'Pay per click', link: '/services/digital-marketing' },
//         ],
//         'SAP Consulting': [
//             { name: 'ABAP Cloud', link: '/services/sap-consulting' },
//             { name: 'ABAP Development Tools (ADT)', link: '/services/sap-consulting' },
//             { name: 'ABAP Managed Database Procedures (AMDP)', link: '/services/sap-consulting' },
//             { name: 'Application Programming Interface (API)', link: '/services/sap-consulting' },
//         ],
//         'Staff Augmentation': [
//             { name: 'Tailored Solutions', link: '/services/staff-augmentation' },
//             { name: 'Quality Assurance', link: '/services/staff-augmentation' },
//             { name: 'Seamless Integration', link: '/services/staff-augmentation' },
//             { name: 'Scalability', link: '/services/staff-augmentation' },
//             { name: 'Continuous Support', link: '/services/staff-augmentation' },
//         ],

//     }), []);

//     const handleServiceCategoryClick = (category) => {
//         setSelectedCategory(prev => prev === category ? null : category);
//     };

//     return (
//         <>
//             <Container>
//                 <AppBar position="static" color="transparent" elevation={0}>
//                     <Toolbar sx={{ justifyContent: 'space-between', px: '0px !important' }}>
//                         <Box display="flex" alignItems="center">
//                             <img src={logo} alt="abilio Logo" style={{ height: 40, marginRight: 10 }} />
//                         </Box>

//                         {isMobile ? (
//                             <IconButton edge="end" color="inherit" onClick={toggleDrawer(true)}>
//                                 <MenuIcon />
//                             </IconButton>
//                         ) : (
//                             <Box display="flex" gap={4} alignItems="center">
//                                 {deskMenuItems.map((item, index) => (
//                                     <Box key={index} onClick={() => {
//                                         if (item.link) {
//                                             handleCloseMenus(item.link); // Handle navigation on click
//                                         } else if (item.onClick) {
//                                             item.onClick(); // Open the sub-menu on click (for COMPANY or SERVICES)
//                                         }
//                                     }}
//                                         onMouseEnter={(e) => {
//                                             setSelectedMenu(item.label); // Highlight the active item
//                                             if (item.label === 'OUR COMPANY') {
//                                                 handleOpenCompany(e); // Show sub-items for COMPANY
//                                             } else if (item.label === 'SERVICES') {
//                                                 handleOpenServices(e); // Show sub-items for SERVICES
//                                             }
//                                         }}
//                                         // onMouseLeave={() => {
//                                         //     if (item.label === 'OUR COMPANY' || item.label === 'SERVICES') {
//                                         //         setTimeout(() => handleCloseMenus(), 3000); // Close the sub-menu after a delay
//                                         //     }
//                                         // }}
//                                         sx={{
//                                             cursor: 'pointer', fontWeight: 600, fontSize: '0.875rem',
//                                             fontFamily: 'Poppins, sans-serif', textTransform: 'uppercase',
//                                             color: selectedMenu === item.label ? '#2B58D6E5' : 'black',
//                                             display: 'flex', alignItems: 'center', gap: 0.5,
//                                         }} role="button" aria-haspopup="true"
//                                         aria-expanded={selectedMenu === item.label ? 'true' : 'false'}
//                                         aria-controls={`menu-${item.label}`}
//                                     >{item.label}  {item.subItems && <KeyboardArrowDownIcon fontSize="small" />}
//                                     </Box>
//                                 ))}
//                             </Box>
//                         )}
//                     </Toolbar>
//                 </AppBar>

//                 <Menu anchorEl={anchorElCompany} open={Boolean(anchorElCompany)} onClose={() => handleCloseMenus()}>
//                     {companySubItems.map((item, index) => (
//                         <MenuItem key={index} onClick={() => handleCloseMenus(item.link)}>
//                             {item.name}
//                         </MenuItem>
//                     ))}
//                 </Menu>

//                 <Menu
//                     anchorEl={anchorElServices}
//                     open={Boolean(anchorElServices)}
//                     onClose={() => handleCloseMenus()}
//                     MenuListProps={{ onMouseLeave: handleCloseMenus }}
//                     PaperProps={{
//                         sx: { width: 'auto', minWidth: 900, padding: 3, mt: 3, },
//                     }}
//                 >
//                     <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4 }}>
//                         {Object.keys(services).map((category, idx) => (
//                             <Box key={idx}>
//                                 <Typography variant="subtitle2" fontWeight="bold" gutterBottom onClick={() => handleCloseMenus(services[category][0].link)}>
//                                     {category}
//                                 </Typography>
//                                 {services[category].map((service, idx2) => (
//                                     <MenuItem key={idx2} onClick={() => handleCloseMenus(service.link)}>
//                                         {service.name}
//                                     </MenuItem>
//                                 ))}
//                             </Box>
//                         ))}
//                     </Box>
//                 </Menu>

//                 {/* responsive */}
//                 <Drawer
//                     anchor="top"
//                     open={drawerOpen}
//                     onClose={toggleDrawer(false)}
//                     onKeyDown={(e) => e.key === 'Escape' && setDrawerOpen(false)}
//                 >
//                     <Box
//                         sx={{ width: '100%' }}
//                         role="presentation"
//                         onClick={toggleDrawer(false)}
//                         onKeyDown={toggleDrawer(false)}
//                     >
//                         <List disablePadding>
//                             {deskMenuItems.map((item, index) => (
//                                 <React.Fragment key={index}>
//                                     <ListItemButton
//                                         onClick={(e) => {
//                                             e.stopPropagation();
//                                             if (item.label === 'OUR COMPANY') {
//                                                 setShowCompany((prev) => !prev);
//                                             } else if (item.label === 'SERVICES') {
//                                                 setShowServices((prev) => !prev);
//                                                 setSelectedCategory(null);
//                                             } else {
//                                                 handleCloseMenus(item.link);
//                                             }
//                                         }}
//                                         sx={{
//                                             fontWeight: 600,
//                                             fontSize: '0.875rem',
//                                             fontFamily: 'Poppins, sans-serif',
//                                             textTransform: 'uppercase',
//                                             color: 'black',
//                                             py: 1, // less vertical padding
//                                             '&:hover': {
//                                                 color: '#2B58D6E5',
//                                             },
//                                         }}
//                                     >
//                                         <ListItemText primary={item.label} />
//                                     </ListItemButton>

//                                     {item.label === 'OUR COMPANY' && (
//                                         <Collapse in={showCompany} timeout="auto" unmountOnExit>
//                                             <List component="div" disablePadding sx={{ pl: 2 }}>
//                                                 {companySubItems.map((subItem, idx) => (
//                                                     <ListItemButton
//                                                         key={idx}
//                                                         sx={{
//                                                             pl: 4,
//                                                             py: 0.5, // tighter padding for subitems
//                                                         }}
//                                                         onClick={() => handleCloseMenus(subItem.link)}
//                                                     >
//                                                         <ListItemText primary={subItem.name} />
//                                                     </ListItemButton>
//                                                 ))}
//                                             </List>
//                                         </Collapse>
//                                     )}

//                                     {item.label === 'SERVICES' && (
//                                         <Collapse in={showServices} timeout="auto" unmountOnExit>
//                                             <List component="div" disablePadding sx={{ pl: 2 }}>
//                                                 {Object.keys(services).map((serviceCategory, idx) => (
//                                                     <React.Fragment key={idx}>
//                                                         <ListItemButton
//                                                             sx={{
//                                                                 pl: 2,
//                                                                 py: 0.5,
//                                                             }}
//                                                             onClick={(e) => {
//                                                                 e.stopPropagation();
//                                                                 handleServiceCategoryClick(serviceCategory);
//                                                             }}
//                                                         >
//                                                             <ListItemText primary={serviceCategory} />
//                                                         </ListItemButton>

//                                                         <Collapse
//                                                             in={selectedCategory === serviceCategory}
//                                                             timeout="auto"
//                                                             unmountOnExit
//                                                         >
//                                                             <List component="div" disablePadding sx={{ pl: 4 }}>
//                                                                 {services[serviceCategory].map((service, idx2) => (
//                                                                     <ListItemButton
//                                                                         key={idx2}
//                                                                         sx={{
//                                                                             pl: 4,
//                                                                             py: 0.5,
//                                                                         }}
//                                                                         onClick={() =>
//                                                                             handleCloseMenus(service.link)
//                                                                         }
//                                                                     >
//                                                                         <ListItemText primary={service.name} />
//                                                                     </ListItemButton>
//                                                                 ))}
//                                                             </List>
//                                                         </Collapse>
//                                                     </React.Fragment>
//                                                 ))}
//                                             </List>
//                                         </Collapse>
//                                     )}
//                                 </React.Fragment>
//                             ))}
//                         </List>
//                     </Box>
//                 </Drawer>


//             </Container>
//         </>
//     );
// };

// export default Navbar;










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

    const toggleDrawer = (open) => () => setDrawerOpen(open);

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
        'ML & AI Services': [
            { name: 'Machine Learning Development', link: '/services/ml-ai-services#machine-learning' },
            { name: 'Predictive Analytics', link: '/services/ml-ai-services#predictive-analytics' },
            { name: 'Natural Language Processing (NLP)', link: '/services/ml-ai-services#natural-language' },
            { name: 'Computer Vision Solutions', link: '/services/ml-ai-services#computer-vision' },
            { name: 'Business Intelligence (BI) & Analytics', link: '/services/ml-ai-services#business-intelligence' },
        ],
        'UX & UI Design': [
            { name: 'Prototypes', link: '/services/ux-ui-design#prototypes' },
            { name: 'Wireframe Design', link: '/services/ux-ui-design#wireframes' },
            { name: 'Application Design', link: '/services/ux-ui-design#application-design' },
            { name: 'Web Design', link: '/services/ux-ui-design#web-appication-design' },
        ],
        'Web Design & Development': [
            { name: 'Angular Development', link: '/services/web-development#angular' },
            { name: 'React JS Development', link: '/services/web-development#reactjs' },
            { name: 'Node JS Development', link: '/services/web-development#nodejs' },
            { name: 'MongoDB Development', link: '/services/web-development#mongodb' },
            { name: 'PHP Development', link: '/services/web-development#php' },
        ],
        'Mobile Application Development': [
            { name: 'Android Apps Development', link: '/services/mobile-app-development#android' },
            { name: 'IOS Apps Development', link: '/services/mobile-app-development#ios' },
            { name: 'Ionic Apps Development', link: '/services/mobile-app-development#ionic' },
            { name: 'Wearable Apps Development', link: '/services/mobile-app-development#wearable' },
        ],
        'Digital Marketing': [
            { name: 'Search Engine Optimization', link: '/services/digital-marketing-and-seo#seo' },
            { name: 'Social Media Marketing', link: '/services/digital-marketing-and-seo#smm' },
            { name: 'Social Media Optimization', link: '/services/digital-marketing-and-seo#smo' },
            { name: 'Search Engine Marketing', link: '/services/digital-marketing-and-seo#sem' },
            { name: 'Pay per click', link: '/services/digital-marketing-and-seo#ppc' },
        ],
        'SAP Consulting': [
            { name: 'ABAP Cloud', link: '/services/sap-consulting' },
            { name: 'ABAP Development Tools (ADT)', link: '/services/sap-consulting' },
            { name: 'ABAP Managed Database Procedures (AMDP)', link: '/services/sap-consulting' },
            { name: 'Application Programming Interface (API)', link: '/services/sap-consulting' },
        ],
        'IT Resource Expansion': [
            { name: 'Tailored Solutions', link: '/services/staff-augmentation' },
            { name: 'Quality Assurance', link: '/services/staff-augmentation' },
            { name: 'Seamless Integration', link: '/services/staff-augmentation' },
            { name: 'Scalability', link: '/services/staff-augmentation' },
            { name: 'Continuous Support', link: '/services/staff-augmentation' },
        ],

    }), []);


    const [openMain, setOpenMain] = useState(null); // 'OUR COMPANY' | 'SERVICES' | null
    // only one service category open at a time

    const handleMainToggle = (label) => {
        setOpenMain(prev => (prev === label ? null : label));
        setSelectedCategory(null); // Reset nested categories when switching main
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
        navigate('/');  // Navigate to home
        window.location.reload();  // Refresh the page
    };



    return (
        <Container>
            <AppBar position="static" color="transparent" elevation={0}>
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
                                <Box
                                    key={index}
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
                                        cursor: 'pointer',
                                        fontWeight: 600,
                                        fontSize: '0.875rem',
                                        fontFamily: 'Poppins, sans-serif',
                                        textTransform: 'uppercase',
                                        color: selectedMenu === item.label ? '#2B58D6E5' : 'black',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 0.5,
                                        '&:hover': {
                                            color: '#2B58D6E5',
                                        },
                                    }}
                                >
                                    {item.label} {item.subItems && <KeyboardArrowDownIcon fontSize="small" />}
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
                                        position: 'absolute', top: '100%', left: '5%',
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

                                    {/* {Object.keys(services).map((category, idx) => (
                                        <Box key={idx}>
                                            <Typography variant="subtitle1" fontWeight="bold" gutterBottom
                                                onClick={() => handleCloseMenus(services[category][0].link)}
                                                sx={{ cursor: 'pointer', backgroundColor: "#rgba(231, 238, 245, 0.01)", px: 2 }}
                                            >{category}
                                            </Typography>
                                            {services[category].map((service, idx2) => (
                                                <Typography key={idx2} variant="body1" onClick={() => handleCloseMenus(service.link)}
                                                    sx={{
                                                        py: 0.5, cursor: 'pointer', px: 4,
                                                        // '&:hover': { color: '#2B58D6E5',backgroundColor: 'lightgrey' } }}
                                                        '&:hover': { color: '#fff', backgroundColor: '#2B58D6E5' }
                                                    }}
                                                >  {service.name}
                                                </Typography>
                                            ))}
                                        </Box>
                                    ))} */}
                                    {Object.keys(services).map((category, idx) => (
                                        <Box key={idx}>
                                            <Typography
                                                variant="body2"
                                                fontSize="14px"
                                                fontWeight="500"
                                                gutterBottom
                                                onClick={() => handleCloseMenus(services[category][0].link)}
                                                sx={{
                                                    cursor: 'pointer',
                                                    backgroundColor: '#f5f6f7',
                                                    padding:"5px 10px 5px 10px",
                                                  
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


                                            {services[category].map((service, idx2) => (
                                                <Typography
                                                    key={idx2} variant="body2" onClick={() => handleCloseMenus(service.link)}
                                                    sx={{
                                                        py: 0.5, mb: 0, cursor: 'pointer', p: '6px 0px 6px 24px ', color: "#rgba(0, 0, 0, 0.8)",
                                                        '&:hover': {
                                                            color: '#fff', backgroundColor: '#2B58D6E5',
                                                        },
                                                    }}  > {service.name}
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
                    <List disablePadding>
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
                                                            {services[category].map((service, idx2) => (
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


