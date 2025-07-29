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
import abilioheader from '../../Assets/Images/abilioheader.png';

function renderContent(content) {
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
  const blog = Blogsdata.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <Box>
        <Helmet>
          <title>Blogs | Abilio IT Solutions</title>
          <meta name="description" content="The requested blog post could not be found." />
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
      <Box sx={{ py: 5 }}>
        {/* <Header
          backgroundColor="linear-gradient(90deg, rgba(20, 108, 69, 0.9) 0%, rgba(38, 210, 135, 0.9) 100%)"
          backgroundImage={abilioheader}
          title="Blog"
            description="While we're good with our services, there are simpler ways for us to get in touch and answer your questions."
          /> */}
      </Box>
      <Container maxWidth="md" sx={{ mt: 1, mb: 8 }}>
        <Box sx={{ mb: 3 }}>
          <img
            src={blog.image}
            alt={blog.title}
            style={{ width: '100%', height: 260, objectFit: 'contain', borderRadius: 12 }}
          />
        </Box>
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500, mb: 1, display: 'block' }}>
          {blog.date}
        </Typography>
        <Stack direction="row" spacing={1} mb={2}>
          {blog.tags.map((tag) => (
            <Chip key={tag} label={tag} size="small" sx={{ fontWeight: 700, bgcolor: '#fff', color: '#1976d2', border: '1.5px solid #1976d2', borderRadius: 1.5, px: 0.5, fontSize: 13 }} />
          ))}
        </Stack>
        <Typography variant="h3" sx={{ fontWeight: 700, mb: 2, mt: 1 }}>
          {blog.title}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ fontSize: 17, mb: 2 }}>
          {blog.excerpt}
        </Typography>
        <Box sx={{ mt: 3 }}>
          {blog.content && renderContent(blog.content)}
        </Box>
      </Container>
      <Footer />
    </>
  );
};

export default BlogDetail; 