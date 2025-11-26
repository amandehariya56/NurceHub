/**
 * Job Details Page
 * Shows full job details with Apply modal
 */
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Container,
  Grid,
  Typography,
  Chip,
  Divider,
  Avatar,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  LocationOn,
  AccessTime,
  AttachMoney,
  Work,
  CalendarMonth,
  LocalHospital,
  CheckCircle,
  ArrowBack,
} from '@mui/icons-material';
import { Button, Card, PageLoader } from '../../common/components';
import ApplyJobModal from '../components/ApplyJobModal';
import {
  fetchJobDetailsRequest,
  selectCurrentJob,
  selectJobsLoading,
} from '../../jobs/store/jobs.slice';
import { selectNurseApplications as selectApplications } from '../store/nurse.slice';

const JobDetails = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const job = useSelector(selectCurrentJob);
  const loading = useSelector(selectJobsLoading);
  const applications = useSelector(selectApplications);

  const [applyModalOpen, setApplyModalOpen] = useState(false);

  const isApplied = applications.some(
    (app) => app.job?.id === jobId || app.job?._id === jobId
  );

  useEffect(() => {
    dispatch(fetchJobDetailsRequest(jobId));
  }, [dispatch, jobId]);

  if (loading || !job) {
    return <PageLoader message="Loading job details..." />;
  }

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      {/* Back Button */}
      <Button
        variant="text"
        startIcon={<ArrowBack />}
        onClick={() => navigate(-1)}
        sx={{ mb: 2 }}
      >
        Back to Jobs
      </Button>

      <Grid container spacing={3}>
        {/* Main Content */}
        <Grid item xs={12} md={8}>
          <Card>
            {/* Header */}
            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
              <Avatar
                src={job.company?.logo}
                variant="rounded"
                sx={{ width: 72, height: 72, bgcolor: 'primary.light' }}
              >
                <Work sx={{ fontSize: 32 }} />
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h5" fontWeight={600}>
                  {job.title}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {job.company?.name || job.organization?.name}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                  {job.specialty && <Chip label={job.specialty} size="small" color="primary" />}
                  {job.contractType && <Chip label={job.contractType} size="small" variant="outlined" />}
                  {job.urgent && <Chip label="Urgent" size="small" color="error" />}
                </Box>
              </Box>
            </Box>

            <Divider sx={{ mb: 3 }} />

            {/* Job Details Grid */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={6} sm={3}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <LocationOn color="action" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">Location</Typography>
                    <Typography variant="body2">{job.location || 'Remote'}</Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <AccessTime color="action" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">Shift</Typography>
                    <Typography variant="body2">{job.shiftType || 'Flexible'}</Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <AttachMoney color="action" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">Salary</Typography>
                    <Typography variant="body2">{job.salaryRange || 'Competitive'}</Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CalendarMonth color="action" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">Duration</Typography>
                    <Typography variant="body2">{job.duration || 'Ongoing'}</Typography>
                  </Box>
                </Box>
              </Grid>
            </Grid>

            {/* Description */}
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
              Job Description
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3, whiteSpace: 'pre-line' }}>
              {job.description || 'No description provided.'}
            </Typography>

            {/* Requirements */}
            {job.requirements?.length > 0 && (
              <>
                <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
                  Requirements
                </Typography>
                <List dense>
                  {job.requirements.map((req, idx) => (
                    <ListItem key={idx} sx={{ py: 0.5 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <CheckCircle color="success" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary={req} />
                    </ListItem>
                  ))}
                </List>
              </>
            )}

            {/* Benefits */}
            {job.benefits?.length > 0 && (
              <>
                <Typography variant="h6" fontWeight={600} sx={{ mb: 2, mt: 3 }}>
                  Benefits
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {job.benefits.map((benefit, idx) => (
                    <Chip key={idx} label={benefit} variant="outlined" color="success" />
                  ))}
                </Box>
              </>
            )}
          </Card>
        </Grid>

        {/* Sidebar */}
        <Grid item xs={12} md={4}>
          <Card sx={{ position: 'sticky', top: 80 }}>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
              Apply for this Job
            </Typography>
            
            {isApplied ? (
              <Box sx={{ textAlign: 'center', py: 2 }}>
                <CheckCircle color="success" sx={{ fontSize: 48, mb: 1 }} />
                <Typography variant="body1" fontWeight={500}>
                  {"You've already applied!"}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Check your applications for status updates.
                </Typography>
              </Box>
            ) : (
              <>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Submit your application with resume and cover letter.
                </Typography>
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  onClick={() => setApplyModalOpen(true)}
                >
                  Apply Now
                </Button>
              </>
            )}

            <Divider sx={{ my: 3 }} />

            {/* Company Info */}
            <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1 }}>
              About {job.company?.name || 'the Organization'}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <LocalHospital fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                {job.company?.type || 'Healthcare Provider'}
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              {job.company?.description || 'Leading healthcare organization providing quality patient care.'}
            </Typography>
          </Card>
        </Grid>
      </Grid>

      {/* Apply Modal */}
      <ApplyJobModal
        open={applyModalOpen}
        onClose={() => setApplyModalOpen(false)}
        job={job}
      />
    </Container>
  );
};

export default JobDetails;

