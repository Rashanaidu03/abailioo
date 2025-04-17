import React, { useState } from 'react';
import {
    AppBar,
    Toolbar,
    IconButton,
    Drawer,
    List,
    ListItemText,
    ListItemButton,
    Box,
    Menu,
    MenuItem,
    useTheme,
    useMediaQuery,
    Typography,
    Collapse,
    Container
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import logo from '../Assets/Images/brand-logo.svg';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [anchorElCompany, setAnchorElCompany] = useState(null);
    const [anchorElServices, setAnchorElServices] = useState(null);
    const [selectedMenu, setSelectedMenu] = useState('HOME');

    const [servicesDrawerOpen, setServicesDrawerOpen] = useState(false);
    const [companyDrawerOpen, setCompanyDrawerOpen] = useState(false);

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const toggleDrawer = (open) => () => setDrawerOpen(open);

    const handleOpenCompany = (event) => setAnchorElCompany(event.currentTarget);
    const handleOpenServices = (event) => setAnchorElServices(event.currentTarget);

    // Handle menu close and navigation
    const handleCloseMenus = (link) => {
        if (link) {
            navigate(link); // Ensure link is always a valid string
        }
        setAnchorElCompany(null);
        setAnchorElServices(null);
    };

    const companySubItems = ['About Us', 'Board of Executives', 'Domain Expertise', 'Our Events', 'Testimonials'];

    const menuItems = [
        { label: 'HOME' },
        {
            label: 'OUR COMPANY',
            subItems: companySubItems,
            onClick: handleOpenCompany,
        },
        {
            label: 'SERVICES',
            subItems: ['ML & AI Services'],
            onClick: handleOpenServices,
        },
        { label: 'CLIENTS' },
        { label: 'PORTFOLIO' },
        { label: 'BLOG' },
        { label: 'CONTACT US' },
    ];

    return (
        <>
            <link
                href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap"
                rel="stylesheet"
            />
            <Container>
                <AppBar position="static" color="transparent" elevation={0}>
                    <Toolbar sx={{ justifyContent: 'space-between', px:'0px !important' }}>
                        <Box display="flex" alignItems="center">
                            <img src={logo} alt="abilio Logo" style={{ height: 40, marginRight: 10 }} />
                        </Box>

                        {isMobile ? (
                            <IconButton edge="end" color="inherit" onClick={toggleDrawer(true)}>
                                <MenuIcon />
                            </IconButton>
                        ) : (
                            <Box display="flex" gap={4} alignItems="center">
                                {menuItems.map((item, index) => (
                                    <Box
                                        key={index}
                                        onMouseEnter={(e) => {
                                            setSelectedMenu(item.label);
                                            if (item.label === 'OUR COMPANY') {
                                                handleOpenCompany(e);
                                            } else if (item.label === 'SERVICES') {
                                                handleOpenServices(e);
                                            } else {
                                                handleCloseMenus(); // Ensure to call handleCloseMenus with a default action
                                            }
                                        }}
                                        onMouseLeave={() => {
                                            if (item.label === 'OUR COMPANY' || item.label === 'SERVICES') {
                                                setTimeout(() => handleCloseMenus(), 30000); // Ensuring proper menu close
                                            }
                                        }}
                                        sx={{
                                            cursor: 'pointer',
                                            fontWeight: 600,
                                            fontSize: '0.875rem',
                                            fontFamily: 'Poppins, sans-serif',
                                            textTransform: 'uppercase',
                                            color: selectedMenu === item.label ? '#00baff' : 'black',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 0.5,
                                        }}
                                    >
                                        {item.label}
                                        {item.subItems && <KeyboardArrowDownIcon fontSize="small" />}
                                    </Box>
                                ))}
                            </Box>
                        )}
                    </Toolbar>
                </AppBar>

                {/* Desktop: OUR COMPANY submenu */}
                <Menu anchorEl={anchorElCompany} open={Boolean(anchorElCompany)} onClose={() => handleCloseMenus()}>
                    {companySubItems.map((label, index) => (
                        <MenuItem key={index} onClick={() => handleCloseMenus(`/company/${label.toLowerCase().replace(/\s+/g, '-')}`)}>
                            {label}
                        </MenuItem>
                    ))}
                </Menu>

                {/* Desktop: SERVICES submenu */}
                <Menu
                    anchorEl={anchorElServices}
                    open={Boolean(anchorElServices)}
                    onClose={() => handleCloseMenus()}
                    MenuListProps={{ onMouseLeave: handleCloseMenus }}
                    PaperProps={{
                        sx: {
                            width: 'auto',
                            minWidth: 900,
                            padding: 3,
                            mt: 3,
                        },
                    }}
                >
                    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4 }}>
                        <Box>
                            <Typography variant="subtitle2" fontWeight="bold" gutterBottom onClick={() => handleCloseMenus("/services/ml-ai-services")}>
                                ML & AI Services
                            </Typography>
                            {['Machine Learning Development', 'Predictive Analytics', 'Natural Language Processing (NLP)', 'Computer Vision Solutions', 'Business Intelligence (BI) & Analytics'].map((service, idx) => (
                                <MenuItem key={idx} onClick={() => handleCloseMenus("/services/ml-ai-services")}>
                                    {service}
                                </MenuItem>
                            ))}
                        </Box>
                        <Box>
                            <Typography variant="subtitle2" fontWeight="bold" gutterBottom onClick={() => handleCloseMenus("/services/ux-ui-design")}>
                                UX & UI Design
                            </Typography>
                            {['Prototypes', 'Wireframe Design', 'Application Design', 'Web Design'].map((service, idx) => (
                                <MenuItem key={idx} onClick={() => handleCloseMenus("/services/ux-ui-design")}>
                                    {service}
                                </MenuItem>
                            ))}
                        </Box>
                        <Box>
                            <Typography variant="subtitle2" fontWeight="bold" gutterBottom onClick={() => handleCloseMenus("/services/web-development")}>
                                Web Design & Development
                            </Typography>
                            {['Angular Development', 'React JS Development', 'Node JS Development', 'MongoDB Development', 'PHP Development'].map((service, idx) => (
                                <MenuItem key={idx} onClick={() => handleCloseMenus("/services/web-development")}>
                                    {service}
                                </MenuItem>
                            ))}
                        </Box>
                        <Box>
                            <Typography variant="subtitle2" fontWeight="bold" gutterBottom onClick={() => handleCloseMenus("/services/mobile-app-development")}>
                                Mobile Application Development
                            </Typography>
                            {['Android Apps Development', 'IOS Apps Development', 'Ionic Apps Development'].map((service, idx) => (
                                <MenuItem key={idx} onClick={() => handleCloseMenus("/services/mobile-app-development")}>
                                    {service}
                                </MenuItem>
                            ))}
                        </Box>
                        <Box>
                            <Typography variant="subtitle2" fontWeight="bold" gutterBottom onClick={() => handleCloseMenus("/services/digital-marketing-and-seo")}>
                                Digital Marketing
                            </Typography>
                            {['Search Engine Optimization', 'Social Media Marketing', 'Social Media Optimization'].map((service, idx) => (
                                <MenuItem key={idx} onClick={() => handleCloseMenus("/services/digital-marketing-and-seo")}>
                                    {service}
                                </MenuItem>
                            ))}
                        </Box>
                        <Box>
                            <Typography variant="subtitle2" fontWeight="bold" gutterBottom onClick={() => handleCloseMenus("/services/sap-consulting")}>
                                SAP Consulting
                            </Typography>
                            {['ABAP Cloud', 'ABAP Development Tools (ADT)', 'ABAP Managed Database Procedures (AMDP)'].map((service, idx) => (
                                <MenuItem key={idx} onClick={() => handleCloseMenus("/services/sap-consulting")}>
                                    {service}
                                </MenuItem>
                            ))}
                        </Box>
                    </Box>
                </Menu>

                {/* Mobile Drawer */}
                <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
                    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)} onKeyDown={toggleDrawer(false)}>
                        <List>
                            {menuItems.map((item, index) => (
                                <React.Fragment key={index}>
                                    <ListItemButton
                                        onClick={(e) => {
                                            setSelectedMenu(item.label);
                                            if (item.label === 'OUR COMPANY') {
                                                setCompanyDrawerOpen((prev) => !prev);
                                                setServicesDrawerOpen(false);
                                            } else if (item.label === 'SERVICES') {
                                                setServicesDrawerOpen((prev) => !prev);
                                                setCompanyDrawerOpen(false);
                                            } else {
                                                setCompanyDrawerOpen(false);
                                                setServicesDrawerOpen(false);
                                            }
                                        }}
                                        sx={{
                                            fontWeight: 600,
                                            fontSize: '0.875rem',
                                            fontFamily: 'Poppins, sans-serif',
                                            textTransform: 'uppercase',
                                            color: selectedMenu === item.label ? '#00baff' : 'black',
                                            '&:hover': {
                                                color: '#00baff',
                                            },
                                        }}
                                    >
                                        <ListItemText primary={item.label} />
                                    </ListItemButton>

                                    {/* Mobile: OUR COMPANY submenu */}
                                    {item.label === 'OUR COMPANY' && (
                                        <Collapse in={companyDrawerOpen} timeout="auto" unmountOnExit>
                                            <List component="div" disablePadding sx={{ pl: 2 }}>
                                                {companySubItems.map((label, idx) => (
                                                    <ListItemButton key={idx} sx={{ pl: 2 }}>
                                                        <ListItemText primary={label} />
                                                    </ListItemButton>
                                                ))}
                                            </List>
                                        </Collapse>
                                    )}

                                    {/* Mobile: SERVICES submenu */}
                                    {item.label === 'SERVICES' && (
                                        <Collapse in={servicesDrawerOpen} timeout="auto" unmountOnExit>
                                            <List component="div" disablePadding sx={{ pl: 2 }}>
                                                {['Machine Learning Development', 'Predictive Analytics', 'Natural Language Processing (NLP)', 'Computer Vision Solutions', 'Business Intelligence (BI) & Analytics', 'Web Design', 'React JS Development'].map((service, idx) => (
                                                    <ListItemButton key={idx} sx={{ pl: 2 }}>
                                                        <ListItemText primary={service} />
                                                    </ListItemButton>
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
        </>
    );
};

export default Navbar;
