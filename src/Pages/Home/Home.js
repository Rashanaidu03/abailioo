// import React, { useEffect, useState } from 'react';
// import HeroSection from './HeroSection';
// import WhyChooseUs from './WhyChooseUs';
// import Testimonial from './Testimonial';
// import HoverRotateIcons from './HoverRotateIcons';
// import { Box, IconButton, Modal } from '@mui/material';
// import CloseIcon from '@mui/icons-material/Close';
// import popupImg from '../../Assets/Images/popupbackground.png';
// import Clients from './Clients';
// import ContactForm from '../../Common/ContactForm';
// // import ContactForm from './ContactForm'

// const Home = () => {
//     const [open, setOpen] = useState(false);
//     const [showPopupImage, setShowPopupImage] = useState(false);
//     const [isInitialized, setIsInitialized] = useState(false);

//     useEffect(() => {
//         const hasVisited = localStorage.getItem('hasVisited');

//         if (!hasVisited) {
//             setShowPopupImage(true);
//             localStorage.setItem('hasVisited', 'true');
//         } else {
//             setShowPopupImage(false);
//         }

//         setTimeout(() => {
//             setOpen(true);
//             setIsInitialized(true);
//         }, 500);
//     }, []);

//     return (
//         <Box>
//             <HeroSection />
//             <HoverRotateIcons />
//             <WhyChooseUs />
//             <Testimonial />
//             <Clients />

//             <Modal
//                 open={open}
//                 onClose={() => setOpen(false)}
//                 aria-labelledby="popup-modal"
//                 aria-describedby="popup-modal-description"
//                 closeAfterTransition
//                 sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
//             >
//                 <Box
//                     position="relative"
//                     bgcolor="transparent"
//                     width="95%"
//                     maxWidth="800px"
//                     maxHeight="85vh"
//                     outline="none"
//                     p={2}
//                 >
//                     <IconButton
//                         disableRipple
//                         disableFocusRipple
//                         onClick={() => setOpen(false)}
//                         sx={{
//                             position: 'absolute',
//                             top: showPopupImage ? 8 : 65,
//                             right: showPopupImage ? 8 : 90,
//                             backgroundColor: 'transparent',
//                             zIndex: 1,
//                             '&:hover': {
//                                 backgroundColor: 'transparent',
//                             },
//                         }}
//                     >
//                         <CloseIcon sx={{ color: showPopupImage ? '#ffffff' : "#000000" }} />
//                     </IconButton>

//                     {isInitialized && (
//                         showPopupImage ? (
//                             <img
//                                 loading="lazy"
//                                 src={popupImg}
//                                 alt="Popup"
//                                 style={{
//                                     width: '100%',
//                                     height: 'auto',
//                                     maxHeight: '500px',
//                                     display: 'block',
//                                     borderRadius: '8px',
//                                 }}
//                             />
//                         ) : (
//                             <ContactForm />
//                         )
//                     )}
//                 </Box>
//             </Modal>
//         </Box>
//     );
// };

// export default Home;



import React, { useEffect, useState } from 'react';
import HeroSection from './HeroSection';
import WhyChooseUs from './WhyChooseUs';
import Testimonial from './Testimonial';
import HoverRotateIcons from './HoverRotateIcons';
import { Box, IconButton, Modal } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import popupImg from '../../Assets/Images/popupbackground.png';
import Clients from './Clients';
import ContactForm from '../../Common/ContactForm';
import useResponsive from '../../Hooks/useResponsive';
import NavbarInfo from '../../Components/NavbarInfo';
import Navbar from '../../Components/Navbar';
import Footer from '../../Components/Footer';

const Home = () => {
    const [open, setOpen] = useState(false);
    const [showImagePopup, setShowImagePopup] = useState(false);
    const {isSmallScreen} = useResponsive()

    useEffect(() => {
        const hasVisited = localStorage.getItem('hasVisited');

        if (!hasVisited) {
            setShowImagePopup(true);
            localStorage.setItem('hasVisited', 'true');
        }

        const timer = setTimeout(() => setOpen(true), 500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <Box>
             <Box sx={{ position: "sticky", top: 0, zIndex: 9999, backgroundColor: "#FFFFFF" }}>
                <NavbarInfo />
                <Navbar />
            </Box>
            <HeroSection />
            <HoverRotateIcons />
            <WhyChooseUs />
            <Testimonial />
            <Clients />
            <Footer />

            <Modal open={open} onClose={() => setOpen(false)} closeAfterTransition
                aria-labelledby="popup-modal" aria-describedby="popup-modal-description"
                sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center',marginTop:"40px" }}
            >
                <Box position="relative" bgcolor="transparent" width="95%"
                    maxWidth="800px" maxHeight="85vh" outline="none" p={2}
                >
                    <IconButton onClick={() => setOpen(false)}
                        sx={{
                              position: 'absolute', top: showImagePopup ? "100px" : 65 , 
                               right: showImagePopup ? 8 : isSmallScreen ? '25px': 90,
                            backgroundColor: 'transparent', zIndex: 1,
                            '&:hover': {  backgroundColor: 'transparent',  },
                        }}   ><CloseIcon sx={{ color: showImagePopup ? '#ffffff' : '#000000' }} />
                    </IconButton>

                    {showImagePopup ? (
                        <img loading="lazy" src={popupImg} alt="Popup"
                            style={{
                                width: '100%',  height: 'auto', maxHeight: '500px',
                                display: 'block', borderRadius: '8px',
                            }}
                        />
                    ) : (
                        <ContactForm />
                    )}
                </Box>
            </Modal>
        </Box>
    );
};

export default Home;
