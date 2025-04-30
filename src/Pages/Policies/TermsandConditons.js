import React from 'react'
import useResponsive from '../../Hooks/useResponsive'
import { Box, Container, Typography } from '@mui/material'
import Navbar from '../../Components/Navbar'
import NavbarInfo from '../../Components/NavbarInfo'
import { Helmet } from 'react-helmet'
import ourevenheadingimg from "../../Assets/Images/ourevenheadingimg.png"
import Header from '../../Common/Header'
import Footer from '../../Components/Footer'

const TermsandConditons = () => {
    const { isSmallScreen, isMediumScreen } = useResponsive()

    return (
        <>
            <Box sx={{ position: "sticky", top: 0, zIndex: 9999, backgroundColor: "#FFFFFF" }}>
                <NavbarInfo />
                <Navbar />
            </Box>
            <Helmet>
                <title>Terms and Conditions</title>
                <meta name="description" content="Terms and conditions" />
                {/* Google Tag Manager */}
                <script>{`
                      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                      })(window,document,'script','dataLayer','GTM-MCHFP96W');
                    `}</script>
            </Helmet>
            <noscript>
                <iframe
                    src="https://www.googletagmanager.com/ns.html?id=GTM-MCHFP96W"
                    height="0"   width="0"  style={{ display: 'none', visibility: 'hidden' }}  title="gtm"
                ></iframe>
            </noscript>

            <Box sx={{ width: "100%" }}>
                <Header backgroundColor="linear-gradient(90deg, rgba(38, 210, 135, 0.9) 0%, rgba(255, 162, 0, 0.9) 100%)"
                    backgroundImage={ourevenheadingimg}
                    title="Terms and Conditions" description="Review the terms and conditions that govern the use of our services and products."
                />
            </Box>

            <Container sx={{ mt: 4 }}>
                <Typography variant="h4" sx={{ display: 'inline', fontWeight: 'bold' }}>
                    <span style={{ textDecoration: 'underline', textDecorationColor: '#FF8900', textDecorationThickness: '3px', textUnderlineOffset: '10px' }}>
                        Terms
                    </span>
                    &nbsp;and conditions
                </Typography>
                <Typography variant="h6" mt={4}>
                    <strong>1. Acceptance of Terms</strong>
                    <br />
                    By accessing and using the services of Abilio IT Solutions, you agree to comply with the following terms and conditions. These conditions govern all contracts, engagements, and work undertaken by Abilio IT Solutions for its clients. If you do not agree with these terms, we advise refraining from using our website or services.
                </Typography>

                <Typography variant="h6" paragraph mt={1}>
                    <strong>2. Service Agreement</strong>
                    <br />
                    The service agreement takes effect from the date signed by both parties and remains valid until terminated by either party per the terms outlined herein.
                    <br />
                    <strong>Brand Identity Usage:</strong> Abilio IT Solutions retains the right to use its logo, design, URL, or any brand identity on all websites and projects developed by the company. This implementation will take effect without requiring additional consent from clients.
                </Typography>

                <Typography variant="h6" paragraph>
                    <strong>3. Changes to Terms & Conditions</strong>
                    <br />
                    Policy Modification: Abilio IT Solutions reserves the right to modify, update, or amend these terms and policies at any time, without prior notice.
                    <br />
                    Clients are deemed to accept updates by continuing to use our website and services.
                    <br />
                    Failure to review changes does not absolve users from compliance. If you disagree with any modifications, you should discontinue using our services.
                </Typography>

                <Typography variant="h6" paragraph>
                    <strong>4. Copyright & Intellectual Property</strong>
                    <br />
                    All trademarks, copyrights, and intellectual property related to Abilio IT Solutions—including website design, text, source codes, and software—are legally protected.
                    <br />
                    Clients and users may NOT copy, reproduce, or distribute any materials without prior written consent from Abilio IT Solutions.
                    <br />
                    Unauthorized commercial use of our creative assets is strictly prohibited.
                </Typography>

                <Typography variant="h6" paragraph>
                    <strong>5. Refund Policy</strong>
                    <br />
                    At Abilio IT Solutions, we strive to provide high-quality services tailored to client needs. However, our refund policy is structured as follows:
                    <br />
                    <strong>Project Cancellation:</strong> Clients may request cancellations within 7 days of project initiation, subject to review.
                    <br />
                    <strong>Refund Eligibility:</strong>
                    Refunds are not applicable for completed or ongoing services once the development process has commenced.
                    <br />
                    If a project is cancelled before any work has started, a partial refund may be issued after deducting administrative and processing fees.
                    <br />
                    If Abilio IT Solutions is unable to fulfil the agreed service, an appropriate resolution will be discussed, including possible compensation or project adjustments.
                    <br />
                    No Refunds for Digital Services: Due to the nature of software development, digital marketing, and IT consulting, all payments for services rendered are non-refundable once work has begun.
                    <br />
                    For any concerns related to refunds, clients must contact our billing department within the designated timeframe.
                </Typography>

                <Typography variant="h6" paragraph>
                    <strong>6. Client Information & Access</strong>
                    <br />
                    Clients may be required to submit accurate and complete personal details for service access.
                    <br />
                    If incorrect information is provided, Abilio IT Solutions reserves the right to restrict access or terminate the project.
                    <br />
                    Calls may be recorded for training and quality assurance purposes.
                </Typography>

                <Typography variant="h6" paragraph>
                    <strong>7. Warranty & Source Code Ownership</strong>
                    <br />
                    Abilio IT Solutions offers a 24-month warranty from the date of project delivery, covering bug fixes at no extra cost.
                    <br />
                    All project source codes, Android app certificates, and related materials remain the exclusive assets of the client.
                </Typography>

                <Typography variant="h6" paragraph>
                    <strong>8. Confidentiality Agreement</strong>
                    <br />
                    Both parties must uphold strict confidentiality regarding all exchanged information.
                    <br />
                    Disclosure of confidential details without prior written consent is prohibited.
                    <br />
                    Exceptions include publicly available information, third-party legal disclosures, or independently developed content.
                </Typography>

                <Typography variant="h6" paragraph>
                    <strong>9. Termination of Agreement</strong>
                    <br />
                    Either party may terminate the agreement by providing 60 days’ written notice to the other party.
                    <br />
                    Additionally, immediate termination is permissible under the following circumstances:
                    <br />
                    A material breach remains unresolved within 30 days of receiving written notice.
                    <br />
                    Upon termination, clients must settle all outstanding payments per contractual obligations.
                </Typography>

                <Typography variant="h6" paragraph>
                    <strong>10. Delay & Change Requests</strong>
                    <br />
                    If project delays occur due to client-side modifications or excessive change requests (excluding Force Majeure situations), the following applies:
                    <br />
                    A penalty of 3% of the total milestone value will be charged per delay or modification request.
                    <br />
                    Abilio IT Solutions reserves the right to terminate contracts where excessive delays cause disruptions to work schedules.
                </Typography>

                <Typography variant="h6" paragraph>
                    <strong>11. Agreement to Policy</strong>
                    <br />
                    By submitting personal information or utilizing our website and services, clients agree to abide by these Terms & Conditions.
                    <br />
                    For any questions, clarifications, or refund-related inquiries, feel free to contact our support team.
                </Typography>
            </Container>
            <Footer />
        </>
    )
}

export default TermsandConditons
