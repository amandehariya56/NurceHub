/**
 * AvatarWithName Component
 * Displays user avatar with name and optional subtitle
 */
import React from 'react';
import PropTypes from 'prop-types';
import { Box, Avatar, Typography } from '@mui/material';

const AvatarWithName = ({
  name,
  subtitle,
  avatarUrl,
  size = 'medium',
  onClick,
  sx = {},
}) => {
  const sizeMap = {
    small: { avatar: 32, nameVariant: 'body2', subtitleVariant: 'caption' },
    medium: { avatar: 40, nameVariant: 'body1', subtitleVariant: 'body2' },
    large: { avatar: 56, nameVariant: 'h6', subtitleVariant: 'body2' },
  };

  const { avatar, nameVariant, subtitleVariant } = sizeMap[size];

  // Generate initials from name
  const getInitials = (fullName) => {
    if (!fullName) return '?';
    const names = fullName.trim().split(' ');
    if (names.length === 1) return names[0][0].toUpperCase();
    return (names[0][0] + names[names.length - 1][0]).toUpperCase();
  };

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        cursor: onClick ? 'pointer' : 'default',
        ...sx,
      }}
      onClick={onClick}
    >
      <Avatar
        src={avatarUrl}
        alt={name}
        sx={{
          width: avatar,
          height: avatar,
          bgcolor: 'primary.main',
          fontSize: avatar * 0.4,
        }}
      >
        {getInitials(name)}
      </Avatar>
      
      <Box sx={{ minWidth: 0 }}>
        <Typography
          variant={nameVariant}
          fontWeight={500}
          noWrap
          color="text.primary"
        >
          {name || 'User'}
        </Typography>
        
        {subtitle && (
          <Typography
            variant={subtitleVariant}
            color="text.secondary"
            noWrap
          >
            {subtitle}
          </Typography>
        )}
      </Box>
    </Box>
  );
};

AvatarWithName.propTypes = {
  name: PropTypes.string,
  subtitle: PropTypes.string,
  avatarUrl: PropTypes.string,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  onClick: PropTypes.func,
  sx: PropTypes.object,
};

export default AvatarWithName;

