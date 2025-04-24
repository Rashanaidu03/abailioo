import { Box, Container, Grid, Paper, Typography } from '@mui/material';
import React from 'react';
import AdsClickIcon from '@mui/icons-material/AdsClick';
import WorkIcon from '@mui/icons-material/Work';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import BarChartIcon from '@mui/icons-material/BarChart';
import MessageIcon from '@mui/icons-material/Message';
import SettingsIcon from '@mui/icons-material/Settings';

// const data = [
//   {
//     title: "Define Your Goals",
//     description: "Clarify your business objectives and how digital marketing can help you achieve them.",
//     icon: <AdsClickIcon />,
//     borderColor: "blue",
//   },
//   {
//     title: "Check Their Industry Expertise",
//     description: "Ensure the company has relevant experience in your field or industry.",
//     icon: <WorkIcon />,
//     borderColor: "blue",
//   },
//   {
//     title: "Evaluate Their Unique Offerings",
//     description: "Look for value-added tools and strategies that help you make data-driven decisions.",
//     icon: <ThumbUpIcon />,
//     borderColor: "blue",
//   },
//   {
//     title: "Analyze Their Data Practices",
//     description: "Choose an company that incorporates data and analytics into their marketing strategies.",
//     icon: <BarChartIcon />,
//     borderColor: "blue",
//   },
//   {
//     title: "Assess Communication Skills",
//     description: "Effective communication is key to a successful partnership with any company.",
//     icon: <MessageIcon />,
//     borderColor: "blue",
//   },
//   {
//     title: "Explore Their Service Portfolio",
//     description: "Check if their range of services aligns with your business goals and can be integrated into a cohesive strategy.",
//     icon: <SettingsIcon />,
//     borderColor: "blue",
//   },
// ];

const data = [
  {
    title: "Define Your Goals",
    description: "Identify the specific objectives you want to achieve through digital marketing. Establish a clear roadmap to align your business vision with measurable outcomes.",
    icon: <AdsClickIcon />,
    borderColor: "blue",
  },
  {
    title: "Check Their Industry Expertise",
    description: "Ensure the company has proven experience in your industry. Their understanding of industry trends and challenges can significantly impact the success of your campaigns.",
    icon: <WorkIcon />,
    borderColor: "blue",
  },
  {
    title: "Evaluate Their Unique Offerings",
    description: "Analyze the company's standout tools, innovative strategies, and customized solutions that enable you to make well-informed, data-driven decisions.",
    icon: <ThumbUpIcon />,
    borderColor: "blue",
  },
  {
    title: "Analyze Their Data Practices",
    description: "Opt for an company that uses advanced data analytics and insights to optimize marketing strategies, improve ROI, and guide decision-making.",
    icon: <BarChartIcon />,
    borderColor: "blue",
  },
  {
    title: "Assess Communication Skills",
    description: "Strong communication is crucial for collaboration. Choose an company that maintains transparency, provides regular updates, and responds promptly to your queries.",
    icon: <MessageIcon />,
    borderColor: "blue",
  },
  {
    title: "Explore Their Service Portfolio",
    description: "Review the range of services they offer to ensure alignment with your business goals. A diverse and integrated service portfolio is essential for a cohesive strategy.",
    icon: <SettingsIcon />,
    borderColor: "blue",
  },
];

const Project = () => {
  return (
    <Container maxWidth="lg" style={{ padding: '4rem 0' }}>
      <Typography variant="h4" sx={{ marginBottom: '18px', textAlign: 'center', fontWeight: 'bold', color: "primary.main", lineHeight: 1 }}>
        The Ideal Digital Marketing Partner for Your Project
      </Typography>
      <Typography variant="h6" align="center" paragraph>
        Choosing the right digital marketing company plays a significant role in your project's success. Value-oriented agencies are more than just service providers, as they are geared to meaningful results that align with your business goals.<br /> Here is how you can find your right partner for your needs in digital marketing:
      </Typography>
      <Grid container spacing={4} mt={2}>
        {data.map((item, index) => (
          <Grid item size={{ xs: 12, sm: 6, md: 4 }} key={index}>
            <Paper
              elevation={3}
              sx={{
                padding: '1.5rem',
                textAlign: 'center',
                borderTop: `4px solid ${item.borderColor}`,
                height: '260px',
                transition: 'background-color 0.3s ease, color 0.3s ease',
                '&:hover': {
                  backgroundColor: 'primary.main',
                  color: 'white',
                },
                '&:hover .icon-box': {
                  backgroundColor: 'white',
                  color: 'primary.main',
                },
              }}
            >
              <Box
                className="icon-box"
                sx={{
                  backgroundColor: 'blue',
                  color: 'white',
                  borderRadius: '50%',
                  width: '4rem',
                  height: '4rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem',
                  transition: 'background-color 0.3s ease, color 0.3s ease',
                }}
              >
                {item.icon}
              </Box>
              <Typography variant="h6" gutterBottom>
                {item.title}
              </Typography>
              <Typography variant="body2">
                {item.description}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Project;
