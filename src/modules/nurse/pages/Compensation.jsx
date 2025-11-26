/**
 * Nurse Compensation Page
 * Salary expectations and benefits preferences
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
  InputAdornment,
} from '@mui/material';
import { Button, Card } from '../../common/components';
import ProfileSidebar from '../components/ProfileSidebar';
import {
  fetchProfileRequest,
  updateProfileRequest,
  selectProfile,
  selectProfileLoading,
} from '../store/nurse.slice';

const BENEFITS_OPTIONS = [
  'Health Insurance',
  'Dental Insurance',
  'Vision Insurance',
  '401(k) Matching',
  'Paid Time Off',
  'Signing Bonus',
  'Relocation Assistance',
  'Housing Stipend',
  'Travel Reimbursement',
  'Continuing Education',
  'Tuition Reimbursement',
  'Life Insurance',
];

const Compensation = () => {
  const dispatch = useDispatch();
  const profile = useSelector(selectProfile);
  const loading = useSelector(selectProfileLoading);

  useEffect(() => {
    dispatch(fetchProfileRequest());
  }, [dispatch]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      salaryExpectationMin: profile?.compensation?.salaryExpectationMin || '',
      salaryExpectationMax: profile?.compensation?.salaryExpectationMax || '',
      salaryType: profile?.compensation?.salaryType || 'yearly',
      preferredBenefits: profile?.compensation?.preferredBenefits || [],
      negotiable: profile?.compensation?.negotiable || true,
    },
    onSubmit: (values) => {
      dispatch(updateProfileRequest({ section: 'compensation', data: values }));
    },
  });

  const handleBenefitToggle = (benefit) => {
    const current = formik.values.preferredBenefits;
    const updated = current.includes(benefit)
      ? current.filter((b) => b !== benefit)
      : [...current, benefit];
    formik.setFieldValue('preferredBenefits', updated);
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <ProfileSidebar activeSection="compensation" />
        </Grid>

        <Grid item xs={12} md={9}>
          <Card title="Compensation" subtitle="Set your salary expectations and benefit preferences">
            <form onSubmit={formik.handleSubmit}>
              <Grid container spacing={3}>
                {/* Salary Type */}
                <Grid item xs={12} sm={4}>
                  <FormControl fullWidth>
                    <InputLabel>Salary Type</InputLabel>
                    <Select
                      name="salaryType"
                      value={formik.values.salaryType}
                      label="Salary Type"
                      onChange={formik.handleChange}
                    >
                      <MenuItem value="hourly">Hourly Rate</MenuItem>
                      <MenuItem value="weekly">Weekly Rate</MenuItem>
                      <MenuItem value="yearly">Annual Salary</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                {/* Min Salary */}
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Minimum"
                    name="salaryExpectationMin"
                    value={formik.values.salaryExpectationMin}
                    onChange={formik.handleChange}
                    InputProps={{
                      startAdornment: <InputAdornment position="start">$</InputAdornment>,
                    }}
                  />
                </Grid>

                {/* Max Salary */}
                <Grid item xs={12} sm={4}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Maximum"
                    name="salaryExpectationMax"
                    value={formik.values.salaryExpectationMax}
                    onChange={formik.handleChange}
                    InputProps={{
                      startAdornment: <InputAdornment position="start">$</InputAdornment>,
                    }}
                  />
                </Grid>

                {/* Negotiable */}
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="negotiable"
                        checked={formik.values.negotiable}
                        onChange={formik.handleChange}
                      />
                    }
                    label="Salary is negotiable for the right opportunity"
                  />
                </Grid>

                {/* Preferred Benefits */}
                <Grid item xs={12}>
                  <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 2 }}>
                    Preferred Benefits
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {BENEFITS_OPTIONS.map((benefit) => (
                      <Button
                        key={benefit}
                        variant={formik.values.preferredBenefits.includes(benefit) ? 'contained' : 'outlined'}
                        size="small"
                        onClick={() => handleBenefitToggle(benefit)}
                        sx={{ borderRadius: 5 }}
                      >
                        {benefit}
                      </Button>
                    ))}
                  </Box>
                </Grid>
              </Grid>

              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 4 }}>
                <Button type="submit" variant="contained" loading={loading}>
                  Save Compensation
                </Button>
              </Box>
            </form>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Compensation;

