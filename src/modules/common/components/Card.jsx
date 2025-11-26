/**
 * Custom Card Component
 * Reusable card with consistent styling
 */
import React from 'react';
import PropTypes from 'prop-types';
import { Card as MuiCard, CardContent, CardActions, Typography, Box } from '@mui/material';

const Card = ({
  children,
  title,
  subtitle,
  actions,
  elevation = 1,
  sx = {},
  headerAction,
  noPadding = false,
  ...props
}) => {
  return (
    <MuiCard
      elevation={elevation}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        ...sx,
      }}
      {...props}
    >
      {(title || subtitle || headerAction) && (
        <Box
          sx={{
            px: 3,
            pt: 2.5,
            pb: subtitle ? 1 : 2,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
          }}
        >
          <Box>
            {title && (
              <Typography variant="h6" fontWeight={600} color="text.primary">
                {title}
              </Typography>
            )}
            {subtitle && (
              <Typography variant="body2" color="text.secondary" mt={0.5}>
                {subtitle}
              </Typography>
            )}
          </Box>
          {headerAction && <Box>{headerAction}</Box>}
        </Box>
      )}
      
      <CardContent
        sx={{
          flexGrow: 1,
          px: noPadding ? 0 : 3,
          py: noPadding ? 0 : 2,
          '&:last-child': {
            pb: noPadding ? 0 : 2,
          },
        }}
      >
        {children}
      </CardContent>

      {actions && (
        <CardActions
          sx={{
            px: 3,
            py: 2,
            borderTop: '1px solid',
            borderColor: 'divider',
          }}
        >
          {actions}
        </CardActions>
      )}
    </MuiCard>
  );
};

Card.propTypes = {
  children: PropTypes.node.isRequired,
  title: PropTypes.string,
  subtitle: PropTypes.string,
  actions: PropTypes.node,
  elevation: PropTypes.number,
  sx: PropTypes.object,
  headerAction: PropTypes.node,
  noPadding: PropTypes.bool,
};

export default Card;

