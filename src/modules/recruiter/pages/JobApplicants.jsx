/**
 * Job Applicants Page
 * View and manage applicants for a specific job
 */
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Container,
  Typography,
  Grid,
  Avatar,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Tabs,
  Tab,
} from '@mui/material';
import {
  ArrowBack,
  MoreVert,
  Email,
  Phone,
  Download,
  CheckCircle,
  Cancel,
  Schedule,
} from '@mui/icons-material';
import { Button, Card, EmptyState, Loader } from '../../common/components';
import {
  fetchJobApplicantsRequest,
  updateApplicantStatusRequest,
  selectApplicants,
  selectApplicantsLoading,
  selectCurrentJob,
} from '../store/recruiter.slice';

const STATUS_COLORS = {
  pending: 'warning',
  reviewing: 'info',
  shortlisted: 'success',
  rejected: 'error',
  hired: 'primary',
};

const JobApplicants = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const applicants = useSelector(selectApplicants);
  const loading = useSelector(selectApplicantsLoading);
  const job = useSelector(selectCurrentJob);

  const [tabValue, setTabValue] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  useEffect(() => {
    dispatch(fetchJobApplicantsRequest(jobId));
  }, [dispatch, jobId]);

  const handleMenuOpen = (event, applicant) => {
    setAnchorEl(event.currentTarget);
    setSelectedApplicant(applicant);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedApplicant(null);
  };

  const handleStatusChange = (status) => {
    dispatch(updateApplicantStatusRequest({
      applicationId: selectedApplicant.id,
      status,
    }));
    handleMenuClose();
  };

  const getFilteredApplicants = () => {
    if (tabValue === 0) return applicants;
    const statusMap = ['all', 'pending', 'reviewing', 'shortlisted', 'rejected'];
    return applicants.filter((app) => app.status === statusMap[tabValue]);
  };

  if (loading) {
    return <Loader variant="page" />;
  }

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Button
        variant="text"
        startIcon={<ArrowBack />}
        onClick={() => navigate('/recruiter/jobs')}
        sx={{ mb: 2 }}
      >
        Back to Jobs
      </Button>

      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={700}>
          Applicants for: {job?.title || 'Job'}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {applicants.length} total applicants
        </Typography>
      </Box>

      <Card>
        <Tabs
          value={tabValue}
          onChange={(e, v) => setTabValue(v)}
          sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}
        >
          <Tab label={`All (${applicants.length})`} />
          <Tab label="Pending" />
          <Tab label="Reviewing" />
          <Tab label="Shortlisted" />
          <Tab label="Rejected" />
        </Tabs>

        {getFilteredApplicants().length === 0 ? (
          <EmptyState
            icon="user"
            title="No applicants found"
            description="No applicants match the selected filter"
          />
        ) : (
          <Grid container spacing={2}>
            {getFilteredApplicants().map((applicant) => (
              <Grid item xs={12} md={6} key={applicant.id}>
                <Box
                  sx={{
                    p: 2,
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 2,
                    '&:hover': { borderColor: 'primary.main' },
                  }}
                >
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Avatar
                      src={applicant.nurse?.avatar}
                      sx={{ width: 56, height: 56 }}
                    >
                      {applicant.nurse?.name?.charAt(0)}
                    </Avatar>

                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="subtitle1" fontWeight={600}>
                          {applicant.nurse?.name}
                        </Typography>
                        <Chip
                          label={applicant.status}
                          size="small"
                          color={STATUS_COLORS[applicant.status]}
                        />
                      </Box>

                      <Typography variant="body2" color="text.secondary">
                        {applicant.nurse?.specialty} • {applicant.nurse?.experience}
                      </Typography>

                      <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Email fontSize="small" color="action" />
                          <Typography variant="body2">
                            {applicant.nurse?.email}
                          </Typography>
                        </Box>
                      </Box>

                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        Applied: {new Date(applicant.appliedAt).toLocaleDateString()}
                      </Typography>
                    </Box>

                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuOpen(e, applicant)}
                    >
                      <MoreVert />
                    </IconButton>
                  </Box>

                  {/* Cover Letter Preview */}
                  {applicant.coverLetter && (
                    <Box sx={{ mt: 2, p: 1.5, bgcolor: 'grey.50', borderRadius: 1 }}>
                      <Typography variant="body2" sx={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                      }}>
                        {applicant.coverLetter}
                      </Typography>
                    </Box>
                  )}

                  {/* Actions */}
                  <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<Download />}
                      onClick={() => window.open(applicant.resume?.url, '_blank')}
                    >
                      Resume
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<Email />}
                      onClick={() => navigate(`/messages?user=${applicant.nurse?.id}`)}
                    >
                      Message
                    </Button>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        )}
      </Card>

      {/* Status Menu */}
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        <MenuItem onClick={() => handleStatusChange('reviewing')}>
          <Schedule sx={{ mr: 1 }} /> Mark as Reviewing
        </MenuItem>
        <MenuItem onClick={() => handleStatusChange('shortlisted')}>
          <CheckCircle sx={{ mr: 1, color: 'success.main' }} /> Shortlist
        </MenuItem>
        <MenuItem onClick={() => handleStatusChange('rejected')}>
          <Cancel sx={{ mr: 1, color: 'error.main' }} /> Reject
        </MenuItem>
      </Menu>
    </Container>
  );
};

export default JobApplicants;

