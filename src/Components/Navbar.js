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

const Navbar = () => {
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
    const handleCloseMenus = () => {
        setAnchorElCompany(null);
        setAnchorElServices(null);
    };

    const companySubItems = ['About Us', 'Board of Executives', 'Domain Expertise', 'Our Events', 'Testimonials'];

    const menuItems = [
        { label: 'HOME' },
        {
            label: 'OUR COMPANY',
            subItems: companySubItems,
            onClick: handleOpenCompany
        },
        {
            label: 'SERVICES',
            subItems: ['ML & AI Services'],
            onClick: handleOpenServices
        },
        { label: 'CLIENTS' },
        { label: 'PORTFOLIO' },
        { label: 'BLOG' },
        { label: 'CONTACT US' }
    ];

    return (
        <>
            <link
                href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap"
                rel="stylesheet"
            />

            <Container>
                <AppBar position="static" color="transparent" elevation={0}>
                    <Toolbar sx={{ justifyContent: 'space-between' }}>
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
                                                handleCloseMenus();
                                            }
                                        }}
                                        onMouseLeave={() => {
                                            if (item.label === 'OUR COMPANY' || item.label === 'SERVICES') {
                                                setTimeout(handleCloseMenus, 30000);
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
                                            gap: 0.5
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
                <Menu anchorEl={anchorElCompany} open={Boolean(anchorElCompany)} onClose={handleCloseMenus}>
                    {companySubItems.map((label, index) => (
                        <MenuItem key={index} onClick={handleCloseMenus}>
                            {label}
                        </MenuItem>
                    ))}
                </Menu>

                {/* Desktop: SERVICES submenu */}
                <Menu
                    anchorEl={anchorElServices}
                    open={Boolean(anchorElServices)}
                    onClose={handleCloseMenus}
                    MenuListProps={{ onMouseLeave: handleCloseMenus }}
                    PaperProps={{
                        sx: {
                            width: 'auto',
                            minWidth: 900,
                            padding: 3,
                            mt: 3
                        }
                    }}
                >
                    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4 }}>
                        <Box>
                            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                                ML & AI Services
                            </Typography>
                            <MenuItem onClick={handleCloseMenus}>Machine Learning Development</MenuItem>
                            <MenuItem onClick={handleCloseMenus}>Predictive Analytics</MenuItem>
                            <MenuItem onClick={handleCloseMenus}>Natural Language Processing (NLP)</MenuItem>
                            <MenuItem onClick={handleCloseMenus}>Computer Vision Solutions</MenuItem>
                            <MenuItem onClick={handleCloseMenus}>Business Intelligence (BI) & Analytics</MenuItem>
                        </Box>
                        <Box>
                            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                                UX & UI Design
                            </Typography>
                            <MenuItem onClick={handleCloseMenus}>Prototypes</MenuItem>
                            <MenuItem onClick={handleCloseMenus}>Wireframe Design</MenuItem>
                            <MenuItem onClick={handleCloseMenus}>Application Design</MenuItem>
                            <MenuItem onClick={handleCloseMenus}>Web Design</MenuItem>
                        </Box>
                        <Box>
                            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                                Web Design & Development
                            </Typography>
                            <MenuItem onClick={handleCloseMenus}>Angular Development</MenuItem>
                            <MenuItem onClick={handleCloseMenus}>React JS Development</MenuItem>
                            <MenuItem onClick={handleCloseMenus}>Node JS Development</MenuItem>
                            <MenuItem onClick={handleCloseMenus}>MongoDB Development</MenuItem>
                            <MenuItem onClick={handleCloseMenus}>PHP Development</MenuItem>
                        </Box>
                        <Box>
                            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                                Mobile Application Development
                            </Typography>
                            <MenuItem onClick={handleCloseMenus}>Android Apps Development</MenuItem>
                            <MenuItem onClick={handleCloseMenus}>IOS Apps Development</MenuItem>
                            <MenuItem onClick={handleCloseMenus}>Ionic Apps Development</MenuItem>
                        </Box>
                        <Box>
                            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                                Digital Marketing
                            </Typography>
                            <MenuItem onClick={handleCloseMenus}>Search Engine Optimization</MenuItem>
                            <MenuItem onClick={handleCloseMenus}>Social Media Marketing</MenuItem>
                            <MenuItem onClick={handleCloseMenus}>Social Media Optimization</MenuItem>
                        </Box>
                        <Box>
                            <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                                SAP Consulting
                            </Typography>
                            <MenuItem onClick={handleCloseMenus}>ABAP Cloud</MenuItem>
                            <MenuItem onClick={handleCloseMenus}>ABAP Development Tools (ADT)</MenuItem>
                            <MenuItem onClick={handleCloseMenus}>ABAP Managed Database Procedures (AMDP)</MenuItem>
                        </Box>
                    </Box>
                </Menu>

                {/* Mobile Drawer */}
                <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
                    <Box
                        sx={{ width: 250 }}
                        role="presentation"
                        onClick={toggleDrawer(false)}
                        onKeyDown={toggleDrawer(false)}
                    >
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
                                                color: '#00baff'
                                            }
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
                                                <ListItemButton sx={{ pl: 2 }}>
                                                    <ListItemText primary="Machine Learning Development" />
                                                </ListItemButton>
                                                <ListItemButton sx={{ pl: 2 }}>
                                                    <ListItemText primary="Predictive Analytics" />
                                                </ListItemButton>
                                                <ListItemButton sx={{ pl: 2 }}>
                                                    <ListItemText primary="Natural Language Processing (NLP)" />
                                                </ListItemButton>
                                                <ListItemButton sx={{ pl: 2 }}>
                                                    <ListItemText primary="Computer Vision Solutions" />
                                                </ListItemButton>
                                                <ListItemButton sx={{ pl: 2 }}>
                                                    <ListItemText primary="Business Intelligence (BI) & Analytics" />
                                                </ListItemButton>
                                                <ListItemButton sx={{ pl: 2 }}>
                                                    <ListItemText primary="Web Design" />
                                                </ListItemButton>
                                                <ListItemButton sx={{ pl: 2 }}>
                                                    <ListItemText primary="React JS Development" />
                                                </ListItemButton>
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
