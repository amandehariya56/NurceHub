/**
 * Nurse Licenses & Certifications Page
 */
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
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
  IconButton,
} from '@mui/material';
import { Add, Delete, Edit, VerifiedUser } from '@mui/icons-material';
import { Button, Card, Modal, EmptyState } from '../../common/components';
import ProfileSidebar from '../components/ProfileSidebar';
import { LICENSE_TYPES, US_STATES } from '../../../utils/constants';
import {
  fetchProfileRequest,
  updateProfileRequest,
  selectProfile,
  selectProfileLoading,
} from '../store/nurse.slice';

const Licenses = () => {
  const dispatch = useDispatch();
  const profile = useSelector(selectProfile);
  const loading = useSelector(selectProfileLoading);

  const [modalOpen, setModalOpen] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [formData, setFormData] = useState({
    type: '',
    licenseNumber: '',
    state: '',
    expirationDate: '',
    isCompact: false,
  });

  const licenses = profile?.licenses || [];

  useEffect(() => {
    dispatch(fetchProfileRequest());
  }, [dispatch]);

  const handleOpenModal = (index = null) => {
    if (index !== null) {
      setFormData(licenses[index]);
      setEditIndex(index);
    } else {
      setFormData({ type: '', licenseNumber: '', state: '', expirationDate: '', isCompact: false });
      setEditIndex(null);
    }
    setModalOpen(true);
  };

  const handleSave = () => {
    let updated;
    if (editIndex !== null) {
      updated = [...licenses];
      updated[editIndex] = formData;
    } else {
      updated = [...licenses, formData];
    }
    dispatch(updateProfileRequest({ section: 'licenses', data: updated }));
    setModalOpen(false);
  };

  const handleDelete = (index) => {
    const updated = licenses.filter((_, i) => i !== index);
    dispatch(updateProfileRequest({ section: 'licenses', data: updated }));
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <ProfileSidebar activeSection="licenses" />
        </Grid>

        <Grid item xs={12} md={9}>
          <Card
            title="Licenses & Certifications"
            subtitle="Add your nursing licenses and certifications"
            headerAction={
              <Button variant="contained" startIcon={<Add />} onClick={() => handleOpenModal()}>
                Add License
              </Button>
            }
          >
            {licenses.length === 0 ? (
              <EmptyState
                icon="document"
                title="No licenses added"
                description="Add your nursing licenses and certifications"
                actionLabel="Add License"
                onAction={() => handleOpenModal()}
              />
            ) : (
              <Grid container spacing={2}>
                {licenses.map((license, index) => (
                  <Grid item xs={12} sm={6} key={index}>
                    <Box
                      sx={{
                        p: 2,
                        border: '1px solid',
                        borderColor: 'divider',
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 2,
                      }}
                    >
                      <VerifiedUser color="primary" sx={{ mt: 0.5 }} />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle1" fontWeight={600}>
                          {license.type}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          License #: {license.licenseNumber}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          State: {license.state} {license.isCompact && '(Compact)'}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Expires: {license.expirationDate}
                        </Typography>
                      </Box>
                      <Box>
                        <IconButton size="small" onClick={() => handleOpenModal(index)}>
                          <Edit fontSize="small" />
                        </IconButton>
                        <IconButton size="small" color="error" onClick={() => handleDelete(index)}>
                          <Delete fontSize="small" />
                        </IconButton>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            )}
          </Card>
        </Grid>
      </Grid>

      {/* Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editIndex !== null ? 'Edit License' : 'Add License'}
        actions={
          <>
            <Button variant="outlined" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleSave} loading={loading}>Save</Button>
          </>
        }
      >
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <FormControl fullWidth>
              <InputLabel>License Type *</InputLabel>
              <Select
                value={formData.type}
                label="License Type *"
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                {LICENSE_TYPES.map((opt) => (
                  <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="License Number *"
              value={formData.licenseNumber}
              onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>State *</InputLabel>
              <Select
                value={formData.state}
                label="State *"
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              >
                {US_STATES.map((state) => (
                  <MenuItem key={state} value={state}>{state}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              type="date"
              label="Expiration Date"
              InputLabelProps={{ shrink: true }}
              value={formData.expirationDate}
              onChange={(e) => setFormData({ ...formData, expirationDate: e.target.value })}
            />
          </Grid>
        </Grid>
      </Modal>
    </Container>
  );
};

export default Licenses;

