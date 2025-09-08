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

const RefundPolicy = () => {
    return (
        <Box sx={{ p: 4, maxWidth: "900px", mx: "auto" }}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>

                <Typography variant="body1" paragraph>
                    At Abilio IT Solutions, we strive to deliver the highest quality IT
                    services, software development, and digital marketing solutions. This
                    Refund Policy explains the terms under which refunds may or may not be
                    granted.
                </Typography>

                <Divider sx={{ my: 3 }} />

                {/* Section 1 */}
                <Typography variant="h6" gutterBottom fontWeight="bold">
                    1. General Policy
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText primary="Payments made for services are non-refundable once work has commenced." />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary="Refunds are applicable only under specific conditions, as outlined below." />
                    </ListItem>
                </List>

                {/* Section 2 */}
                <Typography variant="h6" gutterBottom fontWeight="bold" mt={3}>
                    2. Project Cancellation
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText
                            primary="Before Work Begins"
                            secondary="If a project is cancelled before development/design starts, a partial refund may be issued after deducting administrative and processing fees."
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary="Within 7 Days of Initiation"
                            secondary="Clients may request cancellation within 7 days of project initiation. Refunds will be reviewed on a case-by-case basis."
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary="After Work Commencement"
                            secondary="No refunds will be processed once project work has started or deliverables have been shared."
                        />
                    </ListItem>
                </List>

                {/* Section 3 */}
                <Typography variant="h6" gutterBottom fontWeight="bold" mt={3}>
                    3. Non-Refundable Services
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText primary="Website & software development once coding begins." />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary="Digital marketing campaigns (ads, SEO, social media, etc.) once activated." />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary="Consulting & strategy sessions." />
                    </ListItem>
                </List>

                {/* Section 4 */}
                <Typography variant="h6" gutterBottom fontWeight="bold" mt={3}>
                    4. Service Non-Delivery
                </Typography>
                <Typography variant="body1" paragraph>
                    If Abilio IT Solutions is unable to deliver the agreed service due to
                    internal issues, clients may be offered:
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText primary="A partial refund, or" />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary="Alternative project adjustments/credit towards future services." />
                    </ListItem>
                </List>

                {/* Section 5 */}
                <Typography variant="h6" gutterBottom fontWeight="bold" mt={3}>
                    5. Refund Request Procedure
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText primary="Clients must email the billing department at info@abilioit.com within the specified timeframe." />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary="All refund requests will be processed within 15–30 business days of approval." />
                    </ListItem>
                </List>

                {/* Section 6 */}
                <Typography variant="h6" gutterBottom fontWeight="bold" mt={3}>
                    6. Dispute Resolution
                </Typography>
                <Typography variant="body1" paragraph>
                    Any refund-related disputes will be handled per the Terms & Conditions
                    agreement. Legal jurisdiction will be in <b>Hyderabad, Telangana, India</b>.
                </Typography>
            </Paper>
        </Box>
    );
};

export default RefundPolicy;
