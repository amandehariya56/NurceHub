/**
 * Features Page - Detailed features of Viscera platform
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  Stack,
  Chip,
} from '@mui/material';
import {
  Work as WorkIcon,
  Speed as SpeedIcon,
  Security as SecurityIcon,
  LocalHospital as HospitalIcon,
  Notifications as NotificationsIcon,
  Chat as ChatIcon,
  Assessment as AssessmentIcon,
  CloudUpload as CloudUploadIcon,
  Search as SearchIcon,
  Verified as VerifiedIcon,
  Support as SupportIcon,
  MobileFriendly as MobileIcon,
  ArrowBack as ArrowBackIcon,
} from '@mui/icons-material';

const FeaturesPage = () => {
  const navigate = useNavigate();

  const nurseFeatures = [
    { icon: <SearchIcon />, title: 'Smart Job Search', desc: 'Advanced filters to find jobs by location, specialty, salary, and shift type.', color: '#6366f1' },
    { icon: <SpeedIcon />, title: 'One-Click Apply', desc: 'Apply to multiple positions instantly with your pre-built profile.', color: '#ec4899' },
    { icon: <NotificationsIcon />, title: 'Job Alerts', desc: 'Get notified instantly when new jobs match your preferences.', color: '#14b8a6' },
    { icon: <ChatIcon />, title: 'Direct Messaging', desc: 'Chat directly with recruiters and hiring managers.', color: '#f59e0b' },
    { icon: <AssessmentIcon />, title: 'Salary Insights', desc: 'Compare salaries across facilities and negotiate better offers.', color: '#8b5cf6' },
    { icon: <CloudUploadIcon />, title: 'Document Storage', desc: 'Store licenses, certifications, and resumes securely in one place.', color: '#06b6d4' },
  ];

  const recruiterFeatures = [
    { icon: <WorkIcon />, title: 'Easy Job Posting', desc: 'Create and publish job listings in minutes with our intuitive interface.', color: '#6366f1' },
    { icon: <SearchIcon />, title: 'Candidate Search', desc: 'Search our database of 50,000+ qualified nurses with advanced filters.', color: '#ec4899' },
    { icon: <VerifiedIcon />, title: 'Verified Profiles', desc: 'All nurse profiles are verified with credentials and background checks.', color: '#14b8a6' },
    { icon: <AssessmentIcon />, title: 'Analytics Dashboard', desc: 'Track job performance, applicant metrics, and hiring trends.', color: '#f59e0b' },
    { icon: <ChatIcon />, title: 'Bulk Messaging', desc: 'Reach out to multiple candidates efficiently with templates.', color: '#8b5cf6' },
    { icon: <HospitalIcon />, title: 'Organization Branding', desc: 'Showcase your facility with custom branding and media.', color: '#06b6d4' },
  ];

  const platformFeatures = [
    { icon: <SecurityIcon />, title: 'Enterprise Security', desc: 'Bank-level encryption and HIPAA-compliant data protection.' },
    { icon: <MobileIcon />, title: 'Mobile Responsive', desc: 'Access from any device - desktop, tablet, or smartphone.' },
    { icon: <SupportIcon />, title: '24/7 Support', desc: 'Dedicated support team available around the clock.' },
  ];

  const FeatureCard = ({ icon, title, desc, color }) => (
    <Card sx={{ p: 3, height: '100%', borderRadius: 3, border: '1px solid #e2e8f0', boxShadow: 'none', transition: 'all 0.3s', '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' } }}>
      <Box sx={{ width: 56, height: 56, borderRadius: 2, bgcolor: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2, '& svg': { fontSize: 28, color } }}>
        {icon}
      </Box>
      <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b', mb: 1 }}>{title}</Typography>
      <Typography variant="body2" sx={{ color: '#64748b', lineHeight: 1.7 }}>{desc}</Typography>
    </Card>
  );

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#fafafa' }}>
      {/* Header */}
      <Box sx={{ bgcolor: 'white', borderBottom: '1px solid #e2e8f0', py: 2 }}>
        <Container maxWidth="lg">
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/')} sx={{ color: '#64748b' }}>Back to Home</Button>
            <Typography variant="h6" sx={{ fontWeight: 800, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>VISCERA</Typography>
            <Button variant="contained" onClick={() => navigate('/signup')} sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: 2 }}>Get Started</Button>
          </Stack>
        </Container>
      </Box>

      {/* Hero */}
      <Box sx={{ py: 8, background: 'linear-gradient(180deg, #f8faff 0%, #fafafa 100%)' }}>
        <Container maxWidth="lg" sx={{ textAlign: 'center' }}>
          <Chip label="Features" sx={{ mb: 2, bgcolor: 'rgba(102, 126, 234, 0.1)', color: '#667eea', fontWeight: 600 }} />
          <Typography variant="h2" sx={{ fontWeight: 800, color: '#1e293b', mb: 2 }}>Powerful Features for Everyone</Typography>
          <Typography variant="h6" sx={{ color: '#64748b', maxWidth: 600, mx: 'auto' }}>
            Whether you are a nurse looking for opportunities or a recruiter seeking talent, we have got you covered.
          </Typography>
        </Container>
      </Box>

      {/* Nurse Features */}
      <Box sx={{ py: 8, bgcolor: 'white' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b', mb: 1, textAlign: 'center' }}>For Nurses</Typography>
          <Typography variant="body1" sx={{ color: '#64748b', mb: 6, textAlign: 'center' }}>Tools designed to accelerate your nursing career</Typography>
          <Grid container spacing={3}>
            {nurseFeatures.map((f, i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <FeatureCard {...f} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Recruiter Features */}
      <Box sx={{ py: 8, bgcolor: '#f8faff' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b', mb: 1, textAlign: 'center' }}>For Recruiters</Typography>
          <Typography variant="body1" sx={{ color: '#64748b', mb: 6, textAlign: 'center' }}>Streamline your hiring process and find top talent</Typography>
          <Grid container spacing={3}>
            {recruiterFeatures.map((f, i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <FeatureCard {...f} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Platform Features */}
      <Box sx={{ py: 8, bgcolor: 'white' }}>
        <Container maxWidth="md">
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b', mb: 6, textAlign: 'center' }}>Platform Benefits</Typography>
          <Grid container spacing={4}>
            {platformFeatures.map((f, i) => (
              <Grid item xs={12} md={4} key={i}>
                <Box sx={{ textAlign: 'center' }}>
                  <Box sx={{ width: 70, height: 70, borderRadius: '50%', bgcolor: 'rgba(102, 126, 234, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 2, '& svg': { fontSize: 32, color: '#667eea' } }}>{f.icon}</Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b', mb: 1 }}>{f.title}</Typography>
                  <Typography variant="body2" sx={{ color: '#64748b' }}>{f.desc}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA */}
      <Box sx={{ py: 8, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="h4" sx={{ fontWeight: 800, color: 'white', mb: 2 }}>Ready to Experience These Features?</Typography>
          <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.9)', mb: 4 }}>Join thousands of nurses and recruiters already on Viscera</Typography>
          <Button variant="contained" size="large" onClick={() => navigate('/signup')} sx={{ bgcolor: 'white', color: '#667eea', fontWeight: 700, px: 5, '&:hover': { bgcolor: '#f8fafc' } }}>
            Get Started Free
          </Button>
        </Container>
      </Box>
    </Box>
  );
};

export default FeaturesPage;

