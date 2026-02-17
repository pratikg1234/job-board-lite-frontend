import React, { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';
import axios from 'axios';
import API from '../services/api';

const JobSearch = ({ setJobs }) => {
  const [keyword, setKeyword] = useState('');
  const isLoggedIn = !!localStorage.getItem('token');
  
  const handleSearch = () => {
    API.get(`/v1/jobs/search?role=${keyword}`)
      .then(res => setJobs(res.data))
      .catch(() => setJobs([]));
  };

  if(!isLoggedIn) return null;
  return (
    <Box display="flex" gap={2} mt={3}>
      <TextField
        fullWidth
        label="Search by Role"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      <Button variant="contained" onClick={handleSearch}>Search</Button>
    </Box>
  );
};

export default JobSearch;
