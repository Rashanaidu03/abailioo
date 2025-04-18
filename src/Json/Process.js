
// const timelineData = [
//     {
//         slugName:"",
//         title: "App Concept Analysis",
//         highlight: true,
//         content: `<p>Understand the concept and how it fits the business needs</p>
//               <ul>
//                 <li>Unleash the business needs</li>
//                 <li>Design the Prototype</li>
//               </ul>`,
//         icon: "lightbulb"
//     },
//     {
//         title: "App Development Cycle",
//         content: `<ul>
//                 <li>Design the app layout</li>
//                 <li>Create the API</li>
//                 <li>Conduct the QA Testing process</li>
//               </ul>`,
//         icon: "developer_mode"
//     },
//     {
//         title: "Vigorous Testing Process",
//         content: `<ul>
//                 <li>Identify the app bugs & crashes</li>
//                 <li>Test the app performance on the real-time network</li>
//                 <li>Assess the app health throughout to create a bug-free experience</li>
//               </ul>`,
//         icon: "bug_report"
//     },
//     {
//         title: "After App Launch Support & Assistance",
//         content: `<ul>
//                 <li>Assist in submitting the app on store</li>
//                 <li>Scan the mobile app closely</li>
//                 <li>Stay Accessible 24×7×365</li>
//               </ul>`,
//         icon: "support_agent"
//     }
// ];

// export default timelineData;


// import React, { useState } from 'react';
// import {
//   Box,
//   Typography,
//   Card,
//   CardContent,
//   Select,
//   MenuItem,
//   FormControl,
//   InputLabel,
//   Stepper,
//   Step,
//   StepLabel,
//   StepContent
// } from '@mui/material';
// import {
//   Lightbulb,
//   DeveloperMode,
//   BugReport,
//   SupportAgent,
//   Search,
//   InsertDriveFile,
//   DesignServices,
//   Notes,
//   Code,
//   Build
// } from '@mui/icons-material';

// const icons = {
//   lightbulb: <Lightbulb />,
//   developer_mode: <DeveloperMode />,
//   bug_report: <BugReport />,
//   support_agent: <SupportAgent />,
//   search: <Search />,
//   insert_drive_file: <InsertDriveFile />,
//   design_services: <DesignServices />,
//   notes: <Notes />,
//   code: <Code />,
//   build: <Build />
// };

// const data = {
//   appDevelopment: [
//     {
//       title: 'App Concept Analysis',
//       highlight: true,
//       content: `<p>Understand the concept and how it fits the business needs</p><ul><li>Unleash the business needs</li><li>Design the Prototype</li></ul>`,
//       icon: 'lightbulb'
//     },
//     {
//       title: 'App Development Cycle',
//       content: `<ul><li>Design the app layout</li><li>Create the API</li><li>Conduct the QA Testing process</li></ul>`,
//       icon: 'developer_mode'
//     },
//     {
//       title: 'Vigorous Testing Process',
//       content: `<ul><li>Identify the app bugs & crashes</li><li>Test the app performance on the real-time network</li><li>Assess the app health throughout to create a bug-free experience</li></ul>`,
//       icon: 'bug_report'
//     },
//     {
//       title: 'After App Launch Support & Assistance',
//       content: `<ul><li>Assist in submitting the app on store</li><li>Scan the mobile app closely</li><li>Stay Accessible 24×7×365</li></ul>`,
//       icon: 'support_agent'
//     }
//   ],
//   webDesign: [
//     {
//       title: 'Information Gathering',
//       highlight: true,
//       content: `<ul><li>Set Goals for the Website</li><li>Define website’s target audience</li></ul>`,
//       icon: 'search'
//     },
//     {
//       title: 'Planning',
//       content: `<ul><li>Create a Sitemap Sketch</li><li>Create a Wireframe/mock-up</li></ul>`,
//       icon: 'insert_drive_file'
//     },
//     {
//       title: 'Design',
//       content: `<ul><li>Create colorful page layouts</li><li>Review wireframes</li><li>Get client feedback on the layouts</li><li>Change the layout when required</li></ul>`,
//       icon: 'design_services'
//     },
//     {
//       title: 'Content Writing and Assembly',
//       content: `<ul><li>Create new content</li><li>Get Content ready for migration</li></ul>`,
//       icon: 'notes'
//     },
//     {
//       title: 'Coding',
//       content: `<ul><li>Build and Deploy Website</li><li>Add special features and interactivity</li><li>SEO for the website</li></ul>`,
//       icon: 'code'
//     },
//     {
//       title: 'Testing, Review and Launch',
//       content: `<ul><li>Test The Created Website & Bug Report</li><li>Final Round of Pre-launch Testing Done</li><li>Upload The Website to Server</li></ul>`,
//       icon: 'bug_report'
//     },
//     {
//       title: 'Maintenance and Regular Updating',
//       content: `<ul><li>Add user report system</li><li>Keep updated</li><li>Keep website up-to-date</li></ul>`,
//       icon: 'build'
//     }
//   ],
//   marketingStrategy: [
//     {
//       title: 'Setup and Strategy',
//       highlight: true,
//       content: `<ul><li>Understanding our Audience</li><li>Analyzing current channels performance</li><li>Define success and set realistic goals</li></ul>`,
//       icon: 'search'
//     },
//     {
//       title: 'Implementation & Traction',
//       content: `<ul><li>Transform touch points to conversation</li><li>Gain traction on social media sites</li><li>Gain responses to call to action</li></ul>`,
//       icon: 'insert_drive_file'
//     },
//     {
//       title: 'Positioning',
//       content: `<ul><li>Convert conversation points to conversion & points</li><li>Gain positions on search engines</li><li>Develop brand loyalty</li></ul>`,
//       icon: 'design_services'
//     },
//     {
//       title: 'Measuring Results and & KPI’s',
//       content: `<ul><li>Measuring the effectiveness of the strategies</li><li>Data Visualization</li><li>Identifying opportunities</li></ul>`,
//       icon: 'notes'
//     },
//     {
//       title: 'Expansion',
//       content: `<ul><li>Stabilize position on search engines</li><li>Establish some recognition as a thought leader</li><li>Gain brand power</li></ul>`,
//       icon: 'code'
//     },
//     {
//       title: 'Viral Growth',
//       content: `<ul><li>Delivering value to your ideal audience</li><li>Further enhance your campaign</li><li>Expand networks exponentially through fan/follower networks</li></ul>`,
//       icon: 'bug_report'
//     }
//   ]
// };

// export default function TimelineViewer() {
//   const [timelineKey, setTimelineKey] = useState('appDevelopment');

//   const handleChange = (event) => {
//     setTimelineKey(event.target.value);
//   };

//   return (
//     <Box p={4}>
//       <FormControl fullWidth sx={{ mb: 4 }}>
//         <InputLabel>Select Timeline</InputLabel>
//         <Select value={timelineKey} onChange={handleChange} label="Select Timeline">
//           <MenuItem value="appDevelopment">App Development</MenuItem>
//           <MenuItem value="webDesign">Web Design</MenuItem>
//           <MenuItem value="marketingStrategy">Marketing Strategy</MenuItem>
//         </Select>
//       </FormControl>

//       <Stepper orientation="vertical" nonLinear>
//         {data[timelineKey].map((step, index) => (
//           <Step key={index} active={true}>
//             <StepLabel
//               icon={icons[step.icon]}
//               sx={{
//                 color: step.highlight ? 'primary.main' : 'text.primary',
//                 fontWeight: step.highlight ? 'bold' : 'normal'
//               }}
//             >
//               <Typography variant="h6">{step.title}</Typography>
//             </StepLabel>
//             <StepContent>
//               <Card variant="outlined" sx={{ mb: 2 }}>
//                 <CardContent>
//                   <div dangerouslySetInnerHTML={{ __html: step.content }} />
//                 </CardContent>
//               </Card>
//             </StepContent>
//           </Step>
//         ))}
//       </Stepper>
//     </Box>
//   );
// }


import app from '../Assets/Images/app.png'
import customer from '../Assets/Images/customersupport.png'
import optimization from '../Assets/Images/optimization.png'
import testing from '../Assets/Images/testing.png'

import imageone from '../Assets/Images/imageone.png'
import imagetwo from '../Assets/Images/imagetwo.png'
import imagethree from '../Assets/Images/imagethree.png'
import imagefour from '../Assets/Images/imagefour.png'
import imagefive from '../Assets/Images/imagefive.png'
import imagesix from '../Assets/Images/imagesix.png'
import imageseven from '../Assets/Images/imageseven.png'

import oneimage from '../Assets/Images/oneimage.png'
import twoimage from '../Assets/Images/twoimage.png'
import threeimage from '../Assets/Images/threeimage.png'
import fourimage from '../Assets/Images/fourimage.png'
import fiveimage from '../Assets/Images/fiveimage.png'
import siximage from '../Assets/Images/siximage.png'

const process = [
    {
        "slugName": "/services/mobile-app-development",
        "title": "App Concept Analysis",
        "highlight": true,
        "content": "<p>Gain a clear understanding of the app concept and align it with business objectives.</p><ul><li>Uncover the core business needs</li><li>Design a functional prototype</li></ul>",
        "icon": app
    },
    {
        "slugName": "/services/mobile-app-development",
        "title": "App Development Cycle",
        "highlight": true,
        "content": "<p>Design and develop the app structure for seamless functionality.</p><ul><li>Develop and integrate APIs</li><li>Execute thorough QA testing procedures</li></ul>",
        "icon": testing
    },
    {
        "slugName": "/services/mobile-app-development",
        "title": "Rigorous Testing Process",
        "highlight": true,
        "content": "<p>Identify bugs and crashes to ensure a flawless user experience.</p><ul><li>Test app performance under real-world conditions</li><li>Monitor overall app health to maintain quality</li></ul>",
        "icon": optimization
    },
    {
        "slugName": "/services/mobile-app-development",
        "title": "Post-Launch Support & Assistance",
        "highlight": true,
        "content": "<p>Provide continuous support and help with store deployment.</p><ul><li>Monitor the app performance post-launch</li><li>Offer round-the-clock assistance (24/7/365)</li></ul>",
        "icon": customer
    },


    {
        "slugName": "/services/web-development",
        "title": "Information Gathering",
        "highlight": true,
        "content": "<ul><li>Define website objectives clearly</li><li>Identify and understand the target audience</li></ul>",
        "icon": imageone
    },
    {
        "slugName": "/services/web-development",
        "title": "Planning",
        "highlight": true,
        "content": "<ul><li>Develop a clear sitemap structure</li><li>Create initial wireframes or mock-ups</li></ul>",
        "icon": imagetwo
    },
    {
        "slugName": "/services/web-development",
        "title": "Design",
        "highlight": true,
        "content": "<ul><li>Create visually appealing page layouts</li><li>Review and refine designs</li><li>Collect client feedback on designs</li><li>Adjust layouts based on feedback</li></ul>",
        "icon": imagethree
    },
    {
        "slugName": "/services/web-development",
        "title": "Content Writing and Assembly",
        "highlight": true,
        "content": "<ul><li>Generate engaging new content</li><li>Prepare content for seamless migration</li></ul>",
        "icon": imagefour
    },
    {
        "slugName": "/services/web-development",
        "title": "Coding",
        "highlight": true,
        "content": "<ul><li>Build and Deploy Website</li><li>Add Special Features and Interactivity</li><li>SEO for the website</li></ul>",
        "icon": imagefive
    },
    {
        "slugName": "/services/web-development",
        "title": "Coding",
        "highlight": true,
        "content": "<ul><li>Build and Deploy Website</li><li>Add Special Features and Interactivity</li><li>SEO for the website</li></ul>",
        "icon": imagefive
    },
    {
        "slugName": "/services/web-development",
        "title": "Testing, Review & Launch",
        "highlight": true,
        "content": "<ul><li>Thoroughly test the website to identify and document any bugs</li><li>Perform final regression testing to ensure everything works seamlessly</li><li>Launch the website by uploading it to the live server</li></ul>",
        "icon": imagesix
    },
    {
        "slugName": "/services/web-development",
        "title": "Maintenance & Regular Updates",
        "highlight": true,
        "content": "<ul><li>Integrate a user feedback and reporting system</li><li>Quickly resolve bugs and technical issues</li><li>Keep your website updated, secure, and running smoothly</li></ul>",
        "icon": imageseven
    },
    


    {
        "slugName": "/services/digital-marketing-and-seo",
        "title": "Setup and Strategy",
        "highlight": true,
        "content": "<ul><li>Identify and analyze your target audience</li><li>Evaluate current channel performance</li><li>Set realistic goals and define success metrics</li></ul>",
        "icon": oneimage
    },
    {
        "slugName": "/services/digital-marketing-and-seo",
        "title": "Implementation & Traction",
        "highlight": true,
        "content": "<ul><li>Convert audience touchpoints into meaningful interactions</li><li>Drive engagement across social media platforms</li><li>Encourage response through strategic calls to action</li></ul>",
        "icon": twoimage
    },
    {
        "slugName": "/services/digital-marketing-and-seo",
        "title": "Measuring Results & KPIs",
        "highlight": true,
        "content": "<ul><li>Evaluate the effectiveness of implemented strategies</li><li>Visualize performance data for clarity</li><li>Spot new opportunities based on insights</li></ul>",
        "icon": threeimage
    },
    {
        "slugName": "/services/digital-marketing-and-seo",
        "title": "Positioning",
        "highlight": true,
        "content": "<ul><li>Turn conversations into conversions</li><li>Improve search engine rankings</li><li>Strengthen brand loyalty and recognition</li></ul>",
        "icon": fourimage
    },
    {
        "slugName": "/services/digital-marketing-and-seo",
        "title": "Expansion",
        "highlight": true,
        "content": "<ul><li>Maintain top positions on search engines</li><li>Build recognition as an industry leader</li><li>Enhance overall brand authority</li></ul>",
        "icon": fiveimage
    },
    {
        "slugName": "/services/digital-marketing-and-seo",
        "title": "Viral Growth",
        "highlight": true,
        "content": "<ul><li>Deliver consistent value to your ideal audience</li><li>Optimize campaigns for further impact</li><li>Grow your reach through follower networks</li></ul>",
        "icon": siximage
    }
]


export default process