/**
 * Loader Component
 * Various loading indicators
 */
import React from 'react';
import PropTypes from 'prop-types';
import { Box, CircularProgress, LinearProgress, Typography, Backdrop } from '@mui/material';

// Circular loader
export const CircularLoader = ({ size = 40, color = 'primary', sx = {} }) => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      p: 3,
      ...sx,
    }}
  >
    <CircularProgress size={size} color={color} />
  </Box>
);

// Full page loader
export const PageLoader = ({ message = 'Loading...' }) => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '60vh',
      gap: 2,
    }}
  >
    <CircularProgress size={48} />
    <Typography variant="body1" color="text.secondary">
      {message}
    </Typography>
  </Box>
);

// Linear progress loader
export const LinearLoader = ({ sx = {} }) => (
  <Box sx={{ width: '100%', ...sx }}>
    <LinearProgress />
  </Box>
);

// Overlay loader
export const OverlayLoader = ({ open, message = 'Please wait...' }) => (
  <Backdrop
    open={open}
    sx={{
      color: '#fff',
      zIndex: (theme) => theme.zIndex.drawer + 1,
      flexDirection: 'column',
      gap: 2,
    }}
  >
    <CircularProgress color="inherit" size={48} />
    <Typography variant="body1">{message}</Typography>
  </Backdrop>
);

// Skeleton loader for cards
export const CardSkeleton = () => (
  <Box
    sx={{
      backgroundColor: 'background.paper',
      borderRadius: 2,
      p: 3,
      height: 200,
      animation: 'pulse 1.5s ease-in-out infinite',
      '@keyframes pulse': {
        '0%': { opacity: 1 },
        '50%': { opacity: 0.5 },
        '100%': { opacity: 1 },
      },
    }}
  >
    <Box
      sx={{
        height: 20,
        width: '60%',
        backgroundColor: 'grey.200',
        borderRadius: 1,
        mb: 2,
      }}
    />
    <Box
      sx={{
        height: 14,
        width: '80%',
        backgroundColor: 'grey.200',
        borderRadius: 1,
        mb: 1,
      }}
    />
    <Box
      sx={{
        height: 14,
        width: '40%',
        backgroundColor: 'grey.200',
        borderRadius: 1,
      }}
    />
  </Box>
);

// Default export
const Loader = CircularLoader;

Loader.propTypes = {
  size: PropTypes.number,
  color: PropTypes.string,
  sx: PropTypes.object,
};

PageLoader.propTypes = {
  message: PropTypes.string,
};

OverlayLoader.propTypes = {
  open: PropTypes.bool.isRequired,
  message: PropTypes.string,
};

export default Loader;

