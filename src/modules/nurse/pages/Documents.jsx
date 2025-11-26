/**
 * Nurse Documents Page
 * Upload and manage documents
 */
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  LinearProgress,
} from '@mui/material';
import {
  CloudUpload,
  Delete,
  Description,
  Image,
  PictureAsPdf,
  Download,
} from '@mui/icons-material';
import { Button, Card, EmptyState } from '../../common/components';
import ProfileSidebar from '../components/ProfileSidebar';
import {
  fetchDocumentsRequest,
  uploadDocumentRequest,
  deleteDocumentRequest,
  selectDocuments,
  selectDocumentsLoading,
  selectUploadProgress,
} from '../store/nurse.slice';

const Documents = () => {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const documents = useSelector(selectDocuments);
  const loading = useSelector(selectDocumentsLoading);
  const uploadProgress = useSelector(selectUploadProgress);

  useEffect(() => {
    dispatch(fetchDocumentsRequest());
  }, [dispatch]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      dispatch(uploadDocumentRequest({ file, type: 'document' }));
    }
    e.target.value = '';
  };

  const handleDelete = (docId) => {
    if (window.confirm('Are you sure you want to delete this document?')) {
      dispatch(deleteDocumentRequest(docId));
    }
  };

  const getFileIcon = (mimeType) => {
    if (mimeType?.includes('pdf')) return <PictureAsPdf color="error" />;
    if (mimeType?.includes('image')) return <Image color="primary" />;
    return <Description color="action" />;
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <ProfileSidebar activeSection="documents" />
        </Grid>

        <Grid item xs={12} md={9}>
          <Card
            title="Documents"
            subtitle="Upload certifications, ID, and other documents"
            headerAction={
              <Button
                variant="contained"
                startIcon={<CloudUpload />}
                onClick={handleUploadClick}
              >
                Upload Document
              </Button>
            }
          >
            <input
              type="file"
              ref={fileInputRef}
              hidden
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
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

            {documents.length === 0 ? (
              <EmptyState
                icon="document"
                title="No documents uploaded"
                description="Upload your certifications, ID, and other important documents"
                actionLabel="Upload Document"
                onAction={handleUploadClick}
              />
            ) : (
              <List>
                {documents.map((doc) => (
                  <ListItem
                    key={doc.id}
                    sx={{
                      border: '1px solid',
                      borderColor: 'divider',
                      borderRadius: 2,
                      mb: 1,
                    }}
                  >
                    <ListItemIcon>{getFileIcon(doc.mimeType)}</ListItemIcon>
                    <ListItemText
                      primary={doc.name}
                      secondary={
                        <>
                          {formatFileSize(doc.size)} • Uploaded on {new Date(doc.createdAt).toLocaleDateString()}
                        </>
                      }
                    />
                    <ListItemSecondaryAction>
                      <IconButton
                        edge="end"
                        onClick={() => window.open(doc.url, '_blank')}
                        sx={{ mr: 1 }}
                      >
                        <Download />
                      </IconButton>
                      <IconButton
                        edge="end"
                        color="error"
                        onClick={() => handleDelete(doc.id)}
                      >
                        <Delete />
                      </IconButton>
                    </ListItemSecondaryAction>
                  </ListItem>
                ))}
              </List>
            )}

            <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
              <Typography variant="subtitle2" fontWeight={600}>
                Accepted file types:
              </Typography>
              <Typography variant="body2" color="text.secondary">
                PDF, DOC, DOCX, JPG, JPEG, PNG (Max 10MB per file)
              </Typography>
            </Box>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Documents;

