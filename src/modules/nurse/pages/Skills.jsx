/**
 * Nurse Skills Page
 * Technical and clinical skills
 */
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Chip,
  Autocomplete,
} from '@mui/material';
import { Button, Card } from '../../common/components';
import ProfileSidebar from '../components/ProfileSidebar';
import { SKILLS_OPTIONS } from '../../../utils/constants';
import {
  fetchProfileRequest,
  updateProfileRequest,
  selectProfile,
  selectProfileLoading,
} from '../store/nurse.slice';

const Skills = () => {
  const dispatch = useDispatch();
  const profile = useSelector(selectProfile);
  const loading = useSelector(selectProfileLoading);

  const [clinicalSkills, setClinicalSkills] = useState([]);
  const [technicalSkills, setTechnicalSkills] = useState([]);
  const [softSkills, setSoftSkills] = useState([]);
  const [customSkill, setCustomSkill] = useState('');

  useEffect(() => {
    dispatch(fetchProfileRequest());
  }, [dispatch]);

  useEffect(() => {
    if (profile?.skills) {
      setClinicalSkills(profile.skills.clinical || []);
      setTechnicalSkills(profile.skills.technical || []);
      setSoftSkills(profile.skills.soft || []);
    }
  }, [profile]);

  const handleSave = () => {
    dispatch(updateProfileRequest({
      section: 'skills',
      data: {
        clinical: clinicalSkills,
        technical: technicalSkills,
        soft: softSkills,
      },
    }));
  };

  const handleAddCustomSkill = (type) => {
    if (!customSkill.trim()) return;
    
    if (type === 'clinical') {
      setClinicalSkills([...clinicalSkills, customSkill.trim()]);
    } else if (type === 'technical') {
      setTechnicalSkills([...technicalSkills, customSkill.trim()]);
    } else {
      setSoftSkills([...softSkills, customSkill.trim()]);
    }
    setCustomSkill('');
  };

  const skillSuggestions = SKILLS_OPTIONS.map((s) => s.value);

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <ProfileSidebar activeSection="skills" />
        </Grid>

        <Grid item xs={12} md={9}>
          <Card title="Skills" subtitle="Showcase your nursing skills and competencies">
            {/* Clinical Skills */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
                Clinical Skills
              </Typography>
              <Autocomplete
                multiple
                freeSolo
                options={skillSuggestions}
                value={clinicalSkills}
                onChange={(_, newValue) => setClinicalSkills(newValue)}
                renderTags={(value, getTagProps) =>
                  value.map((option, index) => (
                    <Chip
                      key={index}
                      label={option}
                      {...getTagProps({ index })}
                      color="primary"
                      variant="outlined"
                    />
                  ))
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Add clinical skills (e.g., IV Therapy, Wound Care)"
                  />
                )}
              />
            </Box>

            {/* Technical Skills */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
                Technical Skills
              </Typography>
              <Autocomplete
                multiple
                freeSolo
                options={['EMR Systems', 'EPIC', 'Cerner', 'Meditech', 'Telemetry', 'Ventilator Management']}
                value={technicalSkills}
                onChange={(_, newValue) => setTechnicalSkills(newValue)}
                renderTags={(value, getTagProps) =>
                  value.map((option, index) => (
                    <Chip
                      key={index}
                      label={option}
                      {...getTagProps({ index })}
                      color="secondary"
                      variant="outlined"
                    />
                  ))
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Add technical skills (e.g., EMR Systems, EPIC)"
                  />
                )}
              />
            </Box>

            {/* Soft Skills */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
                Soft Skills
              </Typography>
              <Autocomplete
                multiple
                freeSolo
                options={['Communication', 'Teamwork', 'Problem Solving', 'Time Management', 'Empathy', 'Leadership']}
                value={softSkills}
                onChange={(_, newValue) => setSoftSkills(newValue)}
                renderTags={(value, getTagProps) =>
                  value.map((option, index) => (
                    <Chip
                      key={index}
                      label={option}
                      {...getTagProps({ index })}
                      color="success"
                      variant="outlined"
                    />
                  ))
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Add soft skills (e.g., Communication, Leadership)"
                  />
                )}
              />
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button variant="contained" onClick={handleSave} loading={loading}>
                Save Skills
              </Button>
            </Box>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Skills;

