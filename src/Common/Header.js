import { Box, Container, Typography } from '@mui/material'
import React from 'react'


const Header = ({ backgroundColor, backgroundImage, title, description }) => {
    const isGradient = backgroundColor.startsWith('linear') || backgroundColor.startsWith('radial');

    const backgroundStyle = isGradient
        ? `${backgroundColor}, url(${backgroundImage})`
        : `linear-gradient(${backgroundColor}, ${backgroundColor}), url(${backgroundImage})`;

    return (
        <Box
            sx={{
                backgroundImage: backgroundStyle,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '300px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'start',
                // paddingLeft: '40px',
            }}
        >
            <Container>
            <Typography variant='h3' fontWeight={700} color='#ffffff'>
                {title}
            </Typography>
            <Typography variant='subtitle1' fontWeight={500} color='#ffffff' mt={1}>
                {description}
            </Typography>
            </Container>
        </Box>
    );
};


export default Header