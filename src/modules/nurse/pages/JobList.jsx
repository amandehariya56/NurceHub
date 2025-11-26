/**
 * Job List Page for Nurses
 * Matches the screenshot with filters sidebar and job cards
 */
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  InputAdornment,
  Tabs,
  Tab,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormGroup,
  FormControlLabel,
  Chip,
  Divider,
} from '@mui/material';
import { Search, LocationOn, FilterList } from '@mui/icons-material';
import { Button, Card, PageLoader, EmptyState } from '../../common/components';
import JobCard from '../components/JobCard';
import {
  fetchJobsRequest,
  setFilters,
  resetFilters,
  selectJobs,
  selectJobsLoading,
  selectJobsFilters,
} from '../../jobs/store/jobs.slice';
import {
  fetchSavedJobsRequest,
  fetchApplicationsRequest,
  selectNurseSavedJobs as selectSavedJobs,
  selectNurseApplications as selectApplications,
} from '../store/nurse.slice';
import {
  SPECIALTY_OPTIONS,
  SHIFT_TYPES,
  CONTRACT_TYPES,
  EXPERIENCE_OPTIONS,
  WORK_MODE_OPTIONS,
} from '../../../utils/constants';

const JobList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const jobs = useSelector(selectJobs);
  const loading = useSelector(selectJobsLoading);
  const filters = useSelector(selectJobsFilters);
  const savedJobs = useSelector(selectSavedJobs);
  const applications = useSelector(selectApplications);

  const [activeTab, setActiveTab] = useState(0);
  const [searchKeyword, setSearchKeyword] = useState('');

  useEffect(() => {
    dispatch(fetchJobsRequest());
    dispatch(fetchSavedJobsRequest());
    dispatch(fetchApplicationsRequest());
  }, [dispatch]);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleSearch = () => {
    dispatch(setFilters({ keyword: searchKeyword }));
    dispatch(fetchJobsRequest());
  };

  const handleFilterChange = (field, value) => {
    dispatch(setFilters({ [field]: value }));
    dispatch(fetchJobsRequest());
  };

  const handleWorkModeChange = (mode) => {
    const current = filters.workMode || [];
    const updated = current.includes(mode)
      ? current.filter((m) => m !== mode)
      : [...current, mode];
    handleFilterChange('workMode', updated);
  };

  const handleClearFilters = () => {
    dispatch(resetFilters());
    setSearchKeyword('');
    dispatch(fetchJobsRequest());
  };

  // Get jobs based on active tab
  const getDisplayJobs = () => {
    switch (activeTab) {
      case 1: // Applied
        return applications.map((app) => app.job).filter(Boolean);
      case 2: // Saved
        return savedJobs;
      default: // Recommended
        return jobs;
    }
  };

  const displayJobs = getDisplayJobs();

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Grid container spacing={3}>
        {/* Left Sidebar - Filters */}
        <Grid item xs={12} md={3}>
          <Card sx={{ position: 'sticky', top: 80 }}>
            <Box sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <FilterList /> Filters
                </Typography>
                <Button variant="text" size="small" onClick={handleClearFilters}>
                  Clear All
                </Button>
              </Box>

              <Divider sx={{ mb: 2 }} />

              {/* Work Mode */}
              <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1 }}>
                Work Mode
              </Typography>
              <FormGroup sx={{ mb: 2 }}>
                {WORK_MODE_OPTIONS.map((opt) => (
                  <FormControlLabel
                    key={opt.value}
                    control={
                      <Checkbox
                        size="small"
                        checked={(filters.workMode || []).includes(opt.value)}
                        onChange={() => handleWorkModeChange(opt.value)}
                      />
                    }
                    label={opt.label}
                  />
                ))}
              </FormGroup>

              {/* Experience */}
              <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                <InputLabel>Experience</InputLabel>
                <Select
                  value={filters.experience || ''}
                  label="Experience"
                  onChange={(e) => handleFilterChange('experience', e.target.value)}
                >
                  <MenuItem value="">All</MenuItem>
                  {EXPERIENCE_OPTIONS.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>

              {/* Specialty */}
              <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                <InputLabel>Specialty</InputLabel>
                <Select
                  value={filters.specialty || ''}
                  label="Specialty"
                  onChange={(e) => handleFilterChange('specialty', e.target.value)}
                >
                  <MenuItem value="">All Specialties</MenuItem>
                  {SPECIALTY_OPTIONS.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>

              {/* Shift Type */}
              <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                <InputLabel>Shift Type</InputLabel>
                <Select
                  value={filters.shiftType || ''}
                  label="Shift Type"
                  onChange={(e) => handleFilterChange('shiftType', e.target.value)}
                >
                  <MenuItem value="">All Shifts</MenuItem>
                  {SHIFT_TYPES.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>

              {/* Contract Type */}
              <FormControl fullWidth size="small">
                <InputLabel>Contract Type</InputLabel>
                <Select
                  value={filters.contractType || ''}
                  label="Contract Type"
                  onChange={(e) => handleFilterChange('contractType', e.target.value)}
                >
                  <MenuItem value="">All Types</MenuItem>
                  {CONTRACT_TYPES.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          </Card>
        </Grid>

        {/* Main Content */}
        <Grid item xs={12} md={9}>
          {/* Search Bar */}
          <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
            <TextField
              fullWidth
              placeholder="Search jobs by title, skill, or keyword..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
              size="small"
            />
            <TextField
              placeholder="Location"
              value={filters.location || ''}
              onChange={(e) => handleFilterChange('location', e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LocationOn />
                  </InputAdornment>
                ),
              }}
              size="small"
              sx={{ width: 200 }}
            />
            <Button variant="contained" onClick={handleSearch}>
              Search
            </Button>
          </Box>

          {/* Tabs */}
          <Tabs value={activeTab} onChange={handleTabChange} sx={{ mb: 3 }}>
            <Tab label="RECOMMENDED" />
            <Tab label={`APPLIED (${applications.length})`} />
            <Tab label={`SAVED JOBS (${savedJobs.length})`} />
          </Tabs>

          {/* Active Filters */}
          {(filters.specialty || filters.shiftType || (filters.workMode?.length > 0)) && (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
              {filters.specialty && (
                <Chip
                  label={`Specialty: ${filters.specialty}`}
                  onDelete={() => handleFilterChange('specialty', '')}
                  size="small"
                />
              )}
              {filters.shiftType && (
                <Chip
                  label={`Shift: ${filters.shiftType}`}
                  onDelete={() => handleFilterChange('shiftType', '')}
                  size="small"
                />
              )}
              {filters.workMode?.map((mode) => (
                <Chip
                  key={mode}
                  label={mode}
                  onDelete={() => handleWorkModeChange(mode)}
                  size="small"
                />
              ))}
            </Box>
          )}

          {/* Job Cards */}
          {loading ? (
            <PageLoader message="Loading jobs..." />
          ) : displayJobs.length === 0 ? (
            <EmptyState
              icon="jobs"
              title="No jobs found"
              description="Try adjusting your filters or search criteria"
            />
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {displayJobs.map((job) => (
                <JobCard
                  key={job.id || job._id}
                  job={job}
                  onView={() => navigate(`/nurse/jobs/${job.id || job._id}`)}
                  isSaved={savedJobs.some((s) => (s.id || s._id) === (job.id || job._id))}
                  isApplied={applications.some((a) => a.job?.id === job.id || a.job?._id === job._id)}
                />
              ))}
            </Box>
          )}
        </Grid>
      </Grid>
    </Container>
  );
};

export default JobList;

