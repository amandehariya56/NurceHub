/**
 * Profile Sidebar Component
 * Navigation for nurse profile sections
 */
import React from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  Person,
  Tune,
  WorkHistory,
  Psychology,
  Schedule,
  AttachMoney,
  FlightTakeoff,
  Description,
  VerifiedUser,
  FolderOpen,
} from '@mui/icons-material';
import { Card } from '../../common/components';

const menuItems = [
  { key: 'general', label: 'General Info', icon: Person, path: '/nurse/profile/general' },
  { key: 'preferences', label: 'Preferences', icon: Tune, path: '/nurse/profile/preferences' },
  { key: 'experience', label: 'Experience', icon: WorkHistory, path: '/nurse/profile/experience' },
  { key: 'skills', label: 'Skills', icon: Psychology, path: '/nurse/profile/skills' },
  { key: 'licenses', label: 'Licenses & Certifications', icon: VerifiedUser, path: '/nurse/profile/licenses' },
  { key: 'availability', label: 'Availability', icon: Schedule, path: '/nurse/profile/availability' },
  { key: 'compensation', label: 'Compensation', icon: AttachMoney, path: '/nurse/profile/compensation' },
  { key: 'travel', label: 'Travel Preferences', icon: FlightTakeoff, path: '/nurse/profile/travel' },
  { key: 'documents', label: 'Documents', icon: Description, path: '/nurse/profile/documents' },
  { key: 'resumes', label: 'Resume Manager', icon: FolderOpen, path: '/nurse/profile/resumes' },
];

const ProfileSidebar = ({ activeSection }) => {
  const navigate = useNavigate();

  return (
    <Card sx={{ position: 'sticky', top: 80 }} noPadding>
      <Box sx={{ py: 1 }}>
        <List disablePadding>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.key;
            
            return (
              <ListItem key={item.key} disablePadding>
                <ListItemButton
                  onClick={() => navigate(item.path)}
                  sx={{
                    py: 1.5,
                    px: 2.5,
                    borderLeft: isActive ? '3px solid' : '3px solid transparent',
                    borderColor: isActive ? 'primary.main' : 'transparent',
                    bgcolor: isActive ? 'primary.50' : 'transparent',
                    '&:hover': {
                      bgcolor: isActive ? 'primary.50' : 'grey.100',
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <Icon
                      fontSize="small"
                      sx={{ color: isActive ? 'primary.main' : 'text.secondary' }}
                    />
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      variant: 'body2',
                      fontWeight: isActive ? 600 : 400,
                      color: isActive ? 'primary.main' : 'text.primary',
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>
    </Card>
  );
};

ProfileSidebar.propTypes = {
  activeSection: PropTypes.string.isRequired,
};

export default ProfileSidebar;

