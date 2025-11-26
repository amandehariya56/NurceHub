/**
 * Organization Form Page
 * Recruiter organization profile setup
 */
import React, { useEffect, useRef } from 'react';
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
import { CameraAlt } from '@mui/icons-material';
import { Button, Card } from '../../common/components';
import { organizationSchema } from '../../../utils/validation';
import {
  fetchOrganizationRequest,
  updateOrganizationRequest,
  uploadLogoRequest,
  selectOrganization,
  selectOrganizationLoading,
} from '../store/recruiter.slice';

const ORGANIZATION_TYPES = [
  { value: 'hospital', label: 'Hospital' },
  { value: 'clinic', label: 'Clinic' },
  { value: 'nursing_home', label: 'Nursing Home' },
  { value: 'home_health', label: 'Home Health Agency' },
  { value: 'staffing', label: 'Staffing Agency' },
  { value: 'other', label: 'Other' },
];

const OrganizationForm = () => {
  const dispatch = useDispatch();
  const organization = useSelector(selectOrganization);
  const loading = useSelector(selectOrganizationLoading);
  const fileInputRef = useRef(null);

  useEffect(() => {
    dispatch(fetchOrganizationRequest());
  }, [dispatch]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: organization?.name || '',
      type: organization?.type || '',
      website: organization?.website || '',
      phone: organization?.phone || '',
      email: organization?.email || '',
      address: organization?.address || '',
      city: organization?.city || '',
      state: organization?.state || '',
      zipCode: organization?.zipCode || '',
      description: organization?.description || '',
      employeeCount: organization?.employeeCount || '',
    },
    validationSchema: organizationSchema,
    onSubmit: (values) => {
      dispatch(updateOrganizationRequest(values));
    },
  });

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      dispatch(uploadLogoRequest(file));
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <Typography variant="h5" fontWeight={700} sx={{ mb: 3 }}>
        Organization Profile
      </Typography>

      <Grid container spacing={3}>
        {/* Logo Section */}
        <Grid item xs={12} md={4}>
          <Card title="Organization Logo">
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 3 }}>
              <Box sx={{ position: 'relative', mb: 2 }}>
                <Avatar
                  src={organization?.logo}
                  sx={{ width: 120, height: 120, bgcolor: 'primary.main' }}
                >
                  {organization?.name?.charAt(0) || 'O'}
                </Avatar>
                <IconButton
                  size="small"
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    bgcolor: 'background.paper',
                    boxShadow: 1,
                  }}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <CameraAlt fontSize="small" />
                </IconButton>
              </Box>
              <input
                type="file"
                ref={fileInputRef}
                hidden
                accept="image/*"
                onChange={handleLogoUpload}
              />
              <Typography variant="body2" color="text.secondary" textAlign="center">
                Click the camera icon to upload your organization logo
              </Typography>
            </Box>
          </Card>
        </Grid>

        {/* Form Section */}
        <Grid item xs={12} md={8}>
          <Card title="Organization Details">
            <form onSubmit={formik.handleSubmit}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Organization Name *"
                    name="name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.name && Boolean(formik.errors.name)}
                    helperText={formik.touched.name && formik.errors.name}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Organization Type</InputLabel>
                    <Select
                      name="type"
                      value={formik.values.type}
                      label="Organization Type"
                      onChange={formik.handleChange}
                    >
                      {ORGANIZATION_TYPES.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Employee Count"
                    name="employeeCount"
                    value={formik.values.employeeCount}
                    onChange={formik.handleChange}
                    placeholder="e.g., 50-100"
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    type="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Phone"
                    name="phone"
                    value={formik.values.phone}
                    onChange={formik.handleChange}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Website"
                    name="website"
                    value={formik.values.website}
                    onChange={formik.handleChange}
                    placeholder="https://"
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Address"
                    name="address"
                    value={formik.values.address}
                    onChange={formik.handleChange}
                  />
                </Grid>

                <Grid item xs={12} sm={4}>
                  <TextField fullWidth label="City" name="city" value={formik.values.city} onChange={formik.handleChange} />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField fullWidth label="State" name="state" value={formik.values.state} onChange={formik.handleChange} />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField fullWidth label="ZIP Code" name="zipCode" value={formik.values.zipCode} onChange={formik.handleChange} />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Description"
                    name="description"
                    value={formik.values.description}
                    onChange={formik.handleChange}
                    placeholder="Tell candidates about your organization..."
                  />
                </Grid>
              </Grid>

              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
                <Button type="submit" variant="contained" loading={loading}>
                  Save Organization
                </Button>
              </Box>
            </form>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default OrganizationForm;

