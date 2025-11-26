/**
 * Signup Page
 * Role selection + registration form matching screenshots
 */
import React, { useState, useEffect } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import {
  Box,
  Typography,
  TextField,
  Link,
  InputAdornment,
  IconButton,
  Alert,
  ToggleButton,
  ToggleButtonGroup,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import {
  Person,
  Email,
  Phone,
  Visibility,
  VisibilityOff,
  Work,
  Business,
} from '@mui/icons-material';
import { Button } from '../../common/components';
import { nurseSignupSchema, recruiterSignupSchema } from '../../../utils/validation';
import { WORK_STATUS_OPTIONS } from '../../../utils/constants';
import {
  registerRequest,
  selectAuthLoading,
  selectAuthError,
  clearError,
} from '../store/auth.slice';

const Signup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const loading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);

  const [role, setRole] = useState('nurse');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const formik = useFormik({
    initialValues: {
      fullName: '',
      email: '',
      mobile: '',
      password: '',
      workStatus: '',
    },
    validationSchema: role === 'nurse' ? nurseSignupSchema : recruiterSignupSchema,
    onSubmit: (values) => {
      dispatch(registerRequest({ ...values, role }));
    },
  });

  const handleRoleChange = (event, newRole) => {
    if (newRole) {
      setRole(newRole);
      formik.resetForm();
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 3 }}>
        <Typography variant="h5" fontWeight={700} color="primary.main" gutterBottom>
          Create Account
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Join Viscera as a {role === 'nurse' ? 'Nurse' : 'Recruiter'}
        </Typography>
      </Box>

      {/* Role Toggle */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
        <ToggleButtonGroup
          value={role}
          exclusive
          onChange={handleRoleChange}
          sx={{
            '& .MuiToggleButton-root': {
              px: 4,
              py: 1,
              '&.Mui-selected': {
                bgcolor: 'primary.main',
                color: 'white',
                '&:hover': { bgcolor: 'primary.dark' },
              },
            },
          }}
        >
          <ToggleButton value="nurse">
            <Person sx={{ mr: 1 }} /> Nurse
          </ToggleButton>
          <ToggleButton value="recruiter">
            <Business sx={{ mr: 1 }} /> Recruiter
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {/* Error Alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* Signup Form */}
      <form onSubmit={formik.handleSubmit}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            fullWidth
            label="Full Name"
            name="fullName"
            placeholder="Enter your full name"
            value={formik.values.fullName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.fullName && Boolean(formik.errors.fullName)}
            helperText={formik.touched.fullName && formik.errors.fullName}
            InputProps={{
              endAdornment: <InputAdornment position="end"><Person color="action" /></InputAdornment>,
            }}
          />

          <TextField
            fullWidth
            label="Email ID"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
            InputProps={{
              endAdornment: <InputAdornment position="end"><Email color="action" /></InputAdornment>,
            }}
          />

          <TextField
            fullWidth
            label="Mobile Number"
            name="mobile"
            placeholder="Enter your mobile number"
            value={formik.values.mobile}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.mobile && Boolean(formik.errors.mobile)}
            helperText={formik.touched.mobile && formik.errors.mobile}
            InputProps={{
              endAdornment: <InputAdornment position="end"><Phone color="action" /></InputAdornment>,
            }}
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Create a password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.password && Boolean(formik.errors.password)}
            helperText={formik.touched.password && formik.errors.password}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {/* Work Status - Only for Nurse */}
          {role === 'nurse' && (
            <FormControl fullWidth error={formik.touched.workStatus && Boolean(formik.errors.workStatus)}>
              <InputLabel>Work Status</InputLabel>
              <Select
                name="workStatus"
                value={formik.values.workStatus}
                label="Work Status"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                endAdornment={<InputAdornment position="end" sx={{ mr: 2 }}><Work color="action" /></InputAdornment>}
              >
                {WORK_STATUS_OPTIONS.map((opt) => (
                  <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                ))}
              </Select>
            </FormControl>
          )}

          <Button type="submit" variant="contained" fullWidth size="large" loading={loading} sx={{ mt: 1 }}>
            Create Account
          </Button>
        </Box>
      </form>

      {/* Login link */}
      <Box sx={{ textAlign: 'center', mt: 3 }}>
        <Typography variant="body2" color="text.secondary">
          Already have an account?{' '}
          <Link component={RouterLink} to="/login" fontWeight={500}>Sign In</Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default Signup;

