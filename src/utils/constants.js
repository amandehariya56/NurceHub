/**
 * Application Constants
 * Centralized constants for dropdowns, options, and configurations
 */

// User Roles
export const ROLES = {
  NURSE: 'nurse',
  RECRUITER: 'recruiter',
  ADMIN: 'admin',
};

// Work Status Options (for nurse signup)
export const WORK_STATUS_OPTIONS = [
  { value: 'fresher', label: 'Fresher' },
  { value: 'experienced', label: 'Experienced' },
  { value: 'currently_employed', label: 'Currently Employed' },
  { value: 'not_working', label: 'Not Working' },
];

// Gender Options
export const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'na', label: 'Prefer not to say' },
];

// Travel Preferences
export const TRAVEL_PREFERENCE_OPTIONS = [
  { value: 'travel_nurse', label: 'Travel Nurse' },
  { value: 'stationary', label: 'Stationary Nurse' },
  { value: 'hybrid', label: 'Hybrid' },
];

// Primary Categories
export const PRIMARY_CATEGORIES = [
  { value: 'travel', label: 'Travel' },
  { value: 'stationary', label: 'Stationary' },
  { value: 'specialized', label: 'Specialized' },
  { value: 'crisis_humanitarian', label: 'Crisis & Humanitarian' },
];

// Crisis/Humanitarian Sub-options
export const CRISIS_HUMANITARIAN_OPTIONS = [
  { value: 'disaster_response', label: 'Disaster Response' },
  { value: 'refugee_camps', label: 'Refugee Camps' },
  { value: 'conflict_zones', label: 'Conflict Zones' },
  { value: 'pandemic_response', label: 'Pandemic Response' },
  { value: 'humanitarian_missions', label: 'Humanitarian Missions' },
];

// Skills & Specialties
export const SKILLS_OPTIONS = [
  { value: 'icu', label: 'ICU' },
  { value: 'emergency_er', label: 'Emergency/ER' },
  { value: 'pediatric', label: 'Pediatric' },
  { value: 'or_surgical', label: 'OR/Surgical' },
  { value: 'nicu', label: 'NICU' },
  { value: 'telehealth', label: 'Telehealth' },
  { value: 'geriatric', label: 'Geriatric Care' },
  { value: 'mental_health', label: 'Mental Health/Psychiatric' },
  { value: 'public_health', label: 'Public Health' },
  { value: 'community_health', label: 'Community Health' },
  { value: 'home_health', label: 'Home Health' },
  { value: 'hospice', label: 'Hospice' },
  { value: 'labor_delivery', label: 'Labour & Delivery' },
  { value: 'crisis_disaster', label: 'Crisis/Disaster Response' },
];

// License Types
export const LICENSE_TYPES = [
  { value: 'rn', label: 'Registered Nurse (RN)' },
  { value: 'lpn', label: 'Licensed Practical Nurse (LPN)' },
  { value: 'lvn', label: 'Licensed Vocational Nurse (LVN)' },
  { value: 'aprn', label: 'Advanced Practice Registered Nurse (APRN)' },
  { value: 'np', label: 'Nurse Practitioner (NP)' },
  { value: 'crna', label: 'Certified Registered Nurse Anesthetist (CRNA)' },
  { value: 'cnm', label: 'Certified Nurse Midwife (CNM)' },
];

// Shift Types
export const SHIFT_TYPES = [
  { value: 'day', label: 'Day' },
  { value: 'night', label: 'Night' },
  { value: 'evening', label: 'Evening' },
  { value: 'rotating', label: 'Rotating' },
  { value: 'flexible', label: 'Flexible' },
];

// Contract Types
export const CONTRACT_TYPES = [
  { value: 'full_time', label: 'Full-time' },
  { value: 'part_time', label: 'Part-time' },
  { value: 'contract', label: 'Contract' },
  { value: 'per_diem', label: 'Per Diem' },
  { value: 'travel', label: 'Travel' },
];

// Contract Durations
export const CONTRACT_DURATIONS = [
  { value: '4_weeks', label: '4 Weeks' },
  { value: '8_weeks', label: '8 Weeks' },
  { value: '13_weeks', label: '13 Weeks' },
  { value: '26_weeks', label: '26 Weeks' },
  { value: 'permanent', label: 'Permanent' },
];

// Hospital Sizes
export const HOSPITAL_SIZES = [
  { value: 'small', label: 'Small (< 100 beds)' },
  { value: 'medium', label: 'Medium (100-300 beds)' },
  { value: 'large', label: 'Large (300+ beds)' },
];

// Setting Preferences
export const SETTING_PREFERENCES = [
  { value: 'urban', label: 'Urban' },
  { value: 'rural', label: 'Rural' },
  { value: 'remote', label: 'Remote' },
  { value: 'any', label: 'Any' },
];

// Organization Types
export const ORGANIZATION_TYPES = [
  { value: 'hospital', label: 'Hospital' },
  { value: 'clinic', label: 'Clinic' },
  { value: 'nursing_home', label: 'Nursing Home' },
  { value: 'home_health', label: 'Home Health Agency' },
  { value: 'staffing_agency', label: 'Staffing Agency' },
  { value: 'other', label: 'Other' },
];

// Job Status
export const JOB_STATUS = {
  DRAFT: 'draft',
  UNDER_REVIEW: 'under_review',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  PUBLISHED: 'published',
  UNPUBLISHED: 'unpublished',
  CLOSED: 'closed',
};

// Application Status
export const APPLICATION_STATUS = {
  APPLIED: 'applied',
  REVIEWED: 'reviewed',
  SHORTLISTED: 'shortlisted',
  DECLINED: 'declined',
  WITHDRAWN: 'withdrawn',
  HIRED: 'hired',
};

// Specialty Options (alias for jobs)
export const SPECIALTY_OPTIONS = SKILLS_OPTIONS;

// Experience Options
export const EXPERIENCE_OPTIONS = [
  { value: '0-1', label: '0-1 years' },
  { value: '1-3', label: '1-3 years' },
  { value: '3-5', label: '3-5 years' },
  { value: '5-10', label: '5-10 years' },
  { value: '10+', label: '10+ years' },
];

// Work Mode Options
export const WORK_MODE_OPTIONS = [
  { value: 'on_site', label: 'On-site' },
  { value: 'remote', label: 'Remote' },
  { value: 'hybrid', label: 'Hybrid' },
];

// US States
export const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
  'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
  'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana',
  'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi',
  'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey',
  'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma',
  'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
  'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
  'West Virginia', 'Wisconsin', 'Wyoming',
];

// Countries
export const COUNTRIES = [
  { value: 'US', label: 'United States' },
  { value: 'CA', label: 'Canada' },
  { value: 'UK', label: 'United Kingdom' },
  { value: 'AU', label: 'Australia' },
  { value: 'IN', label: 'India' },
];

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  LOGOUT: '/auth/logout',
  VERIFY_OTP: '/auth/verify-otp',
  RESEND_OTP: '/auth/resend-otp',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',

  // Nurse
  NURSE_PROFILE: '/nurse/profile',
  NURSE_RESUMES: '/nurse/resumes',
  NURSE_DOCUMENTS: '/nurse/documents',
  NURSE_APPLICATIONS: '/nurse/applications',
  NURSE_SAVED_JOBS: '/nurse/saved-jobs',

  // Recruiter
  RECRUITER_PROFILE: '/recruiter/profile',
  RECRUITER_ORGANIZATION: '/recruiter/organization',
  RECRUITER_JOBS: '/recruiter/jobs',
  RECRUITER_APPLICANTS: '/recruiter/applicants',

  // Jobs
  JOBS: '/jobs',
  JOB_APPLY: '/jobs/:id/apply',
  JOB_SAVE: '/jobs/:id/save',

  // Messaging
  CONVERSATIONS: '/messages/conversations',
  MESSAGES: '/messages',

  // Notifications
  NOTIFICATIONS: '/notifications',
};

