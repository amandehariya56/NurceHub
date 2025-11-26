/**
 * EmptyState Component
 * Displays when no data is available
 */
import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, Button } from '@mui/material';
import {
  InboxOutlined,
  SearchOff,
  WorkOutline,
  Description,
} from '@mui/icons-material';

const iconMap = {
  inbox: InboxOutlined,
  search: SearchOff,
  jobs: WorkOutline,
  document: Description,
};

const EmptyState = ({
  icon = 'inbox',
  title = 'No data found',
  description = '',
  actionLabel,
  onAction,
  sx = {},
}) => {
  const IconComponent = iconMap[icon] || InboxOutlined;

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 6,
        px: 3,
        textAlign: 'center',
        ...sx,
      }}
    >
      <IconComponent
        sx={{
          fontSize: 64,
          color: 'grey.400',
          mb: 2,
        }}
      />
      
      <Typography
        variant="h6"
        color="text.primary"
        fontWeight={500}
        gutterBottom
      >
        {title}
      </Typography>

      {description && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ maxWidth: 400, mb: actionLabel ? 3 : 0 }}
        >
          {description}
        </Typography>
      )}

      {actionLabel && onAction && (
        <Button
          variant="contained"
          color="primary"
          onClick={onAction}
        >
          {actionLabel}
        </Button>
      )}
    </Box>
  );
};

EmptyState.propTypes = {
  icon: PropTypes.oneOf(['inbox', 'search', 'jobs', 'document']),
  title: PropTypes.string,
  description: PropTypes.string,
  actionLabel: PropTypes.string,
  onAction: PropTypes.func,
  sx: PropTypes.object,
};

export default EmptyState;

