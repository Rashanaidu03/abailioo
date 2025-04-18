import React, { useEffect, useState } from 'react'
import HeroSection from './HeroSection'
import WhyChooseUs from './WhyChooseUs'
import Testimonial from './Testimonial'
import HoverRotateIcons from './HoverRotateIcons'
import { Box, IconButton, Modal } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close';
import popupImg from '../../Assets/Images/popupbackground.png'
import Clients from './Clients'

const Home = () => {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        setTimeout(() => {
            setOpen(true);
        }, 1000);
    }, []);

    return (
        <Box>
            {/* Main content */}
            <HeroSection />
            <HoverRotateIcons />
            <WhyChooseUs />
            <Testimonial />
            <Clients/>

            {/* Modal Popup */}
            <Modal
                open={open}
                onClose={() => setOpen(false)}
                aria-labelledby="popup-image-modal"
                aria-describedby="popup-image-description"
                closeAfterTransition
                sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
                <Box
                    position="relative"
                    bgcolor="transparent"
                    width="95%"
                    maxWidth="800px"
                    maxHeight="85vh"
                    outline="none"
                >
                    {/* Close Button */}
                    <IconButton
                        onClick={() => setOpen(false)}
                        sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                            backgroundColor: 'transparent',
                            zIndex: 1,
                            '&:hover': {
                                backgroundColor: 'transparent',
                            },
                        }}
                    >
                        <CloseIcon sx={{ color: '#ffffff' }} />
                    </IconButton>

                    {/* Popup Image */}
                    <img
                        src={popupImg}
                        alt="Popup"
                        style={{
                            width: '100%',
                            height: 'auto',
                            maxHeight: '500px',
                            display: 'block',
                            borderRadius: '8px',
                        }}
                    />
                </Box>
            </Modal>
        </Box>
    )
}

export default Home;
