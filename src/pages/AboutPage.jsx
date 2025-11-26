/**
 * About Page - Company information and mission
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
  Avatar,
} from '@mui/material';
import {
  Favorite as HeartIcon,
  Groups as GroupsIcon,
  EmojiEvents as TrophyIcon,
  Verified as VerifiedIcon,
  ArrowBack as ArrowBackIcon,
  LocalHospital as HospitalIcon,
  LinkedIn as LinkedInIcon,
  Twitter as TwitterIcon,
} from '@mui/icons-material';

const AboutPage = () => {
  const navigate = useNavigate();

  const values = [
    { icon: <HeartIcon />, title: 'Nurses First', desc: 'Everything we do is designed with nurses in mind. Your success is our success.', color: '#ec4899' },
    { icon: <VerifiedIcon />, title: 'Trust & Transparency', desc: 'We verify all jobs and maintain honest, transparent practices.', color: '#6366f1' },
    { icon: <GroupsIcon />, title: 'Community', desc: 'We are building a supportive community of healthcare professionals.', color: '#14b8a6' },
    { icon: <TrophyIcon />, title: 'Excellence', desc: 'We strive for excellence in everything we do, from tech to support.', color: '#f59e0b' },
  ];

  const team = [
    { name: 'Dr. Sarah Mitchell', role: 'CEO & Founder', avatar: 'S', desc: 'Former Chief Nursing Officer with 20+ years in healthcare.' },
    { name: 'James Rodriguez', role: 'CTO', avatar: 'J', desc: 'Tech veteran with experience at Google and Amazon.' },
    { name: 'Emily Chen', role: 'Head of Nursing', avatar: 'E', desc: 'RN with 15 years of clinical and leadership experience.' },
    { name: 'Michael Brown', role: 'VP of Operations', avatar: 'M', desc: 'Healthcare operations expert and MBA from Harvard.' },
  ];

  const milestones = [
    { year: '2020', title: 'Founded', desc: 'Viscera was born from a vision to transform nursing recruitment.' },
    { year: '2021', title: '10K Nurses', desc: 'Reached our first 10,000 registered nurses on the platform.' },
    { year: '2022', title: 'Series A', desc: 'Raised $15M to expand our platform and team.' },
    { year: '2023', title: '50K+ Nurses', desc: 'Now serving over 50,000 nurses across the country.' },
    { year: '2024', title: 'AI Launch', desc: 'Introduced AI-powered job matching for smarter connections.' },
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
      <Box sx={{ py: 10, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <Container maxWidth="lg" sx={{ textAlign: 'center' }}>
          <Box sx={{ width: 80, height: 80, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 3 }}>
            <HospitalIcon sx={{ fontSize: 45 }} />
          </Box>
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 2 }}>About Viscera</Typography>
          <Typography variant="h6" sx={{ opacity: 0.9, maxWidth: 700, mx: 'auto', fontWeight: 400 }}>
            We are on a mission to connect every nurse with their perfect career opportunity. Founded by healthcare professionals, for healthcare professionals.
          </Typography>
        </Container>
      </Box>

      {/* Mission */}
      <Box sx={{ py: 8, bgcolor: 'white' }}>
        <Container maxWidth="md">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Chip label="Our Mission" sx={{ mb: 2, bgcolor: 'rgba(102, 126, 234, 0.1)', color: '#667eea', fontWeight: 600 }} />
              <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b', mb: 2 }}>Empowering Nurses, Transforming Healthcare</Typography>
              <Typography variant="body1" sx={{ color: '#64748b', lineHeight: 1.8, mb: 2 }}>
                At Viscera, we believe that nurses are the backbone of healthcare. Yet, finding the right job can be overwhelming and time-consuming.
              </Typography>
              <Typography variant="body1" sx={{ color: '#64748b', lineHeight: 1.8 }}>
                We built Viscera to change that. Our platform uses cutting-edge technology to match nurses with opportunities that align with their skills, preferences, and career goals.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box component="img" src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&h=400&fit=crop" alt="Healthcare team" sx={{ width: '100%', borderRadius: 4, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }} />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Values */}
      <Box sx={{ py: 8, bgcolor: '#f8faff' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b', mb: 6, textAlign: 'center' }}>Our Values</Typography>
          <Grid container spacing={3}>
            {values.map((v, i) => (
              <Grid item xs={12} sm={6} md={3} key={i}>
                <Card sx={{ p: 3, height: '100%', textAlign: 'center', borderRadius: 3, border: '1px solid #e2e8f0', boxShadow: 'none' }}>
                  <Box sx={{ width: 60, height: 60, borderRadius: '50%', bgcolor: `${v.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 2, '& svg': { fontSize: 28, color: v.color } }}>{v.icon}</Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b', mb: 1 }}>{v.title}</Typography>
                  <Typography variant="body2" sx={{ color: '#64748b' }}>{v.desc}</Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Timeline */}
      <Box sx={{ py: 8, bgcolor: 'white' }}>
        <Container maxWidth="md">
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b', mb: 6, textAlign: 'center' }}>Our Journey</Typography>
          <Box sx={{ position: 'relative', '&::before': { content: '""', position: 'absolute', left: '50%', transform: 'translateX(-50%)', width: 2, height: '100%', bgcolor: '#e2e8f0' } }}>
            {milestones.map((m, i) => (
              <Box key={i} sx={{ display: 'flex', justifyContent: i % 2 === 0 ? 'flex-start' : 'flex-end', mb: 4, position: 'relative' }}>
                <Card sx={{ width: '45%', p: 3, borderRadius: 3, border: '1px solid #e2e8f0', boxShadow: 'none' }}>
                  <Chip label={m.year} size="small" sx={{ mb: 1, bgcolor: 'rgba(102, 126, 234, 0.1)', color: '#667eea', fontWeight: 700 }} />
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b' }}>{m.title}</Typography>
                  <Typography variant="body2" sx={{ color: '#64748b' }}>{m.desc}</Typography>
                </Card>
                <Box sx={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', width: 16, height: 16, borderRadius: '50%', bgcolor: '#667eea', border: '3px solid white', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }} />
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Team */}
      <Box sx={{ py: 8, bgcolor: '#f8faff' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b', mb: 1, textAlign: 'center' }}>Meet Our Team</Typography>
          <Typography variant="body1" sx={{ color: '#64748b', mb: 6, textAlign: 'center' }}>The people behind Viscera</Typography>
          <Grid container spacing={4}>
            {team.map((t, i) => (
              <Grid item xs={12} sm={6} md={3} key={i}>
                <Card sx={{ p: 3, textAlign: 'center', borderRadius: 3, border: '1px solid #e2e8f0', boxShadow: 'none' }}>
                  <Avatar sx={{ width: 80, height: 80, mx: 'auto', mb: 2, bgcolor: '#667eea', fontSize: 32, fontWeight: 700 }}>{t.avatar}</Avatar>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b' }}>{t.name}</Typography>
                  <Typography variant="body2" sx={{ color: '#667eea', fontWeight: 600, mb: 1 }}>{t.role}</Typography>
                  <Typography variant="body2" sx={{ color: '#64748b', mb: 2 }}>{t.desc}</Typography>
                  <Stack direction="row" spacing={1} justifyContent="center">
                    <LinkedInIcon sx={{ color: '#64748b', cursor: 'pointer', '&:hover': { color: '#0077b5' } }} />
                    <TwitterIcon sx={{ color: '#64748b', cursor: 'pointer', '&:hover': { color: '#1da1f2' } }} />
                  </Stack>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA */}
      <Box sx={{ py: 8, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="h4" sx={{ fontWeight: 800, color: 'white', mb: 2 }}>Join Our Growing Community</Typography>
          <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.9)', mb: 4 }}>Be part of the nursing revolution. Start your journey with Viscera today.</Typography>
          <Button variant="contained" size="large" onClick={() => navigate('/signup')} sx={{ bgcolor: 'white', color: '#667eea', fontWeight: 700, px: 5, '&:hover': { bgcolor: '#f8fafc' } }}>
            Get Started Free
          </Button>
        </Container>
      </Box>
    </Box>
  );
};

export default AboutPage;

