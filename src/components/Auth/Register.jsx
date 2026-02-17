import React, { useState } from 'react';
import { TextField, Button, Container, Typography, Box } from '@mui/material';
import API from '../../services/api';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      await API.post('/auth/register', form);
      alert('Registration successful');
      navigate('/login');
    } catch (err) {
      alert('Registration failed');
    }
  };

  return (
    <Container maxWidth="sm">
      <Box mt={5}>
        <Typography variant="h5">Register</Typography>
        <TextField fullWidth margin="normal" label="Username" name="username" onChange={handleChange} />
        <TextField fullWidth margin="normal" type="password" label="Password" name="password" onChange={handleChange} />
        <Button variant="contained" onClick={handleSubmit} fullWidth>Register</Button>
      </Box>
    </Container>
  );
}