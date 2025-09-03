import {
  Box,
  Button,
  Grid,
  InputAdornment,
  MenuItem,
  Modal,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState, useEffect, useRef } from "react";
import useResponsive from "../Hooks/useResponsive";
import emailjs from "emailjs-com";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

const ContactForm = ({ open, onClose, mt }) => {
  const { isSmallScreen } = useResponsive();
  const location = useLocation();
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

  const formRef = useRef(null);

  useEffect(() => {
    if (formRef.current) {
      const yOffset = -200;
      const y =
        formRef.current.getBoundingClientRect().top +
        window.pageYOffset +
        yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }, []);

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
            text: `Lead Source: Contact Form Modal - Service: ${formData.service}, City: ${formData.city}, Business: ${formData.businessName}, Message: ${formData.message}`
          }
        ]
      };



      const telecrmResponse = await axios.post(
        "https://api.telecrm.in/enterprise/673319e10beb9b085c848129/autoupdatelead",
        telecrmData
      );

      // console.log("TeleCRM response:", telecrmResponse.data);
      // console.log("TeleCRM response fields:", telecrmResponse.data?.fields);
      // console.log("Abilio response:", abilioResponse.data);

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
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: { xs: "80%", md: 600 },
    bgcolor: "#f5f5f5",
    borderRadius: 2,
    height: { xs: "500px", md: "auto" },
    overflow: isSmallScreen ? "scroll" : "",
     outline: "none",
    // boxShadow: 24,
    p: isSmallScreen ? 0 : 0.5,
    zIndex: 9999,
     "&::-webkit-scrollbar": {
      display: "none", 
    },
  };

  return (
    <>
      <Modal open={open} sx={{ mt: isSmallScreen ? "100px" : mt }}>
        <Box sx={style}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "end",
              alignItems: "center",
              position: isSmallScreen ? "sticky" : "static",
              backgroundColor: "#f5f5f5",
              top: 0,
              zIndex: 10,
              padding: isSmallScreen ? "10px" : "5px 10px 0px 0px",
            }}
          >
            <CloseIcon onClick={onClose} style={{ cursor: "pointer" }} />
          </Box>
          <Grid
            ref={formRef}
            container
            spacing={2}
            component="form"
            onSubmit={handleSubmit}
            padding={isSmallScreen ? "0px 10px 0px 10px" : "0px 10px 10px 10px"}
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
                size={{ xs: 11.9, md: 6 }}
                key={index}
                // width={isSmallScreen ? "100%" : "48%"}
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
                            loading="lazy"
                            src="https://flagcdn.com/w40/in.png"
                            alt="India Flag"
                            width={20}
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
                        <Typography variant="subtitle2">{option}</Typography>
                      </MenuItem>
                    ))}
                </TextField>
              </Grid>
            ))}

            <Grid item size={{xs:11.9,md:12}} >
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
            <Grid
              item
              size={12}
              sx={{
                position: isSmallScreen ? "sticky" : "static",
                zIndex: 10,
                bottom: 0,
                backgroundColor: "#f5f5f5",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  padding: isSmallScreen ? "10px" : "0px",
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
        </Box>
      </Modal>
    </>
  );
};

export default ContactForm;
