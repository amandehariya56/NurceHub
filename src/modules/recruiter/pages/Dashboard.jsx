/**
 * Recruiter Dashboard
 * Overview of jobs, applicants, and statistics
 */
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from '@mui/material';
import {
  Work,
  People,
  CheckCircle,
  Pending,
  TrendingUp,
  Add,
} from '@mui/icons-material';
import { Button, Card, PageLoader } from '../../common/components';
import {
  fetchDashboardRequest,
  selectRecruiterDashboard as selectDashboard,
  selectRecruiterLoading as selectDashboardLoading,
} from '../store/recruiter.slice';

const StatCard = ({ icon: Icon, label, value, color, onClick }) => (
  <Card sx={{ cursor: onClick ? 'pointer' : 'default' }} onClick={onClick}>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Avatar sx={{ bgcolor: `${color}.light`, color: `${color}.main`, width: 56, height: 56 }}>
        <Icon sx={{ fontSize: 28 }} />
      </Avatar>
      <Box>
        <Typography variant="h4" fontWeight={700}>{value || 0}</Typography>
        <Typography variant="body2" color="text.secondary">{label}</Typography>
      </Box>
    </Box>
  </Card>
);

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const dashboard = useSelector(selectDashboard);
  const loading = useSelector(selectDashboardLoading);

  useEffect(() => {
    dispatch(fetchDashboardRequest());
  }, [dispatch]);

  if (loading) {
    return <PageLoader message="Loading dashboard..." />;
  }

  const stats = dashboard?.stats || {};
  const recentApplicants = dashboard?.recentApplicants || [];
  const recentJobs = dashboard?.recentJobs || [];

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {"Welcome back! Here's an overview of your recruitment activities."}
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate('/recruiter/jobs/new')}
        >
          Post New Job
        </Button>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={Work}
            label="Active Jobs"
            value={stats.activeJobs}
            color="primary"
            onClick={() => navigate('/recruiter/jobs')}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={People}
            label="Total Applicants"
            value={stats.totalApplicants}
            color="info"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={Pending}
            label="Pending Review"
            value={stats.pendingReview}
            color="warning"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={CheckCircle}
            label="Hired"
            value={stats.hired}
            color="success"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Recent Applicants */}
        <Grid item xs={12} md={6}>
          <Card
            title="Recent Applicants"
            headerAction={
              <Button variant="text" size="small" onClick={() => navigate('/recruiter/applicants')}>
                View All
              </Button>
            }
          >
            {recentApplicants.length === 0 ? (
              <Typography color="text.secondary" sx={{ py: 2 }}>
                No recent applicants yet.
              </Typography>
            ) : (
              <List>
                {recentApplicants.slice(0, 5).map((applicant) => (
                  <ListItem key={applicant.id || applicant._id} divider>
                    <ListItemAvatar>
                      <Avatar>{applicant.name?.charAt(0) || 'N'}</Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={applicant.name}
                      secondary={`Applied for: ${applicant.jobTitle}`}
                    />
                    <Typography variant="caption" color="text.secondary">
                      {applicant.appliedAt}
                    </Typography>
                  </ListItem>
                ))}
              </List>
            )}
          </Card>
        </Grid>

        {/* Recent Jobs */}
        <Grid item xs={12} md={6}>
          <Card
            title="Your Job Postings"
            headerAction={
              <Button variant="text" size="small" onClick={() => navigate('/recruiter/jobs')}>
                Manage Jobs
              </Button>
            }
          >
            {recentJobs.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 3 }}>
                <Work sx={{ fontSize: 48, color: 'grey.400', mb: 1 }} />
                <Typography color="text.secondary">
                  No jobs posted yet.
                </Typography>
                <Button
                  variant="outlined"
                  size="small"
                  sx={{ mt: 2 }}
                  onClick={() => navigate('/recruiter/jobs/new')}
                >
                  Post Your First Job
                </Button>
              </Box>
            ) : (
              <List>
                {recentJobs.slice(0, 5).map((job) => (
                  <ListItem
                    key={job.id || job._id}
                    divider
                    sx={{ cursor: 'pointer' }}
                    onClick={() => navigate(`/recruiter/jobs/${job.id || job._id}`)}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'primary.light' }}>
                        <Work />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={job.title}
                      secondary={`${job.applicantsCount || 0} applicants • ${job.status}`}
                    />
                    <TrendingUp color="action" />
                  </ListItem>
                ))}
              </List>
            )}
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;

