/**
 * Main App Component
 * Handles routing and global components
 */
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsAuthenticated, selectUserRole } from './modules/auth/store/auth.slice';
import { GlobalSnackbar } from './modules/common/components';

// Layouts
import AuthLayout from './layouts/AuthLayout';
import MainLayout from './layouts/MainLayout';

// Auth Pages
import Login from './modules/auth/pages/Login';
import Signup from './modules/auth/pages/Signup';

// Nurse Pages
import JobList from './modules/nurse/pages/JobList';
import JobDetails from './modules/nurse/pages/JobDetails';
import GeneralInfo from './modules/nurse/pages/GeneralInfo';
import Preferences from './modules/nurse/pages/Preferences';
import Experience from './modules/nurse/pages/Experience';
import Skills from './modules/nurse/pages/Skills';
import Licenses from './modules/nurse/pages/Licenses';
import Availability from './modules/nurse/pages/Availability';
import Compensation from './modules/nurse/pages/Compensation';
import Travel from './modules/nurse/pages/Travel';
import Documents from './modules/nurse/pages/Documents';
import ResumeManager from './modules/nurse/pages/ResumeManager';

// Recruiter Pages
import RecruiterDashboard from './modules/recruiter/pages/Dashboard';
import PostJob from './modules/recruiter/pages/PostJob';
import ManageJobs from './modules/recruiter/pages/ManageJobs';
import JobApplicants from './modules/recruiter/pages/JobApplicants';
import OrganizationForm from './modules/recruiter/pages/OrganizationForm';

// Public Pages
import LandingPage from './pages/LandingPage';
import FeaturesPage from './pages/FeaturesPage';
import HowItWorksPage from './pages/HowItWorksPage';
import AboutPage from './pages/AboutPage';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const role = useSelector(selectUserRole);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

// Home redirect based on role (for authenticated users)
const HomeRedirect = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const role = useSelector(selectUserRole);

  // If not authenticated, show landing page
  if (!isAuthenticated) {
    return <LandingPage />;
  }

  // Redirect based on role
  if (role === 'nurse') {
    return <Navigate to="/nurse/jobs" replace />;
  }

  if (role === 'recruiter') {
    return <Navigate to="/recruiter/dashboard" replace />;
  }

  return <LandingPage />;
};

function App() {
  return (
    <>
      <Routes>
        {/* Home Redirect */}
        <Route path="/" element={<HomeRedirect />} />

        {/* Public Pages */}
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/about" element={<AboutPage />} />

        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>

        {/* Nurse Routes */}
        <Route element={<ProtectedRoute allowedRoles={['nurse']}><MainLayout /></ProtectedRoute>}>
          <Route path="/nurse/jobs" element={<JobList />} />
          <Route path="/nurse/jobs/:jobId" element={<JobDetails />} />
          <Route path="/nurse/profile" element={<Navigate to="/nurse/profile/general" replace />} />
          <Route path="/nurse/profile/general" element={<GeneralInfo />} />
          <Route path="/nurse/profile/preferences" element={<Preferences />} />
          <Route path="/nurse/profile/experience" element={<Experience />} />
          <Route path="/nurse/profile/skills" element={<Skills />} />
          <Route path="/nurse/profile/licenses" element={<Licenses />} />
          <Route path="/nurse/profile/availability" element={<Availability />} />
          <Route path="/nurse/profile/compensation" element={<Compensation />} />
          <Route path="/nurse/profile/travel" element={<Travel />} />
          <Route path="/nurse/profile/documents" element={<Documents />} />
          <Route path="/nurse/profile/resumes" element={<ResumeManager />} />
        </Route>

        {/* Recruiter Routes */}
        <Route element={<ProtectedRoute allowedRoles={['recruiter']}><MainLayout /></ProtectedRoute>}>
          <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
          <Route path="/recruiter/jobs" element={<ManageJobs />} />
          <Route path="/recruiter/jobs/new" element={<PostJob />} />
          <Route path="/recruiter/jobs/:jobId/edit" element={<PostJob />} />
          <Route path="/recruiter/jobs/:jobId/applicants" element={<JobApplicants />} />
          <Route path="/recruiter/organization" element={<OrganizationForm />} />
        </Route>

        {/* 404 Redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Global Snackbar */}
      <GlobalSnackbar />
    </>
  );
}

export default App;

