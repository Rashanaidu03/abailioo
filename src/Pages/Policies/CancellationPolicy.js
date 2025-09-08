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

const CancellationPolicy = () => {
    return (
        <Box sx={{ p: 4, maxWidth: "900px", mx: "auto" }}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>

                <Typography variant="body1" paragraph>
                    At Abilio IT Solutions, we understand that client requirements may
                    change. This Cancellation Policy explains the conditions under which
                    clients may cancel services and the applicable terms.
                </Typography>

                <Divider sx={{ my: 3 }} />

                {/* Section 1 */}
                <Typography variant="h6" gutterBottom fontWeight="bold">
                    1. Project Cancellation by Client
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText
                            primary="Before Project Start"
                            secondary="If cancellation is requested before the project begins, a partial refund may be issued after deducting administrative and processing fees."
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary="Within 7 Days of Initiation"
                            secondary="Clients may cancel a project within 7 days of initiation. Refund eligibility will depend on the work completed and resources allocated."
                        />
                    </ListItem>
                    <ListItem>
                        <ListItemText
                            primary="After Work Has Commenced"
                            secondary="Once design, development, or digital marketing work has started, cancellation requests will not be eligible for a refund."
                        />
                    </ListItem>
                </List>

                {/* Section 2 */}
                <Typography variant="h6" gutterBottom fontWeight="bold" mt={3}>
                    2. Cancellation of Digital Marketing Services
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText primary="Campaigns (Google Ads, Meta Ads, SEO, SMO, etc.) that have already been executed or scheduled are non-cancellable and non-refundable." />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary="Monthly subscription services can only be cancelled for the upcoming cycle by providing at least 15 days’ prior written notice." />
                    </ListItem>
                </List>

                {/* Section 3 */}
                <Typography variant="h6" gutterBottom fontWeight="bold" mt={3}>
                    3. Cancellation by Abilio IT Solutions
                </Typography>
                <Typography variant="body1" paragraph>
                    Abilio IT Solutions reserves the right to cancel a project or service
                    under the following conditions:
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText primary="Non-payment of dues by the client." />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary="Breach of terms outlined in the Service Agreement." />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary="Excessive delays or lack of communication from the client’s side." />
                    </ListItem>
                </List>
                <Typography variant="body1" paragraph>
                    In such cases, any completed work will be handed over, and refunds (if
                    applicable) will be processed after deducting service charges and
                    efforts spent.
                </Typography>

                {/* Section 4 */}
                <Typography variant="h6" gutterBottom fontWeight="bold" mt={3}>
                    4. Request Process
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText primary="All cancellation requests must be submitted in writing via email to Info@abilioit.com." />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary="The request must include project details, reason for cancellation, and client contact information." />
                    </ListItem>
                </List>

                {/* Section 5 */}
                <Typography variant="h6" gutterBottom fontWeight="bold" mt={3}>
                    5. Processing Time
                </Typography>
                <List>
                    <ListItem>
                        <ListItemText primary="Approved cancellations will be confirmed within 7 business days." />
                    </ListItem>
                    <ListItem>
                        <ListItemText primary="Refunds, if applicable, will be processed as per our Refund Policy within 15–30 business days." />
                    </ListItem>
                </List>
            </Paper>
        </Box>
    );
};

export default CancellationPolicy;
