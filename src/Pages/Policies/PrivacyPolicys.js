import React from "react";
import {
    Box,
    Typography,
    Paper,
    Divider,
    List,
    ListItem,
    ListItemText,
} from "@mui/material";


const PrivacyPolicys = () => {
    return (
        <Box sx={{ p: 4, maxWidth: "900px", mx: "auto" }}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
              
                <Typography variant="body1" paragraph>
                    At Abilio IT Solutions, we value your privacy and are committed to
                    protecting the personal information you share with us. This Privacy
                    Policy outlines how we collect, use, store, and safeguard your data
                    when you access our website or use our services.
                </Typography>

                <Divider sx={{ my: 3 }} />

                {/* Section 1 */}
                <Typography variant="h6" gutterBottom fontWeight="bold">
                    1. Information We Collect
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText
                            primary="Personal Information"
                            secondary="Name, email address, phone number, billing address, and other details you provide during registration or service requests."
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary="Technical Data"
                            secondary="IP address, browser type, device details, and usage patterns collected through cookies and analytics tools."
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary="Project Information"
                            secondary="Any data, files, or content shared with us for development, design, or marketing purposes."
                        />
                    </ListItem>
                </List>

                {/* Section 2 */}
                <Typography variant="h6" gutterBottom fontWeight="bold" mt={3}>
                    2. How We Use Your Information
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText primary="To provide and improve our IT solutions, software development, and digital marketing services." />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary="To communicate with clients regarding projects, invoices, and support." />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary="To send updates, promotional offers, and service-related communications (only if opted-in)." />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary="To maintain security, prevent fraud, and ensure compliance with legal obligations." />
                    </ListItem>
                </List>

                {/* Section 3 */}
                <Typography variant="h6" gutterBottom fontWeight="bold" mt={3}>
                    3. Data Sharing & Disclosure
                </Typography>
                <Typography variant="body1" paragraph>
                    We do not sell or rent client information to third parties.
                    Information may be shared only with:
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText primary="Authorized employees or contractors working on your project." />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary="Legal authorities, if required by law." />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary="Third-party service providers (e.g., payment gateways, hosting partners) strictly for project execution." />
                    </ListItem>
                </List>

                {/* Section 4 */}
                <Typography variant="h6" gutterBottom fontWeight="bold" mt={3}>
                    4. Data Security
                </Typography>
                <Typography variant="body1" paragraph>
                    We implement industry-standard security measures to protect your
                    information. While we take all necessary precautions, no data
                    transmission over the internet is completely secure, and clients share
                    information at their own risk.
                </Typography>

                {/* Section 5 */}
                <Typography variant="h6" gutterBottom fontWeight="bold" mt={3}>
                    5. Cookies & Tracking
                </Typography>
                <Typography variant="body1" paragraph>
                    Our website uses cookies to enhance user experience, analyze traffic,
                    and improve performance. You may disable cookies in your browser
                    settings, but some features may not work correctly.
                </Typography>

                {/* Section 6 */}
                <Typography variant="h6" gutterBottom fontWeight="bold" mt={3}>
                    6. Your Rights
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText primary="Access, update, or request deletion of your personal data." />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary="Opt-out of promotional emails at any time." />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary="Request clarification on how your data is being used." />
                    </ListItem>
                </List>

                {/* Section 7 */}
                <Typography variant="h6" gutterBottom fontWeight="bold" mt={3}>
                    7. Updates to Privacy Policy
                </Typography>
                <Typography variant="body1" paragraph>
                    Abilio IT Solutions reserves the right to update this Privacy Policy
                    at any time. Continued use of our services after updates constitutes
                    acceptance.
                </Typography>

                {/* Contact */}
                <Typography variant="body1" paragraph>
                    📩 <b>Contact Us:</b> For privacy-related questions, please email us
                    at <b>info@abilioit.com</b>.
                </Typography>

                <Divider sx={{ my: 3 }} />

             
            </Paper>
        </Box>
    );
};

export default PrivacyPolicys;
