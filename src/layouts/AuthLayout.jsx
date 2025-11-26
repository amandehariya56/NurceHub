/**
 * Auth Layout
 * Layout for login, signup, and OTP pages - matching Viscera brand
 */
import React from 'react';
import { Outlet } from 'react-router-dom';
import { Box, Container, Typography } from '@mui/material';

const AuthLayout = () => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'linear-gradient(135deg, #1a237e 0%, #3949ab 100%)',
      }}
    >
      {/* Header with Logo */}
      <Box
        sx={{
          py: 3,
          px: 4,
        }}
      >
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            color: '#fff',
            letterSpacing: 1,
          }}
        >
          Viscera
        </Typography>
      </Box>

      {/* Main Content */}
      <Container
        maxWidth="sm"
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          py: 4,
        }}
      >
        <Box
          sx={{
            width: '100%',
            backgroundColor: '#fff',
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
            overflow: 'hidden',
          }}
        >
          <Outlet />
        </Box>
      </Container>

      {/* Footer */}
      <Box
        sx={{
          py: 2,
          textAlign: 'center',
        }}
      >
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          © {new Date().getFullYear()} Viscera. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default AuthLayout;

