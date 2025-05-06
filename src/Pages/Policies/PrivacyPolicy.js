import React from 'react'
import { Box, Container, Typography } from '@mui/material'
import Navbar from '../../Components/Navbar'
import NavbarInfo from '../../Components/NavbarInfo'
import { Helmet } from 'react-helmet'
import ourevenheadingimg from "../../Assets/Images/ourevenheadingimg.png"
import Header from '../../Common/Header'
import Footer from '../../Components/Footer'

const PrivacyPolicy = () => {
    return (
        <div>
            <Box sx={{ position: "sticky", top: 0, zIndex: 9999, backgroundColor: "#FFFFFF" }}>
                <NavbarInfo />
                <Navbar />
            </Box>

            <Helmet>
                <title>Privacy Policy</title>
                <meta name="description" content="Privacy Policy" />
                {/* Google Tag Manager */}
                <script>{`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-MCHFP96W');
        `}</script>
            </Helmet>

            <Box sx={{ width: "100%" }}>
                <Header
                    backgroundColor='linear-gradient(90deg, rgba(43, 88, 214, 0.9) 0%, rgba(0, 16,20, 0.9) 100%)'
                    backgroundImage={ourevenheadingimg} title="Privacy Policy"
                    description="Read our privacy policy to understand how we collect and protect your data."
                />
            </Box>

            <Container sx={{ mt: 4 }}>
                <Typography variant="h4" sx={{ display: 'inline', fontWeight: 'bold' }}>
                    <span style={{ textDecoration: 'underline', textDecorationColor: '#FF8900', textDecorationThickness: '3px', textUnderlineOffset: '10px' }}>
                        Privacy
                    </span>
                    &nbsp;Policy
                </Typography>

                <Typography variant="h6" mt={4}>
                    <strong>Privacy Statement</strong>
                    <br />
                    Abilio IT Solutions is acutely aware of the legal obligations it must uphold. We recognize that privacy is a significant concern for our visitors and are dedicated to protecting the privacy of users on www.abilioitsolutions.com. Our Privacy Policy reflects our commitment to transparency and security, placing user privacy at the forefront of our operations. We invite you to explore our detailed Privacy Policies for enhanced data protection.
                </Typography>

                <Typography variant="h6" paragraph>
                    This Privacy Policy aims to inform you about our policies, nature, scope, purpose, and practices regarding the collection, use, and processing of personal data that we record. The policy outlined below discloses essential information. Please read our Privacy Policy carefully to gain a clear understanding of our information gathering and dissemination practices for this website, including how we collect, use, protect, or otherwise handle your Personally Identifiable Information.
                </Typography>

                <Typography variant="h6" paragraph>
                    <strong>Collection of Personal Information</strong>
                    <br />
                    Abilio IT Solutions collects personal information from you when you visit our site. You may be asked to provide your name, address, phone number, email address, or other details. However, users can visit our site anonymously for software development services without providing any personal information. We will only collect personal identification information from users if they actively and voluntarily provide it to us.
                </Typography>

                <Typography variant="h6" paragraph>
                    <strong>What Personal Information Do We Collect?</strong>
                    <br />
                    Abilio IT Solutions may collect, store, and use the following types of personal information:
                    <ul>
                        <li>Information that you provide to us when using the services on www.abilioitsolutions.com or when you express interest in our services.</li>
                        <li>The information contained in or related to any communications that you send to us or send through www.abilioitsolutions.com.</li>
                        <li>Any other personal information that you choose to send to us.</li>
                    </ul>
                </Typography>

                <Typography variant="h6" paragraph>
                    <strong>How Do We Use the Information?</strong>
                    <br />
                    The information we collect from you when you register, sign up, visit our website, or use certain other site features may be used for the following purposes:
                    <ul>
                        <li><strong>To Improve Customer Service:</strong> The information you provide helps us respond more efficiently to your customer service requests and support needs.</li>
                        <li><strong>To Personalize User Experience:</strong> We use the information to tailor your experience and understand how our users engage with the services and resources on our site. This allows us to deliver the services and offerings that interest you most.</li>
                        <li><strong>To Enhance Our Site:</strong> We utilize feedback collected to improve our website, products, and services to better serve you.</li>
                        <li><strong>To Process Payments:</strong> When you place an order for a specific service or resource, we may use the information you provide solely to fulfill that order. We ensure that this information is not shared with outside parties.</li>
                        <li><strong>To Send Periodic Emails:</strong> We may use the email address you provide to send you information and updates related to your order or other products and services. We may also use it to respond to your inquiries, questions, and other requests.</li>
                    </ul>
                </Typography>

                <Typography variant="h6" paragraph>
                    <strong>How Do We Protect Your Information?</strong>
                    <br />
                    We implement appropriate security measures to safeguard against unauthorized access, alteration, disclosure, or destruction, as well as theft or loss of your personal information and data stored on our website.
                    <br />
                    We only provide information about the products and services we offer.
                    <br />
                    We never request credit card numbers.
                    <br />
                    We do not engage in Malware Scanning.
                </Typography>

                <Typography variant="h6" paragraph>
                    <strong>Disclosure of Personal Information</strong>
                    <br />
                    We will only disclose personal data if required by law or if the user has authorized us to do so. We will not sell personal data to third parties unless we have obtained the user’s consent. We may share your personal information with third parties to fulfill your requests for products or services or to deliver newsletters or promotional emails. We may retain personal data for as long as necessary to comply with legal requirements.
                </Typography>
            </Container>
            <Footer />
        </div>
    )
}

export default PrivacyPolicy
