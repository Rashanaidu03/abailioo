// import { Box, Button, Grid, InputAdornment, MenuItem, Paper, TextField, Typography } from '@mui/material'
// import React, { useState, useEffect, useRef } from 'react'
// import useResponsive from '../Hooks/useResponsive';
// import ReCAPTCHA from 'react-google-recaptcha';

// const ContactForm = () => {
//     const { isSmallScreen } = useResponsive();
//     const [captcha, setCaptcha] = useState(null);
//     const [formData, setFormData] = useState({
//         name: '',
//         email: '',
//         phone: '',
//         subject: '',
//         message: '',
//         service: "",
//     });

//     const formRef = useRef(null);

//     useEffect(() => {
//         if (formRef.current) {
//             const yOffset = -150;
//             const y = formRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
//             window.scrollTo({ top: y, behavior: 'smooth' });
//         }
//     }, []);



//     const [errors, setErrors] = useState({});

//     const validate = () => {
//         let tempErrors = {};
//         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//         if (!formData.name.trim()) tempErrors.name = true;
//         if (!formData.email.trim() || !emailRegex.test(formData.email)) tempErrors.email = true;
//         if (!formData.phone.trim() || formData.phone.length < 10) tempErrors.phone = true;
//         if (!formData.subject.trim()) tempErrors.subject = true;
//         if (!formData.message.trim()) tempErrors.message = true;

//         setErrors(tempErrors);
//         return Object.keys(tempErrors).length === 0;
//     };

//     const handleInputChange = (e) => {
//         const { name, value } = e.target;
//         setFormData({
//             ...formData,
//             [name]: value
//         });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         if (!validate()) return;

//         try {
//             const response = await fetch('https://your-api-endpoint.com/contact', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify(formData),
//             });

//             if (response.ok) {
//                 alert('Form submitted successfully!');
//                 setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
//                 setErrors({});
//             } else {
//                 alert('Failed to submit form.');
//             }
//         } catch (error) {
//             console.error('Submission error:', error);
//             alert('An error occurred while submitting the form.');
//         }
//     };

//     return (
//         <Box sx={{ display: 'flex', justifyContent: 'center', my: 6 }}>
//             <Paper elevation={3}
//                 sx={{
//                     p: 3,
//                     width: { xs: '90%', md: '600px' },
//                     borderRadius: 2,
//                     backgroundColor: '#f5f5f5',

//                 }}
//             >
//                 <Grid ref={formRef} container spacing={2} component="form" onSubmit={handleSubmit}>
//                     {[
//                         { label: 'Name*', name: 'name', placeholder: 'Enter Your Name' },
//                         { label: 'Email*', name: 'email', placeholder: 'Enter your Email' },
//                         { label: 'Phone Number*', name: 'phone', placeholder: '+91', phone: true },
//                         { label: 'Subject*', name: 'subject', placeholder: 'Subject' },
//                         {
//                             label: 'Select Service*', name: 'service', placeholder: 'Choose a service', select: true,
//                             options: ['Website Development', 'Mobile App Development', 'Game development', 'ERP / Software Development', 'Logo / Graphic Designing',
//                                 'Digital Marketing / SEO', "E-commerce Solution", 'Hire Our Developers / Team', 'Web/App/Software/Maintenance']
//                         },
//                     ].map((field, index) => (
//                         <Grid item xs={12} md={6} key={index} width={isSmallScreen ? '100%' : '48%'}>
//                             <Typography variant="body2" fontWeight="bold" mb={0.5}>
//                                 {field.label}
//                             </Typography>
//                             <TextField
//                                 fullWidth
//                                 variant="outlined"
//                                 size="small"
//                                 name={field.name}
//                                 placeholder={field.placeholder}
//                                 value={formData[field.name]}
//                                 onChange={handleInputChange}
//                                 error={Boolean(errors[field.name])}
//                                 select={field.select}

//                                 SelectProps={{
//                                     displayEmpty: true,
//                                 }}
//                                 InputProps={field.phone && {
//                                     startAdornment: (
//                                         <InputAdornment position="start">
//                                             <img
//                                                 loading="lazy"
//                                                 src="https://flagcdn.com/w40/in.png"
//                                                 alt="India Flag"
//                                                 width={20}
//                                                 style={{ borderRadius: '2px' }}
//                                             />
//                                         </InputAdornment>
//                                     ),

//                                 }}

//                             >
//                                 <MenuItem value="" disabled>
//                                     {field.placeholder}
//                                 </MenuItem>
//                                 {field.select &&
//                                     field.options.map((option, idx) => (
//                                         <MenuItem key={idx} value={option} sx={{}}>
//                                             <Typography variant='subtitle2' >{option}</Typography>
//                                         </MenuItem>
//                                     ))
//                                 }
//                             </TextField>

//                         </Grid>
//                     ))}

//                     <Grid item xs={12} width={'100%'}>
//                         <Typography variant="body2" fontWeight="bold" mb={0.5}>
//                             Your Message*
//                         </Typography>
//                         <TextField
//                             fullWidth
//                             multiline
//                             rows={4}
//                             name="message"
//                             variant="outlined"
//                             size="small"
//                             value={formData.message}
//                             onChange={handleInputChange}
//                             error={Boolean(errors.message)}
//                         />
//                     </Grid>
//                     <Grid item size={12}>
//                         <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: "center" }}>
//                             <Button
//                                 disableRipple
//                                 disableFocusRipple
//                                 variant="contained"

//                                 // fullWidth
//                                 type="submit"
//                                 sx={{
//                                     backgroundColor: '#0066ee',
//                                     textTransform: 'none',
//                                     fontWeight: 'bold',
//                                     '&:hover': {
//                                         backgroundColor: '#0055cc',
//                                     },
//                                 }}
//                             >
//                                 Submit
//                             </Button>
//                         </Box>
//                     </Grid>
//                 </Grid>
//             </Paper>
//         </Box>
//     );
// };

// export default ContactForm;


import { Box, Button, Grid, InputAdornment, MenuItem, Paper, TextField, Typography } from '@mui/material'
import React, { useState, useEffect, useRef } from 'react'
import useResponsive from '../Hooks/useResponsive';
import emailjs from 'emailjs-com'; 

const ContactForm = () => {
    const { isSmallScreen } = useResponsive();
    const [captcha, setCaptcha] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        service: "",
    });

    const formRef = useRef(null);

    useEffect(() => {
        if (formRef.current) {
            const yOffset = -200;
            const y = formRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    }, []);

    const [errors, setErrors] = useState({});

    const validate = () => {
        let tempErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.name.trim()) tempErrors.name = true;
        if (!formData.email.trim() || !emailRegex.test(formData.email)) tempErrors.email = true;
        if (!formData.phone.trim() || formData.phone.length < 10) tempErrors.phone = true;
        if (!formData.subject.trim()) tempErrors.subject = true;
        if (!formData.service.trim()) tempErrors.service = true;

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        const templateParams = {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            subject: formData.subject,
            message: formData.message,
            service: formData.service,
        };

        try {
            const emailResponse = await emailjs.send(
                "service_lom1qgm",     
                "template_vmkkelj",      
                "VW3s37X5rV6mh-cqz"      
            );
            console.log("EmailJS Success:", emailResponse.text);

            const response = await fetch('https://your-api-endpoint.com/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                alert('Form submitted successfully!');
                setFormData({ name: '', email: '', phone: '', subject: '', message: '', service: "" });
                setErrors({});
            } else {
                alert('Failed to submit form.');
            }
        } catch (error) {
            console.error('Submission error:', error);
            alert('An error occurred while submitting the form.');
        }
    };

    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 6 ,zIndex:9999}}>
            <Paper elevation={3} sx={{ p: 3, width: { xs: '90%', md: '600px' }, borderRadius: 2, backgroundColor: '#f5f5f5' }}>
                <Grid ref={formRef} container spacing={2} component="form" onSubmit={handleSubmit}>
                    {[
                        { label: 'Name*', name: 'name', placeholder: 'Enter Your Name' },
                        { label: 'Email*', name: 'email', placeholder: 'Enter your Email' },
                        { label: 'Phone Number*', name: 'phone', placeholder: '+91', phone: true },
                        { label: 'Subject*', name: 'subject', placeholder: 'Subject' },
                        {
                            label: 'Select Service*', name: 'service', placeholder: 'Choose a service', select: true,
                            options: ['Website Development', 'Mobile App Development', 'Game development', 'ERP / Software Development', 'Logo / Graphic Designing',
                                'Digital Marketing / SEO', "E-commerce Solution", 'Hire Our Developers / Team', 'Web/App/Software/Maintenance']
                        },
                    ].map((field, index) => (
                        <Grid item xs={12} md={6} key={index} width={isSmallScreen ? '100%' : '48%'}>
                            <Typography variant="body2" fontWeight="bold" mb={0.5}>{field.label} </Typography>
                            <TextField fullWidth
                                variant="outlined" size="small"
                                name={field.name} placeholder={field.placeholder}
                                value={formData[field.name]} onChange={handleInputChange}
                                error={Boolean(errors[field.name])} select={field.select}
                                SelectProps={{ displayEmpty: true }}
                                InputProps={field.phone && {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <img
                                                loading="lazy" src="https://flagcdn.com/w40/in.png" alt="India Flag"
                                                width={20} style={{ borderRadius: '2px' }}
                                            />
                                        </InputAdornment>
                                    )
                                }}
                            >
                                <MenuItem value="" disabled>{field.placeholder}</MenuItem>
                                {field.select && field.options.map((option, idx) => (
                                    <MenuItem key={idx} value={option}>
                                        <Typography variant='subtitle2'>{option}</Typography>
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Grid>
                    ))}

                    <Grid item xs={12} width={'100%'}>
                        <Typography variant="body2" fontWeight="bold" mb={0.5}> Your Message*</Typography>
                        <TextField fullWidth multiline rows={4} name="message"
                            variant="outlined" size="small" value={formData.message}
                            onChange={handleInputChange} error={Boolean(errors.message)}
                        />
                    </Grid>
                    <Grid item size={12}>
                        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: "center" }}>
                            <Button disableRipple disableFocusRipple variant="contained" type="submit"
                                sx={{
                                    backgroundColor: '#0066ee', borderRadius: '20px', textTransform: 'none', fontWeight: 'bold',
                                    '&:hover': { backgroundColor: '#0055cc' },
                                }}
                            > Submit
                            </Button>
                        </Box>
                    </Grid>
                </Grid>
            </Paper>
        </Box>
    );
};

export default ContactForm;
