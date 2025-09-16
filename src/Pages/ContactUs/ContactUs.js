import React, { useState } from "react";
import {
  Box,
  Typography,
  Container,
  TextField,
  Button,
  Grid,
  Paper,
  InputAdornment,
  MenuItem,
} from "@mui/material";
import RoomIcon from "@mui/icons-material/Room";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import PhoneIcon from "@mui/icons-material/Phone";
import contactImg from "../../Assets/Images/contactImg.png";
import Header from "../../Common/Header";
import useResponsive from "../../Hooks/useResponsive";
import ContactForm from "../../Common/ContactForm";
import NavbarInfo from "../../Components/NavbarInfo";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";
import { Helmet } from "react-helmet";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import emailjs from "emailjs-com";

const locationsData = [
  {
    id: 1,
    name: "Head Office",
    address:
      "#101A Images Capital Park, Silicon Valley, Madhapur Hyderabad – 500081",
    email: "info@abilioit.com",
    phone: "040-40261333",
    backgroundColor: "#e0fff5",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.266523105655!2d78.38156837124865!3d17.44695306453429!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9101f953efbd%3A0x13c63defda6482cd!2sAbilio%20IT%20Solutions!5e0!3m2!1sen!2sin!4v1744888918155!5m2!1sen!2sin",
  },
  {
    id: 2,
    name: "Bangalore",
    address:
      "Abilio IT Solutions Pvt Ltd #C113, Ramagondanahalli, Whitefield, 560037",
    email: "info.bangalore@abilioit.com",
    phone: "080-40261333",
    backgroundColor: "#fff",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7776.507019402465!2d77.73206598160691!3d12.955623393531255!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae120bface395b%3A0xf749b581d2feb195!2sRamagondanahalli%2C%20Whitefield%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1744890196565!5m2!1sen!2sin",
  },
  {
    id: 3,
    name: "United Kingdom",
    address: "Abilio,6-8 London Rd, Brighton and Hove, Brighton BN1 4JA.",
    email: "info@abilioit.com",
    phone: "+44-77362092",
    backgroundColor: "#fff",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2520.0510642035338!2d-0.13834172419181445!3d50.8302180599482!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4875859ddfc20881%3A0xbe5f8c0fbbae39f3!2s8%20London%20Rd%2C%20Brighton%20and%20Hove%2C%20Brighton%20BN1%204JA%2C%20UK!5e0!3m2!1sen!2sin!4v1744890330234!5m2!1sen!2sin",
  },
];

const ContactUs = () => {
  const [selectedMapUrl, setSelectedMapUrl] = useState(locationsData[0].mapUrl);
  const [selectedId, setSelectedId] = useState(locationsData[0].id);
  const { isSmallScreen } = useResponsive();

  const [captcha, setCaptcha] = useState(null);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    message: "",
    city: "",
    service: "",
  });

  //   const formRef = useRef(null);

  //   useEffect(() => {
  //     if (formRef.current) {
  //       const yOffset = -200;
  //       const y =
  //         formRef.current.getBoundingClientRect().top +
  //         window.pageYOffset +
  //         yOffset;
  //       window.scrollTo({ top: y, behavior: "smooth" });
  //     }
  //   }, []);

  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) tempErrors.name = true;
    if (!formData.email.trim() || !emailRegex.test(formData.email))
      tempErrors.email = true;
    if (!formData.phone.trim() || formData.phone.length < 10)
      tempErrors.phone = true;
    if (!formData.businessName.trim()) tempErrors.businessName = true;
    if (!formData.service.trim()) tempErrors.service = true;
    if (!formData.city.trim()) tempErrors.city = true;

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      from_phone: formData.phone,
      from_businessName: formData.businessName,
      from_service: formData.service,
      from_city: formData.city,
      message: formData.message,
    };

    try {
      // Send email via EmailJS
      emailjs
        .send(
          "service_lom1qgm",
          "template_vmkkelj",
          templateParams,
          "VW3s37X5rV6mh-cqz"
        )
      // .then(
      //   (response) => {
      //     console.log("Email sent successfully:");
      //   },
      //   (error) => {
      //     console.log("Error sending email:", error);
      //   }
      // );

      // Send to Abilio API
      const abilioResponse = await axios.post(
        "https://api.abilioit.com/contact",
        formData
      );

      // Send to TeleCRM API
      const telecrmData = {
        fields: {
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          businessName: formData.businessName,
          service: formData.service,
          city: formData.city,
          message: formData.message
        },
        actions: [
          {
            type: "SYSTEM_NOTE",
            text: `Lead Source: Contact Form - Service: ${formData.service}, City: ${formData.city}, Business: ${formData.businessName}, Message: ${formData.message}`
          }
        ]
      };

      // console.log("TeleCRM Data being sent:", telecrmData);
      // console.log("TeleCRM Fields:", telecrmData.fields);
      // console.log("TeleCRM Actions:", telecrmData.actions);

      const telecrmResponse = await axios.post(
        "https://api.telecrm.in/enterprise/673319e10beb9b085c848129/autoupdatelead",
        telecrmData
      );

      // console.log("TeleCRM response:", telecrmResponse.data);
      // console.log("TeleCRM response fields:", telecrmResponse.data?.fields);

      if (abilioResponse.data.status === true) {
        setFormData({
          name: "",
          email: "",
          phone: "",
          businessName: "",
          message: "",
          service: "",
          city: "",
        });
        navigate("/thankyou");
        setErrors({});
      } else {
      }
    } catch (error) {
      console.error("Submission error:", error);
    }
  };
  return (
    <>
      <Helmet>
        <title>Contact Abilio for IT & Digital Solutions in Hyderabad</title>
        <meta
          name="description"
          content="Get in touch with Abilio for expert web, app development, and digital marketing solutions in Hyderabad. We're here to help your business grow digitally."
        />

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
          height="0" width="0" style={{ display: "none", visibility: "hidden" }}
          title="gtm"
        ></iframe>
      </noscript>

      <Box>
        <Box
          sx={{
            position: "sticky",
            top: 0,
            zIndex: 9999,
            backgroundColor: "#FFFFFF",
          }}
        >
          <NavbarInfo />
          <Navbar />
        </Box>

        <Box sx={{ py: 5 }}>
          <Header
            backgroundColor="linear-gradient(90deg, rgba(20, 108, 69, 0.9) 0%, rgba(38, 210, 135, 0.9) 100%)"
            backgroundImage={contactImg} title="Contact"
            description="While we're good with our services, there are simpler ways for us to get in touch and answer your questions."
          />

          <Container>
            <Typography variant="h3" fontWeight="bold" mb={2} mt={4}>
              <span
                style={{
                  textDecoration: "underline",
                  textDecorationColor: "#FF8900",
                }}
              >
                Contact
              </span>{" "}
              Info
            </Typography>

            <Box
              sx={{
                display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 4,
              }}
            >
              <Box sx={{ flex: 2, minHeight: "450px" }}>
                <iframe
                  src={selectedMapUrl} width="100%" height={isSmallScreen ? "450px" : "100%"}
                  style={{ border: "none" }} allowFullScreen=""
                  loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </Box>

              <Box sx={{ flex: 1 }}>
                {locationsData.map((location) => (
                  <Box key={location.id}
                    onClick={() => {
                      setSelectedMapUrl(location.mapUrl);
                      setSelectedId(location.id);
                    }}
                    sx={{
                      backgroundColor: location.id === selectedId ? "#e0fff5" : "#fff",
                      borderRadius: 2, p: 2, mb: 1, cursor: "pointer",
                      border: "1px solid lightgrey",
                      transition: "background-color 0.3s",
                    }}
                  >
                    <Typography variant="h6" fontWeight="bold" gutterBottom>
                      {location.name}
                    </Typography>
                    <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
                      <RoomIcon fontSize="small" />
                      <Typography>{location.address}</Typography>
                    </Box>
                    <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
                      <MailOutlineIcon fontSize="small" />
                      <Typography>{location.email}</Typography>
                    </Box>
                    <Box sx={{ display: "flex", gap: 1 }}>
                      <PhoneIcon fontSize="small" />
                      <Typography>{location.phone}</Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
            <Paper
              elevation={3}
              sx={{
                padding: 4, maxWidth: "820px", margin: "auto", mt: 4, mb: 4, borderRadius: 2,
              }}
            >
              <Grid
                // ref={formRef}
                container spacing={2} component="form" onSubmit={handleSubmit}
              >
                {[
                  {
                    label: "Name*",
                    name: "name",
                    placeholder: "Enter Your Name",
                  },
                  {
                    label: "Email*",
                    name: "email",
                    placeholder: "Enter your Email",
                  },
                  {
                    label: "Phone Number*",
                    name: "phone",
                    placeholder: "+91",
                    phone: true,
                  },
                  {
                    label: "Subject*",
                    name: "businessName",
                    placeholder: "Subject",
                  },
                  { label: "City*", name: "city", placeholder: "City" },
                  {
                    label: "Select Service*",
                    name: "service",
                    placeholder: "Choose a service",
                    select: true,
                    options: [
                      "Website Development",
                      "Mobile App Development",
                      "Game development",
                      "ERP / Software Development",
                      "Logo / Graphic Designing",
                      "Digital Marketing / SEO",
                      "E-commerce Solution",
                      "Hire Our Developers / Team",
                      "Web/App/Software/Maintenance",
                    ],
                  },
                ].map((field, index) => (
                  <Grid
                    item
                    size={{ xs: 12, md: 6 }}
                    key={index}
                  // width={isSmallScreen ? "100%" : "50%"}
                  >
                    <Typography variant="body2" fontWeight="bold" mb={0.5}>
                      {field.label}{" "}
                    </Typography>
                    <TextField
                      fullWidth
                      variant="outlined"
                      size="small"
                      name={field.name}
                      placeholder={field.placeholder}
                      value={formData[field.name]}
                      onChange={handleInputChange}
                      error={Boolean(errors[field.name])}
                      select={field.select}
                      SelectProps={{ displayEmpty: true }}
                      InputProps={
                        field.phone && {
                          startAdornment: (
                            <InputAdornment position="start">
                              <img
                                loading="lazy" src="https://flagcdn.com/w40/in.png"
                                alt="India Flag" width={20}
                                style={{ borderRadius: "2px" }}
                              />
                            </InputAdornment>
                          ),
                        }
                      }
                    >
                      <MenuItem value="" disabled>
                        {field.placeholder}
                      </MenuItem>
                      {field.select &&
                        field.options.map((option, idx) => (
                          <MenuItem key={idx} value={option}>
                            <Typography variant="subtitle2">
                              {option}
                            </Typography>
                          </MenuItem>
                        ))}
                    </TextField>
                  </Grid>
                ))}

                <Grid item xs={12} width={"100%"}>
                  <Typography variant="body2" fontWeight="bold" mb={0.5}>
                    {" "}
                    Your Message
                  </Typography>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    name="message"
                    variant="outlined"
                    size="small"
                    value={formData.message}
                    onChange={handleInputChange}
                    error={Boolean(errors.message)}
                  />
                </Grid>
                <Grid item size={12}>
                  <Box sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                  >
                    <Button
                      disableRipple
                      disableFocusRipple
                      variant="contained"
                      type="submit"
                      sx={{
                        backgroundColor: "#0066ee",
                        borderRadius: "10px",
                        textTransform: "none",
                        fontWeight: "bold",
                        padding: "8px  30px",
                        "&:hover": { backgroundColor: "#0055cc" },
                      }}
                    >
                      {" "}
                      Submit
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </Container>
        </Box>
        <Footer />
      </Box>
    </>
  );
};

export default ContactUs;
