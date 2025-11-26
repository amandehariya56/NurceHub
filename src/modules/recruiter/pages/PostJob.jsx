/**
 * Post Job Page
 * Form for creating/editing job postings
 */
import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  OutlinedInput,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { Button, Card } from '../../common/components';
import { jobPostingSchema } from '../../../utils/validation';
import {
  SPECIALTY_OPTIONS,
  SHIFT_TYPES,
  CONTRACT_TYPES,
  EXPERIENCE_OPTIONS,
  WORK_MODE_OPTIONS,
  SKILLS_OPTIONS,
} from '../../../utils/constants';
import {
  createJobRequest,
  updateJobRequest,
  fetchJobRequest,
  selectCurrentJob,
  selectJobsLoading,
} from '../store/recruiter.slice';

const PostJob = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const currentJob = useSelector(selectCurrentJob);
  const loading = useSelector(selectJobsLoading);
  const isEdit = Boolean(jobId);

  useEffect(() => {
    if (isEdit) {
      dispatch(fetchJobRequest(jobId));
    }
  }, [dispatch, isEdit, jobId]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      title: currentJob?.title || '',
      specialty: currentJob?.specialty || '',
      description: currentJob?.description || '',
      location: currentJob?.location || '',
      workMode: currentJob?.workMode || '',
      shiftType: currentJob?.shiftType || '',
      contractType: currentJob?.contractType || '',
      experience: currentJob?.experience || '',
      salaryMin: currentJob?.salaryMin || '',
      salaryMax: currentJob?.salaryMax || '',
      duration: currentJob?.duration || '',
      requiredSkills: currentJob?.requiredSkills || [],
      requirements: currentJob?.requirements?.join('\n') || '',
      benefits: currentJob?.benefits?.join('\n') || '',
    },
    validationSchema: jobPostingSchema,
    onSubmit: (values) => {
      const data = {
        ...values,
        requirements: values.requirements.split('\n').filter(Boolean),
        benefits: values.benefits.split('\n').filter(Boolean),
      };
      if (isEdit) {
        dispatch(updateJobRequest({ jobId, data }));
      } else {
        dispatch(createJobRequest(data));
      }
      navigate('/recruiter/jobs');
    },
  });

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <Button variant="text" startIcon={<ArrowBack />} onClick={() => navigate(-1)} sx={{ mb: 2 }}>
        Back
      </Button>

      <Card title={isEdit ? 'Edit Job Posting' : 'Create New Job Posting'}>
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={3}>
            {/* Job Title */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Job Title *"
                name="title"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.title && Boolean(formik.errors.title)}
                helperText={formik.touched.title && formik.errors.title}
                placeholder="e.g., Registered Nurse - ICU"
              />
            </Grid>

            {/* Specialty & Experience */}
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Specialty *</InputLabel>
                <Select name="specialty" value={formik.values.specialty} label="Specialty *" onChange={formik.handleChange}>
                  {SPECIALTY_OPTIONS.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Experience Level</InputLabel>
                <Select name="experience" value={formik.values.experience} label="Experience Level" onChange={formik.handleChange}>
                  {EXPERIENCE_OPTIONS.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Location & Work Mode */}
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Location" name="location" value={formik.values.location} onChange={formik.handleChange} placeholder="City, State" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Work Mode</InputLabel>
                <Select name="workMode" value={formik.values.workMode} label="Work Mode" onChange={formik.handleChange}>
                  {WORK_MODE_OPTIONS.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Shift & Contract */}
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Shift Type</InputLabel>
                <Select name="shiftType" value={formik.values.shiftType} label="Shift Type" onChange={formik.handleChange}>
                  {SHIFT_TYPES.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Contract Type</InputLabel>
                <Select name="contractType" value={formik.values.contractType} label="Contract Type" onChange={formik.handleChange}>
                  {CONTRACT_TYPES.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Salary Range */}
            <Grid item xs={12} sm={4}>
              <TextField fullWidth type="number" label="Salary Min ($)" name="salaryMin" value={formik.values.salaryMin} onChange={formik.handleChange} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField fullWidth type="number" label="Salary Max ($)" name="salaryMax" value={formik.values.salaryMax} onChange={formik.handleChange} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField fullWidth label="Duration" name="duration" value={formik.values.duration} onChange={formik.handleChange} placeholder="e.g., 13 weeks" />
            </Grid>

            {/* Required Skills */}
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Required Skills</InputLabel>
                <Select
                  multiple
                  name="requiredSkills"
                  value={formik.values.requiredSkills}
                  onChange={formik.handleChange}
                  input={<OutlinedInput label="Required Skills" />}
                  renderValue={(selected) => (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {selected.map((value) => <Chip key={value} label={value} size="small" />)}
                    </Box>
                  )}
                >
                  {SKILLS_OPTIONS.map((skill) => (
                    <MenuItem key={skill.value} value={skill.value}>{skill.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Description */}
            <Grid item xs={12}>
              <TextField fullWidth multiline rows={5} label="Job Description *" name="description" value={formik.values.description} onChange={formik.handleChange} error={formik.touched.description && Boolean(formik.errors.description)} helperText={formik.touched.description && formik.errors.description} />
            </Grid>

            {/* Requirements */}
            <Grid item xs={12}>
              <TextField fullWidth multiline rows={4} label="Requirements (one per line)" name="requirements" value={formik.values.requirements} onChange={formik.handleChange} placeholder="Enter each requirement on a new line" />
            </Grid>

            {/* Benefits */}
            <Grid item xs={12}>
              <TextField fullWidth multiline rows={3} label="Benefits (one per line)" name="benefits" value={formik.values.benefits} onChange={formik.handleChange} placeholder="Enter each benefit on a new line" />
            </Grid>
          </Grid>

          {/* Actions */}
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 4 }}>
            <Button variant="outlined" onClick={() => navigate(-1)}>Cancel</Button>
            <Button type="submit" variant="contained" loading={loading}>
              {isEdit ? 'Update Job' : 'Create Job'}
            </Button>
          </Box>
        </form>
      </Card>
    </Container>
  );
};

export default PostJob;

