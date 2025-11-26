/**
 * JobCard Component
 * Matches the job card design from screenshots
 */
import React from 'react';
import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import {
  Box,
  Typography,
  Chip,
  IconButton,
  Avatar,
} from '@mui/material';
import {
  LocationOn,
  AccessTime,
  AttachMoney,
  BookmarkBorder,
  Bookmark,
  Work,
} from '@mui/icons-material';
import { Button, Card } from '../../common/components';
import { saveJobRequest, unsaveJobRequest } from '../store/nurse.slice';

const JobCard = ({ job, onView, isSaved, isApplied }) => {
  const dispatch = useDispatch();

  const handleSaveToggle = (e) => {
    e.stopPropagation();
    if (isSaved) {
      dispatch(unsaveJobRequest(job.id || job._id));
    } else {
      dispatch(saveJobRequest(job.id || job._id));
    }
  };

  return (
    <Card
      sx={{
        cursor: 'pointer',
        transition: 'box-shadow 0.2s',
        '&:hover': {
          boxShadow: 3,
        },
      }}
      onClick={onView}
    >
      <Box sx={{ display: 'flex', gap: 2 }}>
        {/* Company Logo */}
        <Avatar
          src={job.company?.logo}
          alt={job.company?.name}
          variant="rounded"
          sx={{
            width: 56,
            height: 56,
            bgcolor: 'primary.light',
          }}
        >
          <Work />
        </Avatar>

        {/* Job Info */}
        <Box sx={{ flex: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
              <Typography variant="h6" fontWeight={600} sx={{ mb: 0.5 }}>
                {job.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {job.company?.name || job.organization?.name || 'Healthcare Organization'}
              </Typography>
            </Box>

            {/* Save Button */}
            <IconButton onClick={handleSaveToggle} color={isSaved ? 'primary' : 'default'}>
              {isSaved ? <Bookmark /> : <BookmarkBorder />}
            </IconButton>
          </Box>

          {/* Job Details */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <LocationOn fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                {job.location || 'Remote'}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <AccessTime fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                {job.shiftType || 'Full-time'}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <AttachMoney fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                {job.salaryRange || job.salary || 'Competitive'}
              </Typography>
            </Box>
          </Box>

          {/* Tags */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
            {job.specialty && (
              <Chip label={job.specialty} size="small" color="primary" variant="outlined" />
            )}
            {job.contractType && (
              <Chip label={job.contractType} size="small" variant="outlined" />
            )}
            {job.workMode && (
              <Chip label={job.workMode} size="small" variant="outlined" />
            )}
            {job.urgent && (
              <Chip label="Urgent" size="small" color="error" />
            )}
          </Box>

          {/* Actions */}
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            {isApplied ? (
              <Chip label="Applied" color="success" />
            ) : (
              <Button
                variant="contained"
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onView();
                }}
              >
                Apply Now
              </Button>
            )}
            <Button variant="outlined" size="small" onClick={onView}>
              View Details
            </Button>
          </Box>
        </Box>
      </Box>
    </Card>
  );
};

JobCard.propTypes = {
  job: PropTypes.object.isRequired,
  onView: PropTypes.func.isRequired,
  isSaved: PropTypes.bool,
  isApplied: PropTypes.bool,
};

JobCard.defaultProps = {
  isSaved: false,
  isApplied: false,
};

export default JobCard;

