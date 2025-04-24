import React, { useState, useEffect, useRef } from "react";
import { Grid, Typography, Box,Container } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import RepeatIcon from "@mui/icons-material/Repeat";

const stats = [
    { icon: <CheckCircleOutlineIcon sx={{ fontSize: 70 }} />, number: 300, text: "WORK COMPLETED" },
    { icon: <EmojiEventsIcon sx={{ fontSize: 70 }} />, number: 250, text: "HAPPY CUSTOMERS" },
    { icon: <RepeatIcon sx={{ fontSize: 70 }} />, number: 100, text: "REPEAT CUSTOMERS" },
];

const Achievements = () => {
    const [counts, setCounts] = useState(stats.map(() => 0)); // Initialize all counts to 0
    const sectionRef = useRef(null);
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const [entry] = entries;
                if (entry.isIntersecting && !hasAnimated) {
                    setHasAnimated(true);
                    startCounting();
                }
            },
            { threshold: 0.5 } // Trigger animation when 50% of section is visible
        );

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, [hasAnimated]);

    const startCounting = () => {
        stats.forEach((item, index) => {
            let count = 0;
            const increment = Math.ceil(item.number / 100); // Smooth increment
            const interval = setInterval(() => {
                count += increment;
                setCounts((prevCounts) => {
                    const newCounts = [...prevCounts];
                    newCounts[index] = Math.min(count, item.number);
                    return newCounts;
                });

                if (count >= item.number) clearInterval(interval);
            }, 20); // Updates every 20ms for smooth animation
        });
    };

    return (
        <Box sx={{ backgroundColor: "primary.main", py: 5 ,my:3 }} ref={sectionRef}>
            <Container>

                <Grid container spacing={3} justifyContent="center">
                    {stats.map((item, index) => (
                        <Grid item xs={12} sm={4} key={index} sx={{ textAlign: "center" }}>
                            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1, color:'white' }}>
                                {item.icon}
                                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                                    <Typography variant="h4" color="white">
                                        {counts[index]}
                                    </Typography>
                                    <Typography variant="body2" color="white" sx={{ textTransform: "uppercase" }}>
                                        + {item.text}
                                    </Typography>
                                </Box>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default Achievements;

 