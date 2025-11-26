/**
 * Nurse Resume Manager Page
 * Upload and manage multiple resumes
 */
import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  Chip,
  LinearProgress,
} from '@mui/material';
import {
  CloudUpload,
  Delete,
  PictureAsPdf,
  Description,
  Star,
  StarBorder,
} from '@mui/icons-material';
import { Button, Card, EmptyState } from '../../common/components';
import ProfileSidebar from '../components/ProfileSidebar';
import {
  fetchResumesRequest,
  uploadResumeRequest,
  deleteResumeRequest,
  setPrimaryResumeRequest,
  selectResumes,
  selectResumesLoading,
  selectUploadProgress,
} from '../store/nurse.slice';

const ResumeManager = () => {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const resumes = useSelector(selectResumes);
  const loading = useSelector(selectResumesLoading);
  const uploadProgress = useSelector(selectUploadProgress);

  useEffect(() => {
    dispatch(fetchResumesRequest());
  }, [dispatch]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      dispatch(uploadResumeRequest(file));
    }
    e.target.value = '';
  };

  const handleDelete = (resumeId) => {
    if (window.confirm('Are you sure you want to delete this resume?')) {
      dispatch(deleteResumeRequest(resumeId));
    }
  };

  const handleSetPrimary = (resumeId) => {
    dispatch(setPrimaryResumeRequest(resumeId));
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <ProfileSidebar activeSection="resumes" />
        </Grid>

        <Grid item xs={12} md={9}>
          <Card
            title="Resume Manager"
            subtitle="Upload and manage your resumes"
            headerAction={
              <Button
                variant="contained"
                startIcon={<CloudUpload />}
                onClick={handleUploadClick}
                disabled={resumes.length >= 5}
              >
                Upload Resume
              </Button>
            }
          >
            <input
              type="file"
              ref={fileInputRef}
              hidden
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
            />

            {/* Upload Progress */}
            {uploadProgress > 0 && uploadProgress < 100 && (
              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Uploading... {uploadProgress}%
                </Typography>
                <LinearProgress variant="determinate" value={uploadProgress} />
              </Box>
            )}

            {resumes.length === 0 ? (
              <EmptyState
                icon="document"
                title="No resumes uploaded"
                description="Upload your resume to apply for jobs quickly"
                actionLabel="Upload Resume"
                onAction={handleUploadClick}
              />
            ) : (
              <Grid container spacing={2}>
                {resumes.map((resume) => (
                  <Grid item xs={12} sm={6} key={resume.id}>
                    <Box
                      sx={{
                        p: 2,
                        border: '2px solid',
                        borderColor: resume.isPrimary ? 'primary.main' : 'divider',
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        position: 'relative',
                        bgcolor: resume.isPrimary ? 'primary.50' : 'transparent',
                      }}
                    >
                      {resume.mimeType?.includes('pdf') ? (
                        <PictureAsPdf sx={{ fontSize: 40, color: 'error.main' }} />
                      ) : (
                        <Description sx={{ fontSize: 40, color: 'primary.main' }} />
                      )}

                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography
                          variant="subtitle1"
                          fontWeight={600}
                          sx={{ 
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {resume.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Updated: {new Date(resume.updatedAt).toLocaleDateString()}
                        </Typography>
                        {resume.isPrimary && (
                          <Chip
                            label="Primary"
                            size="small"
                            color="primary"
                            sx={{ mt: 0.5 }}
                          />
                        )}
                      </Box>

                      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                        <IconButton
                          size="small"
                          onClick={() => handleSetPrimary(resume.id)}
                          color={resume.isPrimary ? 'primary' : 'default'}
                          title={resume.isPrimary ? 'Primary resume' : 'Set as primary'}
                        >
                          {resume.isPrimary ? <Star /> : <StarBorder />}
                        </IconButton>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDelete(resume.id)}
                          disabled={resume.isPrimary}
                          title={resume.isPrimary ? 'Cannot delete primary resume' : 'Delete'}
                        >
                          <Delete />
                        </IconButton>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            )}

            <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
              <Typography variant="subtitle2" fontWeight={600}>
                Tips:
              </Typography>
              <Typography variant="body2" color="text.secondary">
                • You can upload up to 5 resumes
              </Typography>
              <Typography variant="body2" color="text.secondary">
                • Set one resume as primary - it will be auto-selected when applying
              </Typography>
              <Typography variant="body2" color="text.secondary">
                • Accepted formats: PDF, DOC, DOCX (Max 5MB)
              </Typography>
            </Box>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ResumeManager;

