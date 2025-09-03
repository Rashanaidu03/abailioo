import React from 'react';
import { useParams } from 'react-router-dom';
import { Box, Typography, Container, Chip, Stack } from '@mui/material';
import { Helmet } from 'react-helmet';
import NavbarInfo from '../../Components/NavbarInfo';
import Navbar from '../../Components/Navbar';
import Footer from '../../Components/Footer';
import useResponsive from '../../Hooks/useResponsive';
import Blogsdata from '../../Json/Blogsdata';
import Header from '../../Common/Header';

function renderContent(content) {
  // Check if content contains HTML tags
  if (content.includes('<') && content.includes('>')) {
    // If content contains HTML, render it directly
    return (
      <Box 
        sx={{ 
          mt: 3,
          '& h2': {
            fontSize: '1.75rem',
            fontWeight: 700,
            mb: 2, mt: 4,
            color: '#1976d2'
          },
          '& h3': {
            fontSize: '1.5rem',
            fontWeight: 600,
            mb: 1.5,
            mt: 3,
            color: '#000'
          },
          '& p': {
            fontSize: '1rem',
            lineHeight: 1.6,
            mb: 2,
            color: '#000'
          },
          '& ul': {
            mb: 2,
            pl: 3
          },
          '& li': {
            mb: 0.5,
            fontSize: '1rem',
            lineHeight: 1.6
          },
          '& strong': {
            fontWeight: 600,
            color: '#000'
          }
        }}
        dangerouslySetInnerHTML={{ __html: content  }}
      />
    );
  }

  // Fallback to original text parsing for non-HTML content
  return content.split(/\n\n+/).map((para, idx) => {
    if (/^\d+\./.test(para.trim())) {
      return (
        <Typography key={idx} component="div" sx={{ mb: 2 }}>
          {para.split(/\n/).map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </Typography>
      );
    }
    if (/^- /.test(para.trim())) {
      return (
        <ul key={idx} style={{ marginBottom: 16 }}>
          {para.split(/\n/).map((line, i) => line.startsWith('- ')
            ? <li key={i}><Typography variant="body1" component="span">{line.slice(2)}</Typography></li>
            : null)}
        </ul>
      );
    }
    if (para.trim().match(/^[A-Z][^\n]{0,60}:$/)) {
      return <Typography key={idx} variant="h6" sx={{ fontWeight: 700, mt: 3, mb: 1 }}>{para.trim()}</Typography>;
    }
    return <Typography key={idx} variant="body1" sx={{ mb: 2 }}>{para}</Typography>;
  });
}


const BlogDetail = () => {
  const { slug } = useParams();
  const { isSmallScreen } = useResponsive();
  const blog = Blogsdata.find(b => b.slug === slug);

  if (!blog) {
    return (
      <Box>
        <Helmet>
          <title>Blogs | Abilio IT Solutions</title>
          <meta name="blog" content="The requested blog post could not be found." />
        </Helmet>
        <NavbarInfo />
        <Navbar />
        <Container sx={{ mt: 8, mb: 8 }}>
          <Typography variant="h4" color="error" align="center">Blog Not Found</Typography>
        </Container>
        <Footer />
      </Box>
    );
  }

  return (
    <>
      <Helmet>
        <title>{blog.title} | Abilio IT Solutions</title>
        <meta name="description" content={blog.excerpt} />
      </Helmet>
      <Box sx={{ position: 'sticky', top: 0, zIndex: 9999, backgroundColor: '#FFFFFF' }}>
        <NavbarInfo />
        <Navbar />
      </Box>
      <Box sx={{ py: 2 }}>
        {/* If you want to add the header back, uncomment below and adjust props */}
        {/*
        <Header
          backgroundColor="linear-gradient(90deg, rgba(20, 108, 69, 0.9) 0%, rgba(38, 210, 135, 0.9) 100%)"
          backgroundImage={abilioheader}
          title="Blog"
          description="While we're good with our services, there are simpler ways for us to get in touch and answer your questions."
        />
        */}
      </Box>
      <Container maxWidth="md" sx={{ mb: 8 }}>
        <Box sx={{ mb: 3 }}>
          <img
            src={blog.image}
            alt={blog.title}
            style={{ width: '100%', height: 360, objectFit: 'contain', borderRadius: 12 }}
          />
        </Box>
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500, mb: 1, display: 'block' }}>
          {blog.date}
        </Typography>
        <Stack direction="row" spacing={1} mb={2}>
          {blog.tags.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              size="small"
              sx={{
                fontWeight: 700,
                bgcolor: '#fff',
                color: '#1976d2',
                border: '1.5px solid #1976d2',
                borderRadius: 1.5,
                px: 0.5,
                fontSize: 13
              }}
            />
          ))}
        </Stack>
        <Typography variant="h3" sx={{ fontWeight: 700, mb: 2, mt: 1 }}>
          {blog.title}
        </Typography>
        <Typography variant="body1" color="#000" sx={{ fontSize: 17, mb: 2 }}>
          {blog.excerpt}
        </Typography>
        <Box sx={{ mt: 3 }} color="#000"  >
          {blog.content && renderContent(blog.content)}
        </Box>
      </Container>
      <Footer />
    </>
  );
};

export default BlogDetail;
