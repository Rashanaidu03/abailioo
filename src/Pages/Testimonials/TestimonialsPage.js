import React from 'react';
import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  Avatar,
  Grid
} from '@mui/material';
import Header from '../../Common/Header';
import services from '../../Assets/Images/Service-background.png';
import useResponsive from '../../Hooks/useResponsive';
import men from '../../Assets/Images/men.png';
import girl from '../../Assets/Images/girl.png';
import women from '../../Assets/Images/women.png';
import men2 from '../../Assets/Images/men2.png';
import NavbarInfo from '../../Components/NavbarInfo';
import Navbar from '../../Components/Navbar';
import Footer from '../../Components/Footer';

// Testimonials data
const testimonials = [
  {
    id: 1,
    title: "Help us improve our productivity",
    text: "Abilio has changed epargati for the better. Our activities have advanced as a result of their superior IT solutions. Their experience in artificial intelligence, data science, and cybersecurity has strengthened our company's defences.",
    borderColor: "#00C853",
    image: girl
  },
  {
    id: 2,
    title: "Transformed our operations",
    text: "Partnering with Abilio helped us streamline key workflows and improved our operational efficiency. The support team is always responsive, and their custom solutions have been a game changer.",
    borderColor: "#FFAB00",
    image: men
  },
  {
    id: 3,
    title: "Exceptional service delivery",
    text: "From planning to deployment, Abilio’s team demonstrated professionalism and deep expertise. Their dedication is evident in the quality of their work.",
    borderColor: "#2962FF",
    image: women
  },
  {
    id: 4,
    title: "Reliable and proactive partner",
    text: "We've seen tangible results since bringing Abilio on board. Their proactive suggestions and solid technical skills have helped us scale fast.",
    borderColor: "#D50000",
    image: men2
  }
];

const TestimonialsPage = () => {
  const { isSmallScreen } = useResponsive()
  return (
    <>

      <Box sx={{ position: "sticky", top: 0, zIndex: 9999, backgroundColor: "#FFFFFF" }}>
        <NavbarInfo />
        <Navbar />
      </Box>
      <Box>
        <Header
          backgroundColor={'linear-gradient(90deg, #26D287E6 0%, #FFA200E6 100%)'}
          backgroundImage={services}
          title="Testimonials"
          description="Testimonials That Inspire and Empower"
        />
      </Box>

      <Container sx={{ py: 6 }}>
        <Grid container spacing={4}>
          {testimonials.map((testimonial) => (
            <Grid item xs={12} size={isSmallScreen ? 12 : 6} md={6} lg={4} key={testimonial.id}>
              <Card
                sx={{
                  height: '100%',
                  borderLeft: `6px solid ${testimonial.borderColor}`,
                  borderRadius: 2,
                  boxShadow: 3,
                  backgroundColor: '#f1f5f9',
                }}
              >
                <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Avatar
                    src={testimonial.image}
                    alt="customer"
                    sx={{ width: 60, height: 60 }}
                  />
                  <Typography variant="h6" fontWeight="bold">
                    {testimonial.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#333' }}>
                    {testimonial.text}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
      <Footer />
    </>
  );
};

export default TestimonialsPage;
