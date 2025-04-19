import React, { useEffect, useRef, useState } from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import { styled } from '@mui/system';

const data = [
  {
    year: '2021–2022',
    description:
      'Starting out is always an adventure and a walk on the wild side! Started in 2012, by 2013, Versatile IT Solutions mission was to be the one-stop shop for businesses, startup till large enterprise. We began with the basics, so as to soak our feet in the industry, and month over month, year over year, kept adding to the list of services offered.',
    align: 'right',
  },
  {
    year: '2023–2024',
    description:
      "Phase two began like a rocket! We were versed with the market and its requirements. By 2014 we had 40+ stable clients who trusted us with all their tech and marketing needs. For most, we worked end-to-end, solving challenges and boosting their business. As of 2017, we are proud to claim we were a team of 50+ people. That's over a 100% growth!",
    align: 'left',
  },
  {
    year: '2025–Present',
    description:
      "Since the beginning of 2018, we've had many exciting developments at Versatile – from 2012 to 2017 till now. The team is now more proficient and efficient than ever! We are looking to continue building relationships and technical strengths with you, our esteemed customers. From a 5 people team with a vision, we are now a team of 70+ working to change the technology space!",
    align: 'right',
  },
];

// Styled components
const TimelineWrapper = styled(Box)(({ theme }) => ({
  position: 'relative',
  padding: theme.spacing(6, 2),
  margin: '0 auto',
  maxWidth: '800px',
}));

const TimelineLine = styled(Box)(({ theme, fillHeight }) => ({
  position: 'absolute',
  top: 0,
  left: 'calc(50% - 2px)',
  width: 4,
  height: '100%',
  backgroundColor: theme.palette.grey[300],
  zIndex: 1,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: 4,
    height: `${fillHeight}%`,
    backgroundColor: theme.palette.primary.main,
    transition: 'height 0.3s ease-in-out',
  },
}));

const TimelineItem = styled(Box)(({ theme, align }) => ({
  position: 'relative',
  marginBottom: theme.spacing(8),
  display: 'flex',
  flexDirection: align === 'right' ? 'row-reverse' : 'row',
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
}));

const Dot = styled(Box)(({ theme }) => ({
  width: 20,
  height: 20,
  borderRadius: '50%',
  backgroundColor: theme.palette.grey[500],
  position: 'absolute',
  left: 'calc(50% - 10px)',
  zIndex: 2,
}));

const TimelineText = styled(Box)(({ align }) => ({
  flex: 1,
  padding: '0 16px',
}));

const Timeline = ({ isSmallScreen }) => {
  const containerRef = useRef(null);
  const [fillHeight, setFillHeight] = useState(0);

  const handleScroll = () => {
    const container = containerRef.current;
    if (container) {
      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const scrolled = Math.min(Math.max((windowHeight - rect.top) / rect.height, 0), 1);
      setFillHeight(scrolled * 100);
    }
  };

  useEffect(() => {
    handleScroll(); // Initialize on mount
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <TimelineWrapper ref={containerRef}>
      <TimelineLine fillHeight={fillHeight} />
      {data.map((item, idx) => (
        <TimelineItem key={idx} align={isSmallScreen ? 'center' : item.align}>
          <Dot style={{ top: 0 }} />
          <TimelineText align={item.align}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              {item.year}
            </Typography>
            <Typography variant="body2">{item.description}</Typography>
          </TimelineText>
        </TimelineItem>
      ))}
    </TimelineWrapper>
  );
};

export default Timeline;
