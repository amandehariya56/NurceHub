/**
 * Manage Jobs Page
 * List of recruiter's job postings with status
 */
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Tabs,
  Tab,
} from '@mui/material';
import {
  Add,
  MoreVert,
  Edit,
  Delete,
  Visibility,
  People,
} from '@mui/icons-material';
import { Button, Card, EmptyState, Loader } from '../../common/components';
import {
  fetchMyJobsRequest,
  deleteJobRequest,
  selectMyJobs,
  selectJobsLoading,
} from '../store/recruiter.slice';

const STATUS_COLORS = {
  draft: 'default',
  pending: 'warning',
  approved: 'info',
  published: 'success',
  rejected: 'error',
  closed: 'default',
};

const ManageJobs = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const jobs = useSelector(selectMyJobs);
  const loading = useSelector(selectJobsLoading);

  const [tabValue, setTabValue] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedJobId, setSelectedJobId] = useState(null);

  useEffect(() => {
    dispatch(fetchMyJobsRequest());
  }, [dispatch]);

  const handleMenuOpen = (event, jobId) => {
    setAnchorEl(event.currentTarget);
    setSelectedJobId(jobId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedJobId(null);
  };

  const handleEdit = () => {
    navigate(`/recruiter/jobs/${selectedJobId}/edit`);
    handleMenuClose();
  };

  const handleViewApplicants = () => {
    navigate(`/recruiter/jobs/${selectedJobId}/applicants`);
    handleMenuClose();
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this job posting?')) {
      dispatch(deleteJobRequest(selectedJobId));
    }
    handleMenuClose();
  };

  const getFilteredJobs = () => {
    if (tabValue === 0) return jobs;
    const statusMap = ['all', 'draft', 'pending', 'published', 'closed'];
    return jobs.filter((job) => job.status === statusMap[tabValue]);
  };

  if (loading && jobs.length === 0) {
    return <Loader variant="page" />;
  }

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" fontWeight={700}>
          Manage Jobs
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate('/recruiter/jobs/new')}
        >
          Post New Job
        </Button>
      </Box>

      <Card>
        <Tabs
          value={tabValue}
          onChange={(e, v) => setTabValue(v)}
          sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}
        >
          <Tab label={`All (${jobs.length})`} />
          <Tab label="Drafts" />
          <Tab label="Pending Review" />
          <Tab label="Published" />
          <Tab label="Closed" />
        </Tabs>

        {getFilteredJobs().length === 0 ? (
          <EmptyState
            icon="briefcase"
            title="No jobs found"
            description="Create your first job posting to start receiving applications"
            actionLabel="Post New Job"
            onAction={() => navigate('/recruiter/jobs/new')}
          />
        ) : (
          <TableContainer component={Paper} elevation={0}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Job Title</TableCell>
                  <TableCell>Location</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="center">Applicants</TableCell>
                  <TableCell>Posted</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {getFilteredJobs().map((job) => (
                  <TableRow key={job.id} hover>
                    <TableCell>
                      <Typography variant="subtitle2" fontWeight={600}>
                        {job.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {job.specialty}
                      </Typography>
                    </TableCell>
                    <TableCell>{job.location || 'Remote'}</TableCell>
                    <TableCell>
                      <Chip
                        label={job.status}
                        size="small"
                        color={STATUS_COLORS[job.status]}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={job.applicantsCount || 0}
                        size="small"
                        variant="outlined"
                        icon={<People />}
                      />
                    </TableCell>
                    <TableCell>
                      {new Date(job.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell align="right">
                      <IconButton
                        size="small"
                        onClick={(e) => handleMenuOpen(e, job.id)}
                      >
                        <MoreVert />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>

      {/* Actions Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleViewApplicants}>
          <People sx={{ mr: 1 }} /> View Applicants
        </MenuItem>
        <MenuItem onClick={handleEdit}>
          <Edit sx={{ mr: 1 }} /> Edit
        </MenuItem>
        <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
          <Delete sx={{ mr: 1 }} /> Delete
        </MenuItem>
      </Menu>
    </Container>
  );
};

export default ManageJobs;

