import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Container, TextField, Button, Typography, Box, Paper } from '@mui/material';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function ApplyForm({ jobId }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', email: '' });

  // const [errors, setErrors] = useState({ email: '' });


  const handleChange = e => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const payload = {
      jobId: jobId,
      fullName: form.fullName,
      email: form.email
    };

    try {
      const response = await fetch('http://localhost:8082/api/v1/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        toast.success('Application submitted successfully!', {
          onClose: () => navigate('/'),
          autoClose: 2000
        });
      } else {
        // const err = await response.text();
        // toast.error(`Submission failed: ${err}`);
        const errorText = await response.text();

        // If the server returns a 409 Conflict or known error string
        if (response.status === 409 || errorText.includes("already applied")) {
          toast.error('You have already applied for this job with the same email.');
        } else {
          toast.error(`Submission failed: ${errorText}`);
        }
      }
    } catch (err) {
      console.error(err);
      toast.error('An error occurred while submitting.');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: '#e3f2fd',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        px: 2,
      }}
    >
      <ToastContainer />
      <Paper
        elevation={10}
        sx={{
          p: 5,
          borderRadius: 5,
          width: '100%',
          maxWidth: 500,
          backgroundColor: '#ffffff',
          boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
        }}
      >
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{ fontWeight: '600', color: '#512da8' }}
        >
          Apply for this Job
        </Typography>
        <Typography
          variant="subtitle1"
          align="center"
          sx={{ color: '#616161', mb: 3 }}
        >
          Submit your details below
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Full Name"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            required
            sx={{
              mb: 3,
              '& .MuiOutlinedInput-root': {
                borderRadius: '12px',
              },
            }}
          />
          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            sx={{
              mb: 4,
              '& .MuiOutlinedInput-root': {
                borderRadius: '12px',
              },
            }}
          />

          <Box sx={{ textAlign: 'center' }}>
            <Button
              variant="contained"
              type="submit"
              size="large"
              sx={{
                backgroundColor: '#512da8',
                '&:hover': { backgroundColor: '#311b92' },
                px: 6,
                py: 1.5,
                borderRadius: '30px',
                fontWeight: 'bold',
                fontSize: '1rem',
              }}
            >
              Submit Application
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>

  );
}

export default ApplyForm;
