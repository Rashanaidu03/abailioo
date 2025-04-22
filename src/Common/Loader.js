// import React, { useState, useEffect, useContext } from 'react';
// import { Box, CircularProgress } from '@mui/material';
// import logo from '../Assets/Images/brand-logo.svg'

// const Loader = () => {
//     const [progress, setProgress] = useState(0);

//     useEffect(() => {
//         const timer = setInterval(() => {
//             setProgress((oldProgress) => {
//                 if (oldProgress >= 100) {
//                     clearInterval(timer);
//                     return 100;
//                 }
//                 return Math.min(oldProgress + 10, 100);
//             });
//         }, 90);

//         return () => {
//             clearInterval(timer);
//         };
//     }, []);

//     return (
//         <Box sx={{
//             display: 'flex', justifyContent: 'center', alignItems: 'center',
//             height: '100vh', flexDirection: 'column', bgcolor: 'white', overflow: 'hidden'
//         }} >
//             <Box sx={{ marginTop: 0.5, width: '150px', height: '150px', display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }} >
//                 <CircularProgress variant="determinate" value={progress} size={150} thickness={1}
//                 />
//                 <Box position="absolute" top="50%" left="50%" style={{ transform: 'translate(-50%, -50%)', }} >
//                     <img loading="lazy" src={logo} width="120" height="120" />
//                 </Box>
//             </Box>
//         </Box>
//     );
// };

// export default Loader;


// import React, { useState, useEffect } from 'react';
// import { Box, Typography } from '@mui/material';
// import logo from '../Assets/Images/brand-logo.svg'

// const Loader = () => {
//     const [progress, setProgress] = useState(0);

//     useEffect(() => {
//         const timer = setInterval(() => {
//             setProgress((oldProgress) => {
//                 if (oldProgress >= 100) {
//                     clearInterval(timer);
//                     return 100;
//                 }
//                 return Math.min(oldProgress + 10, 100);
//             });
//         }, 90);

//         return () => {
//             clearInterval(timer);
//         };
//     }, []);

//     return (
//         <Box sx={{
//             display: 'flex', justifyContent: 'center', alignItems: 'center',
//             height: '100vh', flexDirection: 'column', bgcolor: 'white', overflow: 'hidden'
//         }}>
//             <Box sx={{
//                 marginTop: 0.5, display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column'
//             }}>
//                 <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
//                     <Box
//                         sx={{
//                             width: 200,
//                             height: 200,
//                             background: `url(${logo}) no-repeat center center`,
//                             backgroundSize: 'contain',
//                             filter: `grayscale(${100 - progress}%)`, // Apply grayscale effect
//                             WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 100%)', // Mask effect from bottom to top
//                             maskImage: `linear-gradient(to top, black 0%, transparent 100%)`, // Same for non-webkit browsers
//                             transition: 'filter 0.3s ease-in-out, mask-image 0.3s ease-in-out' // Smooth transition
//                         }}
//                     />
//                 </Box>
//                 <Typography
//                     variant="body1"
//                     sx={{
//                         marginTop: 2,
//                         color: 'black',
//                     }}
//                 >
//                     {progress}%
//                 </Typography>
//             </Box>
//         </Box>
//     );
// };

// export default Loader;



// ----------------

import React, { useState, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import logo from '../Assets/Images/brand-logo.svg';

const Loader = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((oldProgress) => {
                if (oldProgress >= 100) {
                    clearInterval(timer);
                    return 100;
                }
                return Math.min(oldProgress + 10, 100);
            });
        }, 90);

        return () => {
            clearInterval(timer);
        };
    }, []);

    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh',
                flexDirection: 'column',
                bgcolor: 'white',
                overflow: 'hidden',
            }}
        >
            <Box
                sx={{
                    marginTop: 0.5,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexDirection: 'column',
                }}
            >
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Box
                        sx={{
                            width: 250, height: 250, background: `url(${logo}) no-repeat center center`,
                            backgroundSize: 'contain', filter: `grayscale(${100 - progress}%)`,
                            WebkitMaskImage:
                                progress === 100
                                    ? 'none'
                                    : `linear-gradient(to top, black ${progress}%, transparent 100%)`,
                            maskImage:
                                progress === 100
                                    ? 'none'
                                    : `linear-gradient(to top, black ${progress}%, transparent 100%)`,
                            transition: 'none', // Disable transition so filter syncs with progress
                        }}
                    />

                </Box>
                <Typography variant="body1" sx={{ marginTop: 2, color: 'black', fontFamily: "'Orbitron', monospace" }}>
                    {progress}%
                </Typography>
            </Box>
        </Box>
    );
};

export default Loader;

