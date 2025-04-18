import React, { useState, useMemo } from 'react';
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
    Container,
    CircularProgress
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
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [showServices, setShowServices] = useState(false);
    const [loading, setLoading] = useState(false);

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const toggleDrawer = (open) => () => setDrawerOpen(open);

    const handleOpenCompany = (event) => setAnchorElCompany(event.currentTarget);
    const handleOpenServices = (event) => setAnchorElServices(event.currentTarget);

    const handleCloseMenus = (link) => {
        if (link) {
            setLoading(true);
            navigate(link);
            setTimeout(() => {
                setLoading(false);
            }, 1000);
        }
        setAnchorElServices(null);
        setDrawerOpen(false);
        setShowServices(false);
        setSelectedCategory(null);
    };

    const companySubItems = ['About Us', 'Board of Executives', 'Domain Expertise', 'Our Events', 'Testimonials'];

    const deskMenuItems = [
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

    const services = useMemo(() => ({
        'ML & AI Services': [
            { name: 'Machine Learning Development', link: '/services/ml-ai-services' },
            { name: 'Predictive Analytics', link: '/services/ml-ai-services' },
            { name: 'Natural Language Processing (NLP)', link: '/services/ml-ai-services' },
            { name: 'Computer Vision Solutions', link: '/services/ml-ai-services' },
            { name: 'Business Intelligence (BI) & Analytics', link: '/services/ml-ai-services' },
        ],
        'UX & UI Design': [
            { name: 'Prototypes', link: '/services/ux-ui-design' },
            { name: 'Wireframe Design', link: '/services/ux-ui-design' },
            { name: 'Application Design', link: '/services/ux-ui-design' },
            { name: 'Web Design', link: '/services/ux-ui-design' },
        ],
        'Web Design & Development': [
            { name: 'Angular Development', link: '/services/web-development' },
            { name: 'React JS Development', link: '/services/web-development' },
            { name: 'Node JS Development', link: '/services/web-development' },
            { name: 'MongoDB Development', link: '/services/web-development' },
            { name: 'PHP Development', link: '/services/web-development' },
        ],
        'Mobile Application Development': [
            { name: 'Android Apps Development', link: '/services/mobile-app-development' },
            { name: 'IOS Apps Development', link: '/services/mobile-app-development' },
            { name: 'Ionic Apps Development', link: '/services/mobile-app-development' },
        ],
        'Digital Marketing': [
            { name: 'Search Engine Optimization', link: '/services/digital-marketing' },
            { name: 'Social Media Marketing', link: '/services/digital-marketing' },
            { name: 'Social Media Optimization', link: '/services/digital-marketing' },
        ],
        'SAP Consulting': [
            { name: 'ABAP Cloud', link: '/services/sap-consulting' },
            { name: 'ABAP Development Tools (ADT)', link: '/services/sap-consulting' },
            { name: 'ABAP Managed Database Procedures (AMDP)', link: '/services/sap-consulting' },
        ],
    }), []);

    const handleServiceCategoryClick = (category) => {
        setSelectedCategory(prev => prev === category ? null : category);
    };

    return (
        <>
            <Container>
                <AppBar position="static" color="transparent" elevation={0}>
                    <Toolbar sx={{ justifyContent: 'space-between', px: '0px !important' }}>
                        <Box display="flex" alignItems="center">
                            <img src={logo} alt="abilio Logo" style={{ height: 40, marginRight: 10 }} />
                        </Box>

                        {isMobile ? (
                            <IconButton edge="end" color="inherit" onClick={toggleDrawer(true)}>
                                <MenuIcon />
                            </IconButton>
                        ) : (
                            <Box display="flex" gap={4} alignItems="center">
                                {deskMenuItems.map((item, index) => (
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
                                                setTimeout(() => handleCloseMenus(), 30000);
                                            }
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
                                        }}
                                        role="button"
                                        aria-haspopup="true"
                                        aria-expanded={selectedMenu === item.label ? 'true' : 'false'}
                                        aria-controls={`menu-${item.label}`}
                                    >
                                        {item.label}
                                        {item.subItems && <KeyboardArrowDownIcon fontSize="small" />}
                                    </Box>
                                ))}
                            </Box>
                        )}
                    </Toolbar>
                </AppBar>

                <Menu anchorEl={anchorElCompany} open={Boolean(anchorElCompany)} onClose={() => handleCloseMenus()}>
                    {companySubItems.map((label, index) => (
                        <MenuItem key={index} onClick={() => handleCloseMenus(`/company/${label.toLowerCase().replace(/\s+/g, '-')}`)}>
                            {label}
                        </MenuItem>
                    ))}
                </Menu>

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
                        {Object.keys(services).map((category, idx) => (
                            <Box key={idx}>
                                <Typography variant="subtitle2" fontWeight="bold" gutterBottom onClick={() => handleCloseMenus(services[category][0].link)}>
                                    {category}
                                </Typography>
                                {services[category].map((service, idx2) => (
                                    <MenuItem key={idx2} onClick={() => handleCloseMenus(service.link)}>
                                        {service.name}
                                    </MenuItem>
                                ))}
                            </Box>
                        ))}
                    </Box>
                </Menu>
                <Drawer anchor="top" open={drawerOpen} onClose={toggleDrawer(false)} onKeyDown={(e) => e.key === 'Escape' && setDrawerOpen(false)}>
                    <Box sx={{ width: '100%' }} role="presentation" onClick={toggleDrawer(false)} onKeyDown={toggleDrawer(false)}>
                        <List>
                            {deskMenuItems.map((item, index) => (
                                <React.Fragment key={index}>
                                    <ListItemButton
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            if (item.label === 'SERVICES') {
                                                setShowServices(prev => !prev);
                                                setSelectedCategory(null);
                                            } else {
                                                handleCloseMenus(`/${item.label.toLowerCase().replace(/\s+/g, '-')}`);
                                            }
                                        }}
                                        sx={{
                                            fontWeight: 600,
                                            fontSize: '0.875rem',
                                            fontFamily: 'Poppins, sans-serif',
                                            textTransform: 'uppercase',
                                            color: 'black',
                                            '&:hover': {
                                                color: '#2B58D6E5',
                                            },
                                        }}
                                    >
                                        <ListItemText primary={item.label} />
                                    </ListItemButton>

                                    {item.label === 'SERVICES' && (
                                        <Collapse in={showServices} timeout="auto" unmountOnExit>
                                            <List component="div" disablePadding sx={{ pl: 2 }}>
                                                {Object.keys(services).map((serviceCategory, idx) => (
                                                    <React.Fragment key={idx}>
                                                        <ListItemButton
                                                            sx={{ pl: 2 }}
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                handleServiceCategoryClick(serviceCategory);
                                                            }}
                                                        >
                                                            <ListItemText primary={serviceCategory} />
                                                        </ListItemButton>

                                                        <Collapse in={selectedCategory === serviceCategory} timeout="auto" unmountOnExit>
                                                            <List component="div" disablePadding sx={{ pl: 4 }}>
                                                                {services[serviceCategory].map((service, idx2) => (
                                                                    <ListItemButton
                                                                        key={idx2}
                                                                        sx={{ pl: 4 }}
                                                                        onClick={() =>
                                                                            handleCloseMenus(service.link)
                                                                        }
                                                                    >
                                                                        <ListItemText primary={service.name} />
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
        </>
    );
};

export default Navbar;
