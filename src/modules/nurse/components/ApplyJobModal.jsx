/**
 * Apply Job Modal
 * Resume selection and cover letter with auto-fill
 */
import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Alert,
} from '@mui/material';
import { Description, CheckCircle } from '@mui/icons-material';
import { Modal, Button } from '../../common/components';
import { selectResumes, fetchResumesRequest } from '../store/nurse.slice';
import { applyJobRequest, selectApplying, selectApplicationSuccess, clearApplicationSuccess } from '../../jobs/store/jobs.slice';
import { getLastCoverLetter } from '../../../utils/storage';

const ApplyJobModal = ({ open, onClose, job }) => {
  const dispatch = useDispatch();
  const resumes = useSelector(selectResumes);
  const applying = useSelector(selectApplying);
  const applicationSuccess = useSelector(selectApplicationSuccess);

  const [selectedResume, setSelectedResume] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [error, setError] = useState('');

  // Load resumes and auto-fill cover letter
  useEffect(() => {
    if (open) {
      dispatch(fetchResumesRequest());
      const lastCoverLetter = getLastCoverLetter();
      if (lastCoverLetter) {
        setCoverLetter(lastCoverLetter);
      }
    }
  }, [open, dispatch]);

  // Close on success
  useEffect(() => {
    if (applicationSuccess) {
      setTimeout(() => {
        dispatch(clearApplicationSuccess());
        onClose();
      }, 2000);
    }
  }, [applicationSuccess, dispatch, onClose]);

  const handleSubmit = () => {
    if (!selectedResume) {
      setError('Please select a resume');
      return;
    }
    setError('');
    
    dispatch(applyJobRequest({
      jobId: job.id || job._id,
      resumeId: selectedResume,
      coverLetter,
    }));
  };

  const handleClose = () => {
    if (!applying) {
      setSelectedResume('');
      setCoverLetter('');
      setError('');
      onClose();
    }
  };

  // Success state
  if (applicationSuccess) {
    return (
      <Modal open={open} onClose={handleClose} title="Application Submitted" maxWidth="sm">
        <Box sx={{ textAlign: 'center', py: 3 }}>
          <CheckCircle color="success" sx={{ fontSize: 64, mb: 2 }} />
          <Typography variant="h6" fontWeight={600}>
            Your application has been submitted!
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            The recruiter will review your application and get back to you.
          </Typography>
        </Box>
      </Modal>
    );
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={`Apply for ${job?.title || 'Job'}`}
      maxWidth="sm"
      actions={
        <>
          <Button variant="outlined" onClick={handleClose} disabled={applying}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleSubmit} loading={applying}>
            Submit Application
          </Button>
        </>
      }
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {/* Job Info */}
        <Alert severity="info" icon={<Description />}>
          You are applying for <strong>{job?.title}</strong> at{' '}
          <strong>{job?.company?.name || job?.organization?.name || 'the organization'}</strong>
        </Alert>

        {/* Resume Selection */}
        <FormControl fullWidth error={Boolean(error)}>
          <InputLabel>Select Resume *</InputLabel>
          <Select
            value={selectedResume}
            label="Select Resume *"
            onChange={(e) => {
              setSelectedResume(e.target.value);
              setError('');
            }}
          >
            {resumes.length === 0 ? (
              <MenuItem disabled>No resumes uploaded. Please upload one first.</MenuItem>
            ) : (
              resumes.map((resume) => (
                <MenuItem key={resume.id || resume._id} value={resume.id || resume._id}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Description fontSize="small" />
                    {resume.name || resume.fileName}
                    {resume.isDefault && (
                      <Typography variant="caption" color="primary.main" sx={{ ml: 1 }}>
                        (Default)
                      </Typography>
                    )}
                  </Box>
                </MenuItem>
              ))
            )}
          </Select>
          {error && <FormHelperText>{error}</FormHelperText>}
          {resumes.length === 0 && (
            <FormHelperText>
              Go to Profile → Resume Manager to upload your resume
            </FormHelperText>
          )}
        </FormControl>

        {/* Cover Letter */}
        <TextField
          fullWidth
          label="Cover Letter (Optional)"
          multiline
          rows={6}
          value={coverLetter}
          onChange={(e) => setCoverLetter(e.target.value)}
          placeholder="Write a brief cover letter explaining why you're a good fit for this position..."
          helperText="Your last cover letter is auto-filled for convenience"
        />
      </Box>
    </Modal>
  );
};

ApplyJobModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  job: PropTypes.object,
};

export default ApplyJobModal;

