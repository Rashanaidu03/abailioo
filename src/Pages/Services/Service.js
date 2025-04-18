import { Box, Typography, Paper, Container, useTheme } from '@mui/material';
import React, { useRef, useState, useEffect } from 'react';
import Data from '../../Json/Data';
import { useLocation } from 'react-router-dom';
import useResponsive from '../../Hooks/useResponsive';
import process from '../../Json/Process';

const Service = () => {
    const { isSmallScreen } = useResponsive();
    const containerRef = useRef(null);
    const dotRefs = useRef([]);
    const theme = useTheme();
    const location = useLocation();

    const [fillHeight, setFillHeight] = useState(0);

    const filterData = Data.filter((val) => val.slugName === location.pathname);
    const filteredProcess = process.filter((val) => val.slugName === location.pathname);

    const handleScroll = () => {
        const container = containerRef.current;
        if (container) {
            const rect = container.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const containerHeight = container.offsetHeight;

            const scrollY = window.scrollY;
            const containerTop = container.offsetTop;
            const scrollProgress = (scrollY + windowHeight - containerTop) / (containerHeight + windowHeight);

            const clampedProgress = Math.min(Math.max(scrollProgress, 0), 1);
            setFillHeight(clampedProgress * 90);
        }
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <Container>
            <Box sx={{ paddingY: 3 }}>
                {filterData.length > 0 ? (
                    filterData.map((item, index) => {
                        const isOdd = (index + 1) % 2 !== 0;

                        return (
                            <Paper
                                key={index}
                                sx={{
                                    padding: 2,
                                    marginBottom: 3,
                                    display: 'flex',
                                    flexDirection: isOdd ? 'row-reverse' : 'row',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}
                            >
                                {item.image && <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                                    <img src={item.image} width="80%" alt="Service" draggable={false} />
                                </Box>}
                                <Box sx={{ flex: 1.1, paddingLeft: 2 }}>
                                    <Typography
                                        variant="h5"
                                        sx={{
                                            fontWeight: 'bold',
                                            lineHeight: 1.5,
                                            fontSize: '27px',
                                            mb: 1,
                                            '&::after': {
                                                content: '""',
                                                display: 'block',
                                                width: '100px',
                                                borderBottom: '3px solid #FF8900',
                                                marginBottom: '-3px'
                                            },
                                            textDecoration: 'none'
                                        }}
                                    >
                                        {item.title}
                                    </Typography>
                                    {item.paragraphs.map((para, idx) => (
                                        <div
                                            key={idx}
                                            style={{ paddingLeft: '0px' }}
                                            dangerouslySetInnerHTML={{ __html: para }}
                                        />
                                    ))}
                                </Box>
                            </Paper>
                        );
                    })
                ) : (
                    <Typography variant="h6" color="textSecondary">
                        No content found for this service.
                    </Typography>
                )}
            </Box>

            {filteredProcess.length > 0 && (
                <Box>
                    <Box
                        ref={containerRef}
                        sx={{
                            px: isSmallScreen ? 2 : 6,
                            py: 6,
                            position: 'relative',
                            minHeight: '200px',
                        }}
                    >
                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 'bold',
                                mb: 6,
                                fontSize: isSmallScreen ? '24px' : '36px',
                            }}
                        >
                            <span
                                style={{
                                    textDecoration: 'underline',
                                    textDecorationColor: '#FF8900',
                                    textDecorationThickness: '3px',
                                    textUnderlineOffset: '7px',
                                }}
                            >
                                Our
                            </span>{' '}
                            Process
                        </Typography>

                        {/* Gray Base Line */}
                        <Box
                            sx={{
                                position: 'absolute',
                                left: isSmallScreen ? '20px' : 'calc(50% - 2px)',
                                top: 120,
                                height: 'calc(81% - 60px)',
                                width: '6px',
                                backgroundColor: theme.palette.grey[300],
                                zIndex: 1,
                            }}
                        />

                        {/* Blue Fill Line */}
                        <Box
                            sx={{
                                position: 'absolute',
                                left: isSmallScreen ? '20px' : 'calc(50% - 1px)',
                                top: 120,
                                height: `calc(${fillHeight}% - 40px)`,
                                overflow: 'hidden',
                                width: '6px',
                                backgroundColor: theme.palette.primary.main,
                                zIndex: 2,
                                transition: 'height 0.3s ease-out',
                            }}
                        />

                        {filteredProcess.map((item, index) => {
                            const isLeft = index % 2 === 1;

                            const dotTop = dotRefs.current[index]?.getBoundingClientRect().top ?? 0;
                            const containerTop = containerRef.current?.getBoundingClientRect().top ?? 0;
                            const containerHeight = containerRef.current?.offsetHeight ?? 0;

                            const relativeDotTop = dotTop - containerTop;
                            const currentFillHeight = (fillHeight / 100) * containerHeight;
                            const isDotFilled = currentFillHeight >= relativeDotTop;

                            return (
                                <Box
                                    key={index}
                                    sx={{
                                        display: 'flex',
                                        flexDirection: isSmallScreen ? 'column' : isLeft ? 'row-reverse' : 'row',
                                        alignItems: 'flex-start',
                                        justifyContent: 'center',
                                        mb: 10,
                                        position: 'relative',
                                        zIndex: 2,
                                    }}
                                >
                                    {/* DOT */}
                                    <Box
                                        ref={(el) => (dotRefs.current[index] = el)}
                                        sx={{
                                            position: 'absolute',
                                            zIndex: 3,
                                            top: 0,
                                            left: isSmallScreen ? '-5px' : 'calc(50% - 10px)',
                                            width: 24,
                                            height: 24,
                                            borderRadius: '50%',
                                            backgroundColor: isDotFilled ? theme.palette.primary.main : theme.palette.grey[500],
                                        }}
                                    />

                                    {/* Icon */}
                                    <Box
                                        sx={{
                                            textAlign: isLeft ? "left" : 'right',
                                            px: isSmallScreen ? 2 : 6,
                                            pt: 1,
                                            flex: 1,
                                        }}
                                    >
                                        <img src={item.icon} height={100} width={100} alt="icon" />
                                    </Box>

                                    {/* Text Content */}
                                    <Box
                                        sx={{
                                            flex: 1,
                                            whiteSpace: 'pre-line',
                                            px: isSmallScreen ? 2 : 6,
                                        }}
                                    >
                                        <Typography variant="h5" sx={{ mb: 1 }}>
                                            {item.title}
                                        </Typography>
                                        <Box
                                            dangerouslySetInnerHTML={{ __html: item.content }}
                                            sx={{
                                                fontSize: '15px',
                                                color: '#444',
                                            }}
                                        />
                                    </Box>
                                </Box>
                            );
                        })}
                    </Box>
                </Box>
            )}
        </Container>
    );
};

export default Service;
