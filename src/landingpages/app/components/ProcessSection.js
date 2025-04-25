import React from "react";
import { Box, Typography } from "@mui/material";
import processImage from "../assets/ourprocess.jpg";

const steps = [
    { number: "01", title: "Client Meeting", description: "We sit with clients to understand their business model, requirements, and goals for the application. This helps us align our strategy with their expectations." },
    { number: "02", title: "Strategy and Prototypes", description: "Our team carefully analyzes the requirements and prepares a prototype, outlining the complete design and development process before execution. This ensures clarity and alignment." },
    { number: "03", title: "Development & Execution", description: "Once the prototype is approved, our developers begin coding, followed by rigorous testing and iterative improvements to ensure high-quality performance." },
    { number: "04", title: "Deployment & Support", description: "After development, we deploy the application on the required platforms and provide ongoing support, updates, and maintenance to keep it running smoothly." },
    { number: "05", title: "User Training & Documentation", description: "We offer training sessions for clients and end-users, along with detailed documentation to help them effectively use and manage the application post-launch." },
    { number: "06", title: "Continuous Monitoring & Updates", description: "Our team continuously monitors the application, addressing any performance issues, security patches, or enhancements to ensure long-term efficiency and reliability." },
];

const ProcessSection = () => {
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                position: "relative",
                height: "auto",
                marginTop:6
            }}
        >
            {/* Header Section */}
            <Box sx={{ maxWidth: "800px", padding: "2rem" }}>
                <Typography variant="h4" color="primary.main" fontWeight="600" mb={2}>
                    Our Process
                </Typography>
                <Typography variant="body1" fontSize="18px">
                    We follow a structured approach to ensure a smooth and efficient development process, delivering high-quality solutions tailored to our clients' needs.
                </Typography>
            </Box>

            <Box
                sx={{
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    width: "100%",
                }}
            >
                {/* Left Section */}
                <Box
                    sx={{
                        width: { xs: "100%", md: "40%" },
                        background: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "2rem",
                        height: { xs: "auto", md: "100vh" },
                        position: { xs: "relative", md: "sticky" },
                        top: { xs: "auto", md: "60px" },
                    }}
                >
                    <Box
                        sx={{
                            width: "100%",
                            display: "flex",
                            height:'100%',
                            justifyContent: "center",
                        }}
                    >
                        <img loading='lazy' 
                            src={processImage}
                            alt="Process"
                            style={{
                                width: "90%",
                                maxWidth: "450px",
                                objectFit: "contain",
                            }}
                        />
                    </Box>
                </Box>

                {/* Right Section */}
                <Box
                    sx={{
                        width: { xs: "100%", md: "60%" },
                        background: "rgb(33, 174, 230)",
                        color: "#fff",
                        padding: "1rem",
                        overflowY: { xs: "visible", md: "auto" },
                        textAlign:'left'
                    }}
                >
                    {steps.map((step, index) => (
                        <Box
                            key={index}
                            sx={{
                                padding: "1.5rem",
                                minHeight: "120px",
                                borderBottom: "1px solid rgba(255, 255, 255, 0.3)",
                            }}
                        >
                            <Typography variant="h4" fontWeight="bold">
                                {step.number}
                            </Typography>
                            <Typography variant="h6" fontWeight="bold" mt={1}>
                                {step.title}
                            </Typography>
                            <Typography mt={1} fontSize="14px">
                                {step.description}
                            </Typography>
                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    );
};

export default ProcessSection;
