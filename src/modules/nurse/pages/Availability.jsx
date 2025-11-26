/**
 * Nurse Availability Page
 * Schedule and availability preferences
 */
import React, { useEffect } from 'react';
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
  FormGroup,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import { Button, Card } from '../../common/components';
import ProfileSidebar from '../components/ProfileSidebar';
import {
  fetchProfileRequest,
  updateProfileRequest,
  selectProfile,
  selectProfileLoading,
} from '../store/nurse.slice';

const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const Availability = () => {
  const dispatch = useDispatch();
  const profile = useSelector(selectProfile);
  const loading = useSelector(selectProfileLoading);

  useEffect(() => {
    dispatch(fetchProfileRequest());
  }, [dispatch]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      availableFrom: profile?.availability?.availableFrom || '',
      availableDays: profile?.availability?.availableDays || [],
      preferredStartTime: profile?.availability?.preferredStartTime || '',
      preferredEndTime: profile?.availability?.preferredEndTime || '',
      hoursPerWeek: profile?.availability?.hoursPerWeek || '',
      overtimeWilling: profile?.availability?.overtimeWilling || false,
      weekendWilling: profile?.availability?.weekendWilling || false,
      nightShiftWilling: profile?.availability?.nightShiftWilling || false,
      onCallWilling: profile?.availability?.onCallWilling || false,
    },
    onSubmit: (values) => {
      dispatch(updateProfileRequest({ section: 'availability', data: values }));
    },
  });

  const handleDayToggle = (day) => {
    const current = formik.values.availableDays;
    const updated = current.includes(day)
      ? current.filter((d) => d !== day)
      : [...current, day];
    formik.setFieldValue('availableDays', updated);
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <ProfileSidebar activeSection="availability" />
        </Grid>

        <Grid item xs={12} md={9}>
          <Card title="Availability" subtitle="Set your work schedule preferences">
            <form onSubmit={formik.handleSubmit}>
              <Grid container spacing={3}>
                {/* Available From */}
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    type="date"
                    label="Available From"
                    name="availableFrom"
                    InputLabelProps={{ shrink: true }}
                    value={formik.values.availableFrom}
                    onChange={formik.handleChange}
                  />
                </Grid>

                {/* Hours Per Week */}
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Hours Per Week</InputLabel>
                    <Select
                      name="hoursPerWeek"
                      value={formik.values.hoursPerWeek}
                      label="Hours Per Week"
                      onChange={formik.handleChange}
                    >
                      <MenuItem value="part-time">Part-time (20-30 hrs)</MenuItem>
                      <MenuItem value="full-time">Full-time (40 hrs)</MenuItem>
                      <MenuItem value="overtime">Full-time + Overtime (40+ hrs)</MenuItem>
                      <MenuItem value="flexible">Flexible</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                {/* Preferred Time */}
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    type="time"
                    label="Preferred Start Time"
                    name="preferredStartTime"
                    InputLabelProps={{ shrink: true }}
                    value={formik.values.preferredStartTime}
                    onChange={formik.handleChange}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    type="time"
                    label="Preferred End Time"
                    name="preferredEndTime"
                    InputLabelProps={{ shrink: true }}
                    value={formik.values.preferredEndTime}
                    onChange={formik.handleChange}
                  />
                </Grid>

                {/* Available Days */}
                <Grid item xs={12}>
                  <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1 }}>
                    Available Days
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {DAYS_OF_WEEK.map((day) => (
                      <Button
                        key={day}
                        variant={formik.values.availableDays.includes(day) ? 'contained' : 'outlined'}
                        size="small"
                        onClick={() => handleDayToggle(day)}
                      >
                        {day}
                      </Button>
                    ))}
                  </Box>
                </Grid>

                {/* Willingness */}
                <Grid item xs={12}>
                  <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1 }}>
                    Additional Availability
                  </Typography>
                  <FormGroup row>
                    <FormControlLabel
                      control={<Checkbox name="overtimeWilling" checked={formik.values.overtimeWilling} onChange={formik.handleChange} />}
                      label="Willing to work overtime"
                    />
                    <FormControlLabel
                      control={<Checkbox name="weekendWilling" checked={formik.values.weekendWilling} onChange={formik.handleChange} />}
                      label="Willing to work weekends"
                    />
                    <FormControlLabel
                      control={<Checkbox name="nightShiftWilling" checked={formik.values.nightShiftWilling} onChange={formik.handleChange} />}
                      label="Willing to work night shifts"
                    />
                    <FormControlLabel
                      control={<Checkbox name="onCallWilling" checked={formik.values.onCallWilling} onChange={formik.handleChange} />}
                      label="Willing to be on-call"
                    />
                  </FormGroup>
                </Grid>
              </Grid>

              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
                <Button type="submit" variant="contained" loading={loading}>
                  Save Availability
                </Button>
              </Box>
            </form>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Availability;

