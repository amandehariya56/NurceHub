/**
 * How It Works Page - Step by step guide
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
  Stepper,
  Step,
  StepLabel,
  StepContent,
} from '@mui/material';
import {
  PersonAdd as PersonAddIcon,
  Edit as EditIcon,
  Search as SearchIcon,
  Send as SendIcon,
  Handshake as HandshakeIcon,
  Work as WorkIcon,
  ArrowBack as ArrowBackIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';

const HowItWorksPage = () => {
  const navigate = useNavigate();

  const nurseSteps = [
    { icon: <PersonAddIcon />, title: 'Create Your Account', desc: 'Sign up for free in under 2 minutes. Just your email and basic info to get started.', color: '#6366f1' },
    { icon: <EditIcon />, title: 'Build Your Profile', desc: 'Add your experience, skills, licenses, and preferences. Upload your resume and certifications.', color: '#ec4899' },
    { icon: <SearchIcon />, title: 'Browse Jobs', desc: 'Search through thousands of nursing positions. Filter by location, specialty, salary, and more.', color: '#14b8a6' },
    { icon: <SendIcon />, title: 'Apply with One Click', desc: 'Found a job you love? Apply instantly with your complete profile. No repetitive forms.', color: '#f59e0b' },
    { icon: <HandshakeIcon />, title: 'Connect & Interview', desc: 'Chat with recruiters, schedule interviews, and negotiate offers all in one place.', color: '#8b5cf6' },
    { icon: <WorkIcon />, title: 'Land Your Dream Job', desc: 'Accept your offer and start your new nursing career. We will be here for your next move too!', color: '#06b6d4' },
  ];

  const recruiterSteps = [
    { icon: <PersonAddIcon />, title: 'Create Recruiter Account', desc: 'Sign up and verify your organization. Get access to our talent pool.', color: '#6366f1' },
    { icon: <EditIcon />, title: 'Set Up Your Organization', desc: 'Add your facility details, branding, and team members.', color: '#ec4899' },
    { icon: <WorkIcon />, title: 'Post Job Listings', desc: 'Create detailed job postings with requirements, benefits, and salary ranges.', color: '#14b8a6' },
    { icon: <SearchIcon />, title: 'Search Candidates', desc: 'Browse our database of verified nurses. Use filters to find perfect matches.', color: '#f59e0b' },
    { icon: <SendIcon />, title: 'Reach Out', desc: 'Message candidates directly. Use templates for efficient outreach.', color: '#8b5cf6' },
    { icon: <HandshakeIcon />, title: 'Hire Top Talent', desc: 'Conduct interviews, make offers, and onboard your new nurses seamlessly.', color: '#06b6d4' },
  ];

  const faqs = [
    { q: 'Is it free for nurses?', a: 'Yes! Viscera is completely free for nurses. No hidden fees, no premium tiers.' },
    { q: 'How long does it take to get hired?', a: 'On average, nurses find and accept a new position within 2-4 weeks on our platform.' },
    { q: 'Are the jobs verified?', a: 'Yes, all job postings are verified by our team to ensure legitimacy and accuracy.' },
    { q: 'Can I use it on my phone?', a: 'Absolutely! Our platform is fully mobile-responsive and works great on all devices.' },
  ];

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
          <Chip label="How It Works" sx={{ mb: 2, bgcolor: 'rgba(102, 126, 234, 0.1)', color: '#667eea', fontWeight: 600 }} />
          <Typography variant="h2" sx={{ fontWeight: 800, color: '#1e293b', mb: 2 }}>Simple Steps to Success</Typography>
          <Typography variant="h6" sx={{ color: '#64748b', maxWidth: 600, mx: 'auto' }}>
            Getting started is easy. Follow these simple steps and you will be on your way to your dream nursing career.
          </Typography>
        </Container>
      </Box>

      {/* Nurse Steps */}
      <Box sx={{ py: 8, bgcolor: 'white' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b', mb: 1, textAlign: 'center' }}>For Nurses</Typography>
          <Typography variant="body1" sx={{ color: '#64748b', mb: 6, textAlign: 'center' }}>Your journey to a new nursing position</Typography>
          <Grid container spacing={4}>
            {nurseSteps.map((step, i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <Card sx={{ p: 3, height: '100%', borderRadius: 3, position: 'relative', overflow: 'visible', border: '1px solid #e2e8f0', boxShadow: 'none' }}>
                  <Box sx={{ position: 'absolute', top: -15, left: 20, width: 30, height: 30, borderRadius: '50%', bgcolor: step.color, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14 }}>
                    {i + 1}
                  </Box>
                  <Box sx={{ mt: 2, mb: 2, '& svg': { fontSize: 40, color: step.color } }}>{step.icon}</Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b', mb: 1 }}>{step.title}</Typography>
                  <Typography variant="body2" sx={{ color: '#64748b', lineHeight: 1.7 }}>{step.desc}</Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Recruiter Steps */}
      <Box sx={{ py: 8, bgcolor: '#f8faff' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b', mb: 1, textAlign: 'center' }}>For Recruiters</Typography>
          <Typography variant="body1" sx={{ color: '#64748b', mb: 6, textAlign: 'center' }}>Streamlined hiring process</Typography>
          <Grid container spacing={4}>
            {recruiterSteps.map((step, i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <Card sx={{ p: 3, height: '100%', borderRadius: 3, position: 'relative', overflow: 'visible', border: '1px solid #e2e8f0', boxShadow: 'none' }}>
                  <Box sx={{ position: 'absolute', top: -15, left: 20, width: 30, height: 30, borderRadius: '50%', bgcolor: step.color, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14 }}>
                    {i + 1}
                  </Box>
                  <Box sx={{ mt: 2, mb: 2, '& svg': { fontSize: 40, color: step.color } }}>{step.icon}</Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b', mb: 1 }}>{step.title}</Typography>
                  <Typography variant="body2" sx={{ color: '#64748b', lineHeight: 1.7 }}>{step.desc}</Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* FAQ */}
      <Box sx={{ py: 8, bgcolor: 'white' }}>
        <Container maxWidth="md">
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b', mb: 6, textAlign: 'center' }}>Frequently Asked Questions</Typography>
          <Grid container spacing={3}>
            {faqs.map((faq, i) => (
              <Grid item xs={12} sm={6} key={i}>
                <Card sx={{ p: 3, height: '100%', borderRadius: 3, border: '1px solid #e2e8f0', boxShadow: 'none' }}>
                  <Stack direction="row" spacing={1} alignItems="flex-start" sx={{ mb: 1 }}>
                    <CheckCircleIcon sx={{ color: '#22c55e', fontSize: 20, mt: 0.3 }} />
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#1e293b' }}>{faq.q}</Typography>
                  </Stack>
                  <Typography variant="body2" sx={{ color: '#64748b', pl: 3.5 }}>{faq.a}</Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA */}
      <Box sx={{ py: 8, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="h4" sx={{ fontWeight: 800, color: 'white', mb: 2 }}>Ready to Get Started?</Typography>
          <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.9)', mb: 4 }}>Join Viscera today and take the first step towards your dream career</Typography>
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button variant="contained" size="large" onClick={() => navigate('/signup')} sx={{ bgcolor: 'white', color: '#667eea', fontWeight: 700, px: 4, '&:hover': { bgcolor: '#f8fafc' } }}>
              Sign Up as Nurse
            </Button>
            <Button variant="outlined" size="large" onClick={() => navigate('/signup')} sx={{ borderColor: 'white', color: 'white', fontWeight: 600, px: 4, '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}>
              Sign Up as Recruiter
            </Button>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
};

export default HowItWorksPage;

