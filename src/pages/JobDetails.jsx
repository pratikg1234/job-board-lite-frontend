import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Paper,
  Divider,
  Chip,
  CircularProgress,
  Grid
} from '@mui/material';
import axios from 'axios';
import ApplicationForm from '../components/ApplicationForm';

const JobDetails = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:8082/api/v1/jobs/${id}`)
      .then(res => {
        console.log('Fetched Data:', res.data);
        setJob(res.data)})
      .catch(err => console.error(err));
  }, [id]);

  if (!job) {
    return (
      <Box sx={{ minHeight: '50vh', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container sx={{ py: 6 }}>
      <Paper elevation={4} sx={{ p: 4, borderRadius: 4 }}>
        <Box mb={3}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#4a148c' }}>
            {job.title}
          </Typography>
          <Typography variant="h6" gutterBottom color="text.secondary">
            {job.company} &mdash; {job.location}
          </Typography>
          <Divider sx={{ my: 2 }} />
        </Box>

        <Box mb={3}>
          <Typography variant="body1" sx={{ lineHeight: 1.7 }}>
            {job.description}
          </Typography>
        </Box>

        <Box mb={4}>
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
            Required Skills
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
            {job.requiredSkills.map((skill, index) => (
              <Chip key={index} label={skill} color="secondary" variant="outlined" />
            ))}
          </Box>
        </Box>

        <Divider sx={{ my: 4 }} />

        <Box>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#6a1b9a' }}>
            Apply Now
          </Typography>
          <ApplicationForm jobId={job.id} />
        </Box>
      </Paper>
    </Container>
  );
};

export default JobDetails;
