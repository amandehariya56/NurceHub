/**
 * Nurse Preferences Page
 * Job preferences and work settings
 */
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import {
  Box,
  Container,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  OutlinedInput,
  FormGroup,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import { Button, Card } from '../../common/components';
import ProfileSidebar from '../components/ProfileSidebar';
import {
  SPECIALTY_OPTIONS,
  SHIFT_TYPES,
  CONTRACT_TYPES,
  WORK_MODE_OPTIONS,
} from '../../../utils/constants';
import {
  fetchProfileRequest,
  updateProfileRequest,
  selectProfile,
  selectProfileLoading,
} from '../store/nurse.slice';

const Preferences = () => {
  const dispatch = useDispatch();
  const profile = useSelector(selectProfile);
  const loading = useSelector(selectProfileLoading);

  useEffect(() => {
    dispatch(fetchProfileRequest());
  }, [dispatch]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      preferredSpecialties: profile?.preferences?.preferredSpecialties || [],
      preferredShifts: profile?.preferences?.preferredShifts || [],
      preferredContractTypes: profile?.preferences?.preferredContractTypes || [],
      preferredWorkModes: profile?.preferences?.preferredWorkModes || [],
      preferredLocations: profile?.preferences?.preferredLocations || '',
      willingToRelocate: profile?.preferences?.willingToRelocate || false,
      noticePeriod: profile?.preferences?.noticePeriod || '',
    },
    onSubmit: (values) => {
      dispatch(updateProfileRequest({ section: 'preferences', data: values }));
    },
  });

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <ProfileSidebar activeSection="preferences" />
        </Grid>

        <Grid item xs={12} md={9}>
          <Card title="Job Preferences" subtitle="Set your ideal job criteria">
            <form onSubmit={formik.handleSubmit}>
              <Grid container spacing={3}>
                {/* Preferred Specialties */}
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <InputLabel>Preferred Specialties</InputLabel>
                    <Select
                      multiple
                      name="preferredSpecialties"
                      value={formik.values.preferredSpecialties}
                      onChange={formik.handleChange}
                      input={<OutlinedInput label="Preferred Specialties" />}
                      renderValue={(selected) => (
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                          {selected.map((value) => (
                            <Chip key={value} label={value} size="small" />
                          ))}
                        </Box>
                      )}
                    >
                      {SPECIALTY_OPTIONS.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                {/* Preferred Shifts */}
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Preferred Shifts</InputLabel>
                    <Select
                      multiple
                      name="preferredShifts"
                      value={formik.values.preferredShifts}
                      onChange={formik.handleChange}
                      input={<OutlinedInput label="Preferred Shifts" />}
                      renderValue={(selected) => selected.join(', ')}
                    >
                      {SHIFT_TYPES.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                {/* Contract Types */}
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Contract Types</InputLabel>
                    <Select
                      multiple
                      name="preferredContractTypes"
                      value={formik.values.preferredContractTypes}
                      onChange={formik.handleChange}
                      input={<OutlinedInput label="Contract Types" />}
                      renderValue={(selected) => selected.join(', ')}
                    >
                      {CONTRACT_TYPES.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                {/* Work Modes */}
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Work Modes</InputLabel>
                    <Select
                      multiple
                      name="preferredWorkModes"
                      value={formik.values.preferredWorkModes}
                      onChange={formik.handleChange}
                      input={<OutlinedInput label="Work Modes" />}
                      renderValue={(selected) => selected.join(', ')}
                    >
                      {WORK_MODE_OPTIONS.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                {/* Notice Period */}
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Notice Period"
                    name="noticePeriod"
                    value={formik.values.noticePeriod}
                    onChange={formik.handleChange}
                    placeholder="e.g., 2 weeks, Immediate"
                  />
                </Grid>

                {/* Preferred Locations */}
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Preferred Locations"
                    name="preferredLocations"
                    value={formik.values.preferredLocations}
                    onChange={formik.handleChange}
                    placeholder="e.g., New York, California, Texas"
                    helperText="Enter cities or states separated by commas"
                  />
                </Grid>

                {/* Willing to Relocate */}
                <Grid item xs={12}>
                  <FormGroup>
                    <FormControlLabel
                      control={
                        <Checkbox
                          name="willingToRelocate"
                          checked={formik.values.willingToRelocate}
                          onChange={formik.handleChange}
                        />
                      }
                      label="I am willing to relocate for the right opportunity"
                    />
                  </FormGroup>
                </Grid>
              </Grid>

              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
                <Button type="submit" variant="contained" loading={loading}>
                  Save Preferences
                </Button>
              </Box>
            </form>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Preferences;

