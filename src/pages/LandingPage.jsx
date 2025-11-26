/**
 * Landing Page - Premium homepage for Viscera/Nurse Hub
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
  CardContent,
  Avatar,
  Chip,
  Stack,
  IconButton,
} from '@mui/material';
import {
  Work as WorkIcon,
  PersonSearch as PersonSearchIcon,
  TrendingUp as TrendingUpIcon,
  Security as SecurityIcon,
  LocalHospital as HospitalIcon,
  Speed as SpeedIcon,
  Star as StarIcon,
  ArrowForward as ArrowForwardIcon,
  CheckCircle as CheckCircleIcon,
  Facebook as FacebookIcon,
  Twitter as TwitterIcon,
  LinkedIn as LinkedInIcon,
  Instagram as InstagramIcon,
} from '@mui/icons-material';

const LandingPage = () => {
  const navigate = useNavigate();

  const stats = [
    { value: '50K+', label: 'Active Nurses' },
    { value: '10K+', label: 'Job Listings' },
    { value: '5K+', label: 'Healthcare Facilities' },
    { value: '95%', label: 'Success Rate' },
  ];

  const features = [
    {
      icon: <WorkIcon />,
      title: 'Smart Job Matching',
      description: 'AI-powered matching connects you with perfect opportunities based on your skills and preferences.',
      color: '#6366f1',
    },
    {
      icon: <SpeedIcon />,
      title: 'Quick Apply',
      description: 'Apply to multiple positions with one click using your pre-built profile.',
      color: '#ec4899',
    },
    {
      icon: <HospitalIcon />,
      title: 'Top Facilities',
      description: 'Access exclusive positions at leading hospitals and healthcare centers.',
      color: '#14b8a6',
    },
    {
      icon: <SecurityIcon />,
      title: 'Verified & Secure',
      description: 'All job postings are verified. Your data is protected with enterprise security.',
      color: '#f59e0b',
    },
  ];

  const howItWorks = [
    { step: '01', title: 'Create Profile', desc: 'Build your professional nursing profile in minutes' },
    { step: '02', title: 'Browse Jobs', desc: 'Explore thousands of curated nursing opportunities' },
    { step: '03', title: 'Apply & Connect', desc: 'Apply instantly and connect with recruiters' },
    { step: '04', title: 'Get Hired', desc: 'Land your dream nursing position' },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'ICU Nurse, NYC',
      avatar: 'S',
      text: 'Found my dream job within 2 weeks! The platform made everything so easy.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'ER Nurse, LA',
      avatar: 'M',
      text: 'Best nursing job platform I have ever used. Highly recommend to all nurses!',
      rating: 5,
    },
    {
      name: 'Emily Davis',
      role: 'Pediatric Nurse, Chicago',
      avatar: 'E',
      text: 'The recruiter connections feature helped me negotiate a 20% higher salary.',
      rating: 5,
    },
  ];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#fafafa', overflow: 'hidden' }}>
      {/* Navbar */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          bgcolor: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(0,0,0,0.05)',
          py: 1.5,
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <HospitalIcon sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 800, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                VISCERA
              </Typography>
            </Box>
            <Stack direction="row" spacing={2} alignItems="center">
              <Button onClick={() => navigate('/features')} sx={{ color: '#64748b', fontWeight: 600 }}>Features</Button>
              <Button onClick={() => navigate('/how-it-works')} sx={{ color: '#64748b', fontWeight: 600 }}>How it Works</Button>
              <Button onClick={() => navigate('/about')} sx={{ color: '#64748b', fontWeight: 600 }}>About</Button>
              <Button onClick={() => navigate('/login')} sx={{ color: '#667eea', fontWeight: 600 }}>
                Login
              </Button>
              <Button
                variant="contained"
                onClick={() => navigate('/signup')}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: 2,
                  px: 3,
                  fontWeight: 600,
                  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                  '&:hover': {
                    boxShadow: '0 6px 20px rgba(102, 126, 234, 0.6)',
                  },
                }}
              >
                Get Started
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* Hero Section */}
      <Box
        sx={{
          pt: 18,
          pb: 12,
          background: 'linear-gradient(180deg, #f8faff 0%, #eef2ff 50%, #fafafa 100%)',
          position: 'relative',
        }}
      >
        {/* Decorative Elements */}
        <Box sx={{ position: 'absolute', top: 100, left: '5%', width: 300, height: 300, borderRadius: '50%', background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.05) 100%)', filter: 'blur(60px)' }} />
        <Box sx={{ position: 'absolute', top: 200, right: '10%', width: 200, height: 200, borderRadius: '50%', background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.1) 0%, rgba(251, 146, 60, 0.05) 100%)', filter: 'blur(50px)' }} />

        <Container maxWidth="lg" sx={{ position: 'relative' }}>
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Chip label="🎉 #1 Nursing Job Platform" sx={{ mb: 3, bgcolor: 'rgba(102, 126, 234, 0.1)', color: '#667eea', fontWeight: 600 }} />
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  fontWeight: 800,
                  lineHeight: 1.2,
                  mb: 3,
                  color: '#1e293b',
                }}
              >
                Your Dream{' '}
                <Box component="span" sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  Nursing Career
                </Box>{' '}
                Starts Here
              </Typography>
              <Typography variant="h6" sx={{ color: '#64748b', mb: 4, lineHeight: 1.8, fontWeight: 400 }}>
                Connect with top healthcare facilities, access exclusive job opportunities, and take the next step in your nursing career with confidence.
              </Typography>
              <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => navigate('/signup')}
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: 2,
                    px: 4,
                    py: 1.5,
                    fontSize: '1rem',
                    fontWeight: 600,
                    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
                    '&:hover': { boxShadow: '0 12px 35px rgba(102, 126, 234, 0.5)' },
                  }}
                >
                  Find Jobs Now
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => navigate('/signup')}
                  sx={{
                    borderColor: '#667eea',
                    color: '#667eea',
                    borderRadius: 2,
                    px: 4,
                    py: 1.5,
                    fontWeight: 600,
                    '&:hover': { bgcolor: 'rgba(102, 126, 234, 0.05)', borderColor: '#667eea' },
                  }}
                >
                  Post a Job
                </Button>
              </Stack>
              <Stack direction="row" spacing={3}>
                {[
                  'Free to join',
                  'No hidden fees',
                  '24/7 Support',
                ].map((item, i) => (
                  <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <CheckCircleIcon sx={{ color: '#22c55e', fontSize: 18 }} />
                    <Typography variant="body2" sx={{ color: '#64748b' }}>{item}</Typography>
                  </Box>
                ))}
              </Stack>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: -20,
                    right: -20,
                    width: '100%',
                    height: '100%',
                    borderRadius: 4,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    opacity: 0.1,
                  },
                }}
              >
                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&h=500&fit=crop"
                  alt="Nurse"
                  sx={{
                    width: '100%',
                    height: 400,
                    objectFit: 'cover',
                    borderRadius: 4,
                    boxShadow: '0 25px 50px rgba(0,0,0,0.15)',
                    position: 'relative',
                  }}
                />
                {/* Floating Card */}
                <Card
                  sx={{
                    position: 'absolute',
                    bottom: -30,
                    left: -30,
                    p: 2,
                    borderRadius: 3,
                    boxShadow: '0 15px 40px rgba(0,0,0,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                  }}
                >
                  <Avatar sx={{ bgcolor: '#22c55e', width: 50, height: 50 }}>
                    <TrendingUpIcon />
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b' }}>2,500+</Typography>
                    <Typography variant="body2" sx={{ color: '#64748b' }}>Jobs Added This Week</Typography>
                  </Box>
                </Card>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Stats Section */}
      <Box sx={{ py: 6, bgcolor: 'white' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {stats.map((stat, index) => (
              <Grid item xs={6} md={3} key={index}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h3" sx={{ fontWeight: 800, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#64748b', fontWeight: 500 }}>
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Box sx={{ py: 10, bgcolor: '#fafafa' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Chip label="Features" sx={{ mb: 2, bgcolor: 'rgba(102, 126, 234, 0.1)', color: '#667eea', fontWeight: 600 }} />
            <Typography variant="h3" sx={{ fontWeight: 800, color: '#1e293b', mb: 2 }}>
              Everything You Need to Succeed
            </Typography>
            <Typography variant="body1" sx={{ color: '#64748b', maxWidth: 600, mx: 'auto' }}>
              Powerful tools and features designed to help nurses find their perfect positions and recruiters find top talent.
            </Typography>
          </Box>
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    p: 3,
                    borderRadius: 4,
                    border: '1px solid rgba(0,0,0,0.05)',
                    boxShadow: 'none',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-10px)',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 60,
                      height: 60,
                      borderRadius: 3,
                      bgcolor: `${feature.color}15`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 3,
                      '& svg': { fontSize: 28, color: feature.color },
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b', mb: 1 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#64748b', lineHeight: 1.7 }}>
                    {feature.description}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* How It Works */}
      <Box sx={{ py: 10, bgcolor: 'white' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Chip label="Process" sx={{ mb: 2, bgcolor: 'rgba(102, 126, 234, 0.1)', color: '#667eea', fontWeight: 600 }} />
            <Typography variant="h3" sx={{ fontWeight: 800, color: '#1e293b', mb: 2 }}>
              How It Works
            </Typography>
          </Box>
          <Grid container spacing={4}>
            {howItWorks.map((item, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Box sx={{ textAlign: 'center', position: 'relative' }}>
                  <Typography
                    sx={{
                      fontSize: '4rem',
                      fontWeight: 900,
                      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.1) 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      mb: 2,
                    }}
                  >
                    {item.step}
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b', mb: 1 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#64748b' }}>
                    {item.desc}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Testimonials */}
      <Box sx={{ py: 10, bgcolor: '#f8faff' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Chip label="Testimonials" sx={{ mb: 2, bgcolor: 'rgba(102, 126, 234, 0.1)', color: '#667eea', fontWeight: 600 }} />
            <Typography variant="h3" sx={{ fontWeight: 800, color: '#1e293b', mb: 2 }}>
              Loved by Nurses Everywhere
            </Typography>
          </Box>
          <Grid container spacing={4}>
            {testimonials.map((t, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card sx={{ p: 4, borderRadius: 4, height: '100%', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
                  <Stack direction="row" spacing={0.5} sx={{ mb: 2 }}>
                    {[...Array(t.rating)].map((_, i) => (
                      <StarIcon key={i} sx={{ color: '#fbbf24', fontSize: 20 }} />
                    ))}
                  </Stack>
                  <Typography variant="body1" sx={{ color: '#475569', mb: 3, fontStyle: 'italic', lineHeight: 1.8 }}>
                    &ldquo;{t.text}&rdquo;
                  </Typography>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar sx={{ bgcolor: '#667eea', fontWeight: 600 }}>{t.avatar}</Avatar>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#1e293b' }}>{t.name}</Typography>
                      <Typography variant="caption" sx={{ color: '#64748b' }}>{t.role}</Typography>
                    </Box>
                  </Stack>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          py: 10,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box sx={{ position: 'absolute', top: -100, right: -100, width: 300, height: 300, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.1)' }} />
        <Box sx={{ position: 'absolute', bottom: -50, left: -50, width: 200, height: 200, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.05)' }} />
        <Container maxWidth="md" sx={{ textAlign: 'center', position: 'relative' }}>
          <Typography variant="h3" sx={{ fontWeight: 800, color: 'white', mb: 2 }}>
            Ready to Start Your Journey?
          </Typography>
          <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.9)', mb: 4, fontWeight: 400 }}>
            Join 50,000+ nurses who have already found their dream jobs through Viscera
          </Typography>
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/signup')}
              sx={{
                bgcolor: 'white',
                color: '#667eea',
                borderRadius: 2,
                px: 5,
                py: 1.5,
                fontSize: '1rem',
                fontWeight: 700,
                boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
                '&:hover': { bgcolor: '#f8fafc' },
              }}
            >
              Create Free Account
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate('/login')}
              sx={{
                borderColor: 'white',
                color: 'white',
                borderRadius: 2,
                px: 5,
                py: 1.5,
                fontWeight: 600,
                '&:hover': { bgcolor: 'rgba(255,255,255,0.1)', borderColor: 'white' },
              }}
            >
              Sign In
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ py: 6, bgcolor: '#0f172a', color: 'white' }}>
        <Container maxWidth="lg">
          <Grid container spacing={6}>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Box sx={{ width: 40, height: 40, borderRadius: 2, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <HospitalIcon sx={{ color: 'white' }} />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>VISCERA</Typography>
              </Box>
              <Typography variant="body2" sx={{ color: '#94a3b8', mb: 2, lineHeight: 1.8 }}>
                The #1 platform connecting nurses with their dream healthcare positions.
              </Typography>
              <Stack direction="row" spacing={1}>
                <IconButton size="small" sx={{ color: '#94a3b8', '&:hover': { color: 'white' } }}><FacebookIcon /></IconButton>
                <IconButton size="small" sx={{ color: '#94a3b8', '&:hover': { color: 'white' } }}><TwitterIcon /></IconButton>
                <IconButton size="small" sx={{ color: '#94a3b8', '&:hover': { color: 'white' } }}><LinkedInIcon /></IconButton>
                <IconButton size="small" sx={{ color: '#94a3b8', '&:hover': { color: 'white' } }}><InstagramIcon /></IconButton>
              </Stack>
            </Grid>
            <Grid item xs={6} md={2}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>For Nurses</Typography>
              {['Browse Jobs', 'Career Resources', 'Salary Guide', 'Resume Builder'].map((item, i) => (
                <Typography key={i} variant="body2" sx={{ color: '#94a3b8', mb: 1, cursor: 'pointer', '&:hover': { color: 'white' } }}>{item}</Typography>
              ))}
            </Grid>
            <Grid item xs={6} md={2}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>For Recruiters</Typography>
              {['Post Jobs', 'Search Nurses', 'Pricing', 'Enterprise'].map((item, i) => (
                <Typography key={i} variant="body2" sx={{ color: '#94a3b8', mb: 1, cursor: 'pointer', '&:hover': { color: 'white' } }}>{item}</Typography>
              ))}
            </Grid>
            <Grid item xs={6} md={2}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>Company</Typography>
              {['About Us', 'Blog', 'Careers', 'Contact'].map((item, i) => (
                <Typography key={i} variant="body2" sx={{ color: '#94a3b8', mb: 1, cursor: 'pointer', '&:hover': { color: 'white' } }}>{item}</Typography>
              ))}
            </Grid>
            <Grid item xs={6} md={2}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>Legal</Typography>
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item, i) => (
                <Typography key={i} variant="body2" sx={{ color: '#94a3b8', mb: 1, cursor: 'pointer', '&:hover': { color: 'white' } }}>{item}</Typography>
              ))}
            </Grid>
          </Grid>
          <Box sx={{ borderTop: '1px solid #1e293b', mt: 6, pt: 4, textAlign: 'center' }}>
            <Typography variant="body2" sx={{ color: '#64748b' }}>
              © 2024 Viscera. All rights reserved. Made with ❤️ for Nurses
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default LandingPage;

