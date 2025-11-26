/**
 * Yup Validation Schemas
 * Centralized validation schemas for all forms
 */
import * as Yup from 'yup';

// Common validation rules
const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/;
const passwordMinLength = 6;

// ============ Auth Schemas ============

export const loginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email address').required('Email is required'),
  password: Yup.string().required('Password is required'),
});

export const nurseSignupSchema = Yup.object().shape({
  fullName: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters')
    .required('Full name is required'),
  email: Yup.string().email('Invalid email address').required('Email is required'),
  mobileNumber: Yup.string()
    .matches(phoneRegex, 'Invalid phone number')
    .required('Mobile number is required'),
  password: Yup.string()
    .min(passwordMinLength, `Password must be at least ${passwordMinLength} characters`)
    .required('Password is required'),
  workStatus: Yup.string().required('Work status is required'),
});

export const recruiterSignupSchema = Yup.object().shape({
  fullName: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .required('Full name is required'),
  email: Yup.string().email('Invalid email address').required('Email is required'),
  mobileNumber: Yup.string()
    .matches(phoneRegex, 'Invalid phone number')
    .required('Mobile number is required'),
  password: Yup.string()
    .min(passwordMinLength, `Password must be at least ${passwordMinLength} characters`)
    .required('Password is required'),
});

export const otpSchema = Yup.object().shape({
  otp: Yup.string()
    .matches(/^[0-9]{6}$/, 'OTP must be 6 digits')
    .required('OTP is required'),
});

// ============ Nurse Profile Schemas ============

export const generalInfoSchema = Yup.object().shape({
  fullName: Yup.string().required('Full name is required'),
  displayName: Yup.string(),
  gender: Yup.string().oneOf(['male', 'female', 'na'], 'Invalid gender'),
  contactNumber: Yup.string().matches(phoneRegex, 'Invalid phone number'),
  city: Yup.string(),
  state: Yup.string(),
  country: Yup.string(),
});

export const preferencesSchema = Yup.object().shape({
  willingToRelocate: Yup.boolean(),
  travelPreferences: Yup.array().of(Yup.string()),
  relocationStates: Yup.array().of(Yup.string()),
  internationalRelocation: Yup.boolean(),
  internationalCountries: Yup.array().of(Yup.string()),
  primaryCategories: Yup.array().of(Yup.string()),
});

export const licensesSchema = Yup.object().shape({
  licenseType: Yup.string(),
  licenseStates: Yup.array().of(Yup.string()),
  licenseNumber: Yup.string(),
  expiryDate: Yup.date().nullable(),
  multiStateLicense: Yup.boolean(),
  specialtyCertifications: Yup.array().of(Yup.string()),
});

export const experienceSchema = Yup.object().shape({
  totalYears: Yup.number().min(0).max(50),
  yearsInSpecialty: Yup.number().min(0).max(50),
  lastPositionTitle: Yup.string(),
  lastEmployer: Yup.string(),
  jobType: Yup.string(),
  shiftType: Yup.string(),
  contractDuration: Yup.string(),
  hospitalSize: Yup.string(),
  settingPreference: Yup.string(),
  highAcuity: Yup.boolean(),
});

export const availabilitySchema = Yup.object().shape({
  availableFrom: Yup.date().nullable(),
  immediateJoining: Yup.boolean(),
  hourlyAvailability: Yup.string(),
  weekendAvailability: Yup.boolean(),
  overtimeAllowed: Yup.boolean(),
});

export const compensationSchema = Yup.object().shape({
  expectedHourlyRate: Yup.number().min(0),
  expectedWeeklyPay: Yup.number().min(0),
  travelPackage: Yup.boolean(),
  housingNeeded: Yup.boolean(),
  stipendRequired: Yup.boolean(),
  visaAssistance: Yup.boolean(),
  sponsorshipRequired: Yup.boolean(),
});

// ============ Job Schemas ============

export const jobPostSchema = Yup.object().shape({
  title: Yup.string().required('Job title is required'),
  specialty: Yup.string().required('Specialty is required'),
  shiftType: Yup.string().required('Shift type is required'),
  location: Yup.object().shape({
    city: Yup.string().required('City is required'),
    state: Yup.string().required('State is required'),
  }),
  salaryMin: Yup.number().min(0, 'Salary must be positive'),
  salaryMax: Yup.number().min(0, 'Salary must be positive'),
  contractType: Yup.string().required('Contract type is required'),
  description: Yup.string().required('Job description is required'),
  requirements: Yup.string(),
  startDate: Yup.date().nullable(),
});

// Alias for PostJob page
export const jobPostingSchema = Yup.object().shape({
  title: Yup.string().required('Job title is required'),
  specialty: Yup.string().required('Specialty is required'),
  description: Yup.string().required('Job description is required'),
});

// ============ Organization Schema ============

export const organizationSchema = Yup.object().shape({
  organizationName: Yup.string().required('Organization name is required'),
  organizationType: Yup.string().required('Organization type is required'),
  country: Yup.string().required('Country is required'),
  state: Yup.string().required('State is required'),
  city: Yup.string().required('City is required'),
  address: Yup.string(),
  website: Yup.string().url('Invalid URL'),
  contactEmail: Yup.string().email('Invalid email'),
  contactPhone: Yup.string().matches(phoneRegex, 'Invalid phone number'),
  organizationSize: Yup.string(),
  description: Yup.string(),
});

// ============ Job Application Schema ============

export const jobApplicationSchema = Yup.object().shape({
  resumeId: Yup.string().required('Please select a resume'),
  coverLetter: Yup.string().max(2000, 'Cover letter must be less than 2000 characters'),
});

