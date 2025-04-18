import React from 'react';
import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  Avatar,
  Button
} from '@mui/material';
import Header from '../../Common/Header';
import services from '../../Assets/Images/Service-background.png';

// Testimonials data
const testimonials = [
  {
    id: 1,
    title: "Help us improve our productivity",
    text: "Abilio has changed epargati for the better. Our activities have advanced as a result of their superior IT solutions. Their experience in artificial intelligence, data science, and cybersecurity has strengthened our company's defences.",
    borderColor: "#00C853",
    image: "/mnt/data/64861219-da49-4859-b9e5-ce181fd2899a.png"
  },
  {
    id: 2,
    title: "Transformed our operations",
    text: "Partnering with Abilio helped us streamline key workflows and improved our operational efficiency. The support team is always responsive, and their custom solutions have been a game changer.",
    borderColor: "#FFAB00",
    image: "/mnt/data/1b6afa8b-e887-4402-8833-0d70036d2c2f.png"
  },
  {
    id: 3,
    title: "Exceptional service delivery",
    text: "From planning to deployment, Abilio’s team demonstrated professionalism and deep expertise. Their dedication is evident in the quality of their work.",
    borderColor: "#2962FF",
    image: "/mnt/data/1b6afa8b-e887-4402-8833-0d70036d2c2f.png"
  },
  {
    id: 4,
    title: "Reliable and proactive partner",
    text: "We've seen tangible results since bringing Abilio on board. Their proactive suggestions and solid technical skills have helped us scale fast.",
    borderColor: "#D50000",
    image: "/mnt/data/64861219-da49-4859-b9e5-ce181fd2899a.png"
  }
];

const TestimonialsPage = () => {
  return (
    <>
      <Box>
        <Header
          backgroundColor={'linear-gradient(90deg, #26D287E6 0%, #FFA200E6 100%)'}
          backgroundImage={services}
          title="About Us"
          description="Testimonials That Inspire and Empower"
        />
      </Box>

      <Container sx={{ py: 6 }}>
        {/* First Row */}
        <Box sx={{ display: 'flex', gap: 4, mb: 4, flexWrap: 'wrap' }}>
          {testimonials.slice(0, 2).map((testimonial) => (
            <Box key={testimonial.id} sx={{ flex: '1 1 45%' }}>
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
            </Box>
          ))}
        </Box>

        {/* Second Row */}
        <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {testimonials.slice(2, 4).map((testimonial) => (
            <Box key={testimonial.id} sx={{ flex: '1 1 45%' }}>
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
            </Box>
          ))}
        </Box>

       
      </Container>
    </>
  );
};

export default TestimonialsPage;
