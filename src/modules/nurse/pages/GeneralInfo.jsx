/**
 * Nurse General Info Page
 * Profile general information form matching screenshot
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
  Avatar,
  IconButton,
} from '@mui/material';
import { PhotoCamera } from '@mui/icons-material';
import { Button, Card } from '../../common/components';
import ProfileSidebar from '../components/ProfileSidebar';
import { generalInfoSchema } from '../../../utils/validation';
import { WORK_STATUS_OPTIONS, GENDER_OPTIONS } from '../../../utils/constants';
import {
  fetchProfileRequest,
  updateProfileRequest,
  selectProfile,
  selectProfileLoading,
} from '../store/nurse.slice';

const GeneralInfo = () => {
  const dispatch = useDispatch();
  const profile = useSelector(selectProfile);
  const loading = useSelector(selectProfileLoading);

  useEffect(() => {
    dispatch(fetchProfileRequest());
  }, [dispatch]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      fullName: profile?.generalInfo?.fullName || '',
      email: profile?.generalInfo?.email || '',
      mobile: profile?.generalInfo?.mobile || '',
      dateOfBirth: profile?.generalInfo?.dateOfBirth || '',
      gender: profile?.generalInfo?.gender || '',
      address: profile?.generalInfo?.address || '',
      city: profile?.generalInfo?.city || '',
      state: profile?.generalInfo?.state || '',
      zipCode: profile?.generalInfo?.zipCode || '',
      workStatus: profile?.generalInfo?.workStatus || '',
      bio: profile?.generalInfo?.bio || '',
    },
    validationSchema: generalInfoSchema,
    onSubmit: (values) => {
      dispatch(updateProfileRequest({ section: 'generalInfo', data: values }));
    },
  });

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Grid container spacing={3}>
        {/* Sidebar */}
        <Grid item xs={12} md={3}>
          <ProfileSidebar activeSection="general" />
        </Grid>

        {/* Main Content */}
        <Grid item xs={12} md={9}>
          <Card title="General Information" subtitle="Manage your personal details">
            <form onSubmit={formik.handleSubmit}>
              {/* Profile Photo */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 4 }}>
                <Avatar
                  src={profile?.avatar}
                  sx={{ width: 100, height: 100, bgcolor: 'primary.main' }}
                >
                  {formik.values.fullName?.charAt(0) || 'N'}
                </Avatar>
                <Box>
                  <IconButton
                    color="primary"
                    component="label"
                    sx={{ border: '1px solid', borderColor: 'primary.main' }}
                  >
                    <PhotoCamera />
                    <input hidden accept="image/*" type="file" />
                  </IconButton>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Upload a professional photo
                  </Typography>
                </Box>
              </Box>

              <Grid container spacing={2}>
                {/* Full Name */}
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="fullName"
                    value={formik.values.fullName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.fullName && Boolean(formik.errors.fullName)}
                    helperText={formik.touched.fullName && formik.errors.fullName}
                  />
                </Grid>

                {/* Email */}
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email ID"
                    name="email"
                    type="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.email && Boolean(formik.errors.email)}
                    helperText={formik.touched.email && formik.errors.email}
                    disabled
                  />
                </Grid>

                {/* Mobile */}
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Mobile Number"
                    name="mobile"
                    value={formik.values.mobile}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.mobile && Boolean(formik.errors.mobile)}
                    helperText={formik.touched.mobile && formik.errors.mobile}
                  />
                </Grid>

                {/* Date of Birth */}
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Date of Birth"
                    name="dateOfBirth"
                    type="date"
                    value={formik.values.dateOfBirth}
                    onChange={formik.handleChange}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>

                {/* Gender */}
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Gender</InputLabel>
                    <Select
                      name="gender"
                      value={formik.values.gender}
                      label="Gender"
                      onChange={formik.handleChange}
                    >
                      {GENDER_OPTIONS.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                {/* Work Status */}
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Work Status</InputLabel>
                    <Select
                      name="workStatus"
                      value={formik.values.workStatus}
                      label="Work Status"
                      onChange={formik.handleChange}
                    >
                      {WORK_STATUS_OPTIONS.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                {/* Address */}
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Address"
                    name="address"
                    value={formik.values.address}
                    onChange={formik.handleChange}
                  />
                </Grid>

                {/* City, State, Zip */}
                <Grid item xs={12} sm={4}>
                  <TextField fullWidth label="City" name="city" value={formik.values.city} onChange={formik.handleChange} />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField fullWidth label="State" name="state" value={formik.values.state} onChange={formik.handleChange} />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField fullWidth label="Zip Code" name="zipCode" value={formik.values.zipCode} onChange={formik.handleChange} />
                </Grid>

                {/* Bio */}
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Professional Bio"
                    name="bio"
                    multiline
                    rows={4}
                    value={formik.values.bio}
                    onChange={formik.handleChange}
                    placeholder="Tell us about yourself and your nursing career..."
                  />
                </Grid>
              </Grid>

              {/* Submit Button */}
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
                <Button type="submit" variant="contained" loading={loading}>
                  Save Changes
                </Button>
              </Box>
            </form>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default GeneralInfo;

