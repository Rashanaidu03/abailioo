import React, { useEffect, useState } from "react";
import HeroSection from "./HeroSection";
import WhyChooseUs from "./WhyChooseUs";
import Testimonial from "./Testimonial";
import HoverRotateIcons from "./HoverRotateIcons";
import { Box, IconButton, Modal } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import popupImg from "../../Assets/Images/popupbackground.png";
import Clients from "./Clients";
import ContactForm from "../../Common/ContactForm";
import useResponsive from "../../Hooks/useResponsive";
import NavbarInfo from "../../Components/NavbarInfo";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";
import { Helmet } from "react-helmet";
import Faqs from "./Faqs";

const Home = () => {
  const [open, setOpen] = useState(false);
  const [showImagePopup, setShowImagePopup] = useState(false);
  const { isSmallScreen } = useResponsive();

  useEffect(() => {
    const hasVisited = localStorage.getItem("hasVisited");

    if (!hasVisited) {
      setShowImagePopup(true);
      localStorage.setItem("hasVisited", "true");
    } else {
      const timer = setTimeout(() => setOpen(true), 500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClosePopup = () => {
    setShowImagePopup(false);
    setOpen(false);
  };

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Abilio IT Solutions Pvt. Ltd.",
    url: "https://abilioit.com/",
    logo: "https://abilioit.com/static/media/brand-logo.24d25d2db4a8ea86bb915fffdb866e13.svg",
    description:
      "Abilio IT Solutions is a leading IT services company in Hyderabad, providing mobile app development, digital marketing, and web development services. We help businesses grow online with innovative IT solutions.",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9000133018",
      contactType: "Customer Service",
      areaServed: "IN",
      availableLanguage: "English",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Jain Sadguru Images Capital Park, 102A, Capital Pk Rd, VIP Hills, Jaihind Enclave",
      addressLocality: "Madhapur",
      addressRegion: "Telangana",
      postalCode: "500081",
      addressCountry: "IN",
    },
    sameAs: [
      "https://www.facebook.com/abilioitsolutions/",
      "https://www.instagram.com/abilio_it_solutions/",
      "https://www.threads.net/@abilio_it_solutions",
      "https://www.linkedin.com/company/abilioit-solutions/",
      "https://www.youtube.com/@AbilioITSolutionsPVTLTD",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "252",
    },
    serviceArea: {
      "@type": "Place",
      name: "Hyderabad",
      areaServed: "IN",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://abilioit.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: "https://abilioit.com",
      },
    ],
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Abilio IT Solutions Pvt. Ltd.",
    image:
      "https://abilioit.com/static/media/brand-logo.24d25d2db4a8ea86bb915fffdb866e13.svg",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Jain Sadguru Images Capital Park, 102A, Capital Pk Rd, VIP Hills, Jaihind Enclave",
      addressLocality: "Madhapur",
      addressRegion: "Telangana",
      postalCode: "500081",
      addressCountry: "IN",
    },
    telephone: "+91-9000133018",
    url: "https://abilioit.com",
    openingHours: [
      "Monday 10:00-18:00",
      "Tuesday 10:00-18:00",
      "Wednesday 10:00-18:00",
      "Thursday 10:00-18:00",
      "Friday 10:00-18:00",
      "Saturday 10:00-18:00",
    ],
    sameAs: [
      "https://www.facebook.com/abilioitsolutions/",
      "https://www.instagram.com/abilio_it_solutions/",
      "https://www.threads.net/@abilio_it_solutions",
      "https://www.linkedin.com/company/abilioit-solutions/",
      "https://www.youtube.com/@AbilioITSolutionsPVTLTD",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "252",
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: "https://abilioit.com/",
    name: "Abilio IT Solutions Pvt. Ltd.",
    description:
      "Abilio IT Solutions provides cutting-edge IT services in Hyderabad including mobile app development, digital marketing, and web development.",
    publisher: {
      "@type": "Organization",
      name: "Abilio IT Solutions Pvt. Ltd.",
    },
    sameAs: [
      "https://www.facebook.com/abilioitsolutions/",
      "https://www.instagram.com/abilio_it_solutions/",
      "https://www.threads.net/@abilio_it_solutions",
      "https://www.linkedin.com/company/abilioit-solutions/",
      "https://www.youtube.com/@AbilioITSolutionsPVTLTD",
    ],
  };

  console.log(showImagePopup, "showImagePopup");
  return (
    <>
      <Helmet>
        <title>
          Expert in IT Services – From Web & App Development to Digital
          Marketing | Abilio
        </title>
        <meta
          name="description"
          content="Abilio IT Solutions empowers businesses with expert IT services, web development, mobile app development, digital marketing, AI & ML solutions. Drive growth with Abilio today"
        />
        <link rel="canonical" href="https://abilioit.com/" />
        <script type="application/ld+json" defer>{JSON.stringify(orgSchema)}</script>
        <script type="application/ld+json" defer>
          {JSON.stringify(breadcrumbSchema)}
        </script>
        <script type="application/ld+json" defer>
          {JSON.stringify(localBusinessSchema)}
        </script>
        <script type="application/ld+json" defer>
          {JSON.stringify(websiteSchema)}
        </script>
      </Helmet>

      <Box>
        <Box
          sx={{
            position: "sticky",
            top: 0,  zIndex: 9999,
            backgroundColor: "#FFFFFF",
          }}
        >
          <NavbarInfo />
          <Navbar />
        </Box>

        <HeroSection />
        <HoverRotateIcons />
        <WhyChooseUs />
        <Testimonial />
        <Clients />
        <Faqs/>
        <Footer />

        {showImagePopup ? (
          <Modal
            open={showImagePopup}
            // onClose={() => setShowImagePopup(false)}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              p: 0,
              marginTop:"100px"
            }}
          >
            <Box
              sx={{
                position: "relative",
                outline: "none",
                p: 0,
                m: 0,
                borderRadius: "8px",
                overflow: "hidden",
                maxWidth: "90vw",
                maxHeight: "90vh",
                
              }}
            >
              {/* Close Button */}
              <IconButton
                onClick={() => setShowImagePopup(false)}
                sx={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  backgroundColor: "transparent",
                  color: "white",
                  zIndex: 1,
                  "&:hover": {
                    backgroundColor: "transparent",
                  },
                }}
              >
                <CloseIcon />
              </IconButton>

              {/* Image */}
              <img
                loading="lazy"
                src={popupImg}
                alt="Popup"
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  maxHeight: "400px",
                 
                }}
              />
            </Box>
          </Modal>
        ) : (
          <ContactForm onClose={handleClosePopup} open={open} mt="100px" />
        )}
      </Box>
    </>
  );
};

export default Home;
