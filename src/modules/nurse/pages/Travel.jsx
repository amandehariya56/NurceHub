/**
 * Nurse Travel Preferences Page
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
  Slider,
} from '@mui/material';
import { Button, Card } from '../../common/components';
import ProfileSidebar from '../components/ProfileSidebar';
import {
  fetchProfileRequest,
  updateProfileRequest,
  selectProfile,
  selectProfileLoading,
} from '../store/nurse.slice';

const Travel = () => {
  const dispatch = useDispatch();
  const profile = useSelector(selectProfile);
  const loading = useSelector(selectProfileLoading);

  useEffect(() => {
    dispatch(fetchProfileRequest());
  }, [dispatch]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      willingToTravel: profile?.travel?.willingToTravel || false,
      travelPercentage: profile?.travel?.travelPercentage || 25,
      maxTravelDistance: profile?.travel?.maxTravelDistance || 50,
      preferredStates: profile?.travel?.preferredStates || '',
      passportAvailable: profile?.travel?.passportAvailable || false,
      internationalTravel: profile?.travel?.internationalTravel || false,
      ownVehicle: profile?.travel?.ownVehicle || false,
      validDriverLicense: profile?.travel?.validDriverLicense || false,
    },
    onSubmit: (values) => {
      dispatch(updateProfileRequest({ section: 'travel', data: values }));
    },
  });

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <ProfileSidebar activeSection="travel" />
        </Grid>

        <Grid item xs={12} md={9}>
          <Card title="Travel Preferences" subtitle="Set your travel and relocation preferences">
            <form onSubmit={formik.handleSubmit}>
              <Grid container spacing={3}>
                {/* Willing to Travel */}
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="willingToTravel"
                        checked={formik.values.willingToTravel}
                        onChange={formik.handleChange}
                      />
                    }
                    label="I am willing to travel for work"
                  />
                </Grid>

                {formik.values.willingToTravel && (
                  <>
                    {/* Travel Percentage */}
                    <Grid item xs={12} sm={6}>
                      <Typography gutterBottom>
                        Travel Time: {formik.values.travelPercentage}%
                      </Typography>
                      <Slider
                        name="travelPercentage"
                        value={formik.values.travelPercentage}
                        onChange={(e, value) => formik.setFieldValue('travelPercentage', value)}
                        min={0}
                        max={100}
                        step={5}
                        marks={[
                          { value: 0, label: '0%' },
                          { value: 50, label: '50%' },
                          { value: 100, label: '100%' },
                        ]}
                      />
                    </Grid>

                    {/* Max Distance */}
                    <Grid item xs={12} sm={6}>
                      <Typography gutterBottom>
                        Max Travel Distance: {formik.values.maxTravelDistance} miles
                      </Typography>
                      <Slider
                        name="maxTravelDistance"
                        value={formik.values.maxTravelDistance}
                        onChange={(e, value) => formik.setFieldValue('maxTravelDistance', value)}
                        min={10}
                        max={500}
                        step={10}
                        marks={[
                          { value: 10, label: '10mi' },
                          { value: 250, label: '250mi' },
                          { value: 500, label: '500mi' },
                        ]}
                      />
                    </Grid>
                  </>
                )}

                {/* Preferred States */}
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Preferred States/Regions"
                    name="preferredStates"
                    value={formik.values.preferredStates}
                    onChange={formik.handleChange}
                    placeholder="e.g., California, Texas, Florida"
                    helperText="Enter states you prefer to work in, separated by commas"
                  />
                </Grid>

                {/* Additional Options */}
                <Grid item xs={12}>
                  <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 2 }}>
                    Additional Information
                  </Typography>
                  <FormGroup>
                    <FormControlLabel
                      control={
                        <Checkbox
                          name="validDriverLicense"
                          checked={formik.values.validDriverLicense}
                          onChange={formik.handleChange}
                        />
                      }
                      label="I have a valid driver's license"
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          name="ownVehicle"
                          checked={formik.values.ownVehicle}
                          onChange={formik.handleChange}
                        />
                      }
                      label="I have my own vehicle"
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          name="passportAvailable"
                          checked={formik.values.passportAvailable}
                          onChange={formik.handleChange}
                        />
                      }
                      label="I have a valid passport"
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          name="internationalTravel"
                          checked={formik.values.internationalTravel}
                          onChange={formik.handleChange}
                        />
                      }
                      label="I am open to international travel assignments"
                    />
                  </FormGroup>
                </Grid>
              </Grid>

              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 4 }}>
                <Button type="submit" variant="contained" loading={loading}>
                  Save Travel Preferences
                </Button>
              </Box>
            </form>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Travel;

