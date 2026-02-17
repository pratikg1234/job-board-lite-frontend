import { useEffect, useState } from 'react';
import JobSearch from '../components/JobSearch';
import Header from '../components/Header'
import {
  TextField,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Chip,
  Box,
  Stack,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import Footer from '../components/Footer';
import API from '../services/api';

function Home() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem('token');

  useEffect(() => {
    if (!isLoggedIn) return;

    API.get('/v1/jobs')
      .then(res => {
        console.log('Fetched Jobs:', res.data);
        setJobs(res.data);
      })
      .catch(err => console.error(err));
  }, [isLoggedIn]);


  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: '2rem' }}>
      <Header />
      <Typography variant="h3" align="center">Job Board Lite</Typography>
      <Typography variant="h6" align="center" mt={1}>Find your dream job today</Typography>
      <JobSearch setJobs={setJobs} />

      <Grid container spacing={3} mt={3}>
        {filteredJobs.map(job => (
          <Grid item xs={12} md={6} key={job.id}>
            <Card
              sx={{
                width: 200,
                height: 280,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                p: 2,
                borderRadius: 2,
                boxShadow: 3,
                backgroundColor: job.id % 2 === 0 ? '#fce4ec' : '#e3f2fd'
              }}
            >
              <CardContent>
                <Typography variant="h6"
                  fontWeight={600}
                  sx={{
                    color: '#1976d2',
                    overflow: 'hidden',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                  }}>
                  {job.title}
                </Typography>
                <Typography variant="subtitle1" sx={{ color: '#6a1b9a' }}>
                  {job.company}
                </Typography>

                <Stack spacing={1} mt={2}>

                  <Box display="flex" alignItems="center">
                    <CurrencyRupeeIcon fontSize="small" sx={{ color: '#6a1b9a' }} />
                    <Typography variant="body2" sx={{ color: '#2e7d32' }}>
                      {job.salaryRange || 'Unpaid'}
                    </Typography>
                  </Box>
                  <Box display="flex" alignItems="center">
                    <LocationOnIcon fontSize="small" sx={{ mr: 1, color: '#d84315' }} />
                    <Typography variant="body2" sx={{ color: '#d84315' }}>
                      {job.location || 'Multiple locations'}
                    </Typography>
                  </Box>

                </Stack>

                <Chip
                  label={job.id % 2 === 0 ? "Internship" : "Full-time"}
                  color="warning"
                  size="small"
                  sx={{ mt: 2, backgroundColor: '#ff9800', color: 'white' }}
                />
              </CardContent>

              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                px={2}
                pb={2}
              >
                <Box display="flex" flexDirection="column" alignItems="center" ml={4.5}>
                  <Button
                    variant="contained"
                    sx={{
                      backgroundColor: '#0288d1',
                      '&:hover': { backgroundColor: '#0277bd' },
                    }}
                    onClick={() => navigate(`/jobs/${job.id}`)}
                  >
                    Apply
                  </Button>
                </Box>

              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Footer />
    </div>


  );
}

export default Home;


