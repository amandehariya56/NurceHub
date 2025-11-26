/**
 * Nurse Experience Page
 * Work history and experience entries
 */
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  IconButton,
  Divider,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import { Add, Delete, Edit } from '@mui/icons-material';
import { Button, Card, Modal, EmptyState } from '../../common/components';
import ProfileSidebar from '../components/ProfileSidebar';
import {
  fetchProfileRequest,
  updateProfileRequest,
  selectProfile,
  selectProfileLoading,
} from '../store/nurse.slice';

const Experience = () => {
  const dispatch = useDispatch();
  const profile = useSelector(selectProfile);
  const loading = useSelector(selectProfileLoading);

  const [modalOpen, setModalOpen] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    organization: '',
    location: '',
    startDate: '',
    endDate: '',
    current: false,
    description: '',
  });

  const experiences = profile?.experience || [];

  useEffect(() => {
    dispatch(fetchProfileRequest());
  }, [dispatch]);

  const handleOpenModal = (index = null) => {
    if (index !== null) {
      setFormData(experiences[index]);
      setEditIndex(index);
    } else {
      setFormData({
        title: '',
        organization: '',
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        description: '',
      });
      setEditIndex(null);
    }
    setModalOpen(true);
  };

  const handleSave = () => {
    let updated;
    if (editIndex !== null) {
      updated = [...experiences];
      updated[editIndex] = formData;
    } else {
      updated = [...experiences, formData];
    }
    dispatch(updateProfileRequest({ section: 'experience', data: updated }));
    setModalOpen(false);
  };

  const handleDelete = (index) => {
    const updated = experiences.filter((_, i) => i !== index);
    dispatch(updateProfileRequest({ section: 'experience', data: updated }));
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <ProfileSidebar activeSection="experience" />
        </Grid>

        <Grid item xs={12} md={9}>
          <Card
            title="Work Experience"
            subtitle="Add your nursing work history"
            headerAction={
              <Button variant="contained" startIcon={<Add />} onClick={() => handleOpenModal()}>
                Add Experience
              </Button>
            }
          >
            {experiences.length === 0 ? (
              <EmptyState
                icon="document"
                title="No experience added"
                description="Add your work experience to improve your profile"
                actionLabel="Add Experience"
                onAction={() => handleOpenModal()}
              />
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {experiences.map((exp, index) => (
                  <Box
                    key={index}
                    sx={{
                      p: 2,
                      border: '1px solid',
                      borderColor: 'divider',
                      borderRadius: 2,
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="h6" fontWeight={600}>{exp.title}</Typography>
                        <Typography color="text.secondary">{exp.organization}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {exp.location} • {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                        </Typography>
                        {exp.description && (
                          <Typography variant="body2" sx={{ mt: 1 }}>{exp.description}</Typography>
                        )}
                      </Box>
                      <Box>
                        <IconButton size="small" onClick={() => handleOpenModal(index)}><Edit /></IconButton>
                        <IconButton size="small" color="error" onClick={() => handleDelete(index)}><Delete /></IconButton>
                      </Box>
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
          </Card>
        </Grid>
      </Grid>

      {/* Add/Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editIndex !== null ? 'Edit Experience' : 'Add Experience'}
        actions={
          <>
            <Button variant="outlined" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleSave} loading={loading}>Save</Button>
          </>
        }
      >
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField fullWidth label="Job Title *" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
          </Grid>
          <Grid item xs={12}>
            <TextField fullWidth label="Organization *" value={formData.organization} onChange={(e) => setFormData({ ...formData, organization: e.target.value })} />
          </Grid>
          <Grid item xs={12}>
            <TextField fullWidth label="Location" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
          </Grid>
          <Grid item xs={6}>
            <TextField fullWidth type="date" label="Start Date" InputLabelProps={{ shrink: true }} value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} />
          </Grid>
          <Grid item xs={6}>
            <TextField fullWidth type="date" label="End Date" InputLabelProps={{ shrink: true }} value={formData.endDate} onChange={(e) => setFormData({ ...formData, endDate: e.target.value })} disabled={formData.current} />
          </Grid>
          <Grid item xs={12}>
            <FormControlLabel control={<Checkbox checked={formData.current} onChange={(e) => setFormData({ ...formData, current: e.target.checked, endDate: '' })} />} label="I currently work here" />
          </Grid>
          <Grid item xs={12}>
            <TextField fullWidth multiline rows={3} label="Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
          </Grid>
        </Grid>
      </Modal>
    </Container>
  );
};

export default Experience;

