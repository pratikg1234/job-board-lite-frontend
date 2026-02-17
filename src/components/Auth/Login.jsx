import React, { useState } from 'react';
import { TextField, Button, Container, Typography, Box } from '@mui/material';
import API from '../../services/api';
import { useNavigate } from 'react-router-dom';
import { scheduleAutoLogout } from '../../utils/auth';
import axios from 'axios';

export default function Login() {
    const [form, setForm] = useState({ username: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async () => {
        try {
            // 1) Send credentials
            const res = await axios.post('http://localhost:8082/api/auth/login', form);

            // 2) Extract and store the token
            const token = res.data.token;
            localStorage.setItem('token', token);

            // 4) Finally navigate home
            navigate('/');
        } catch (err) {
            alert('Invalid credentials');
        }
    };

    return (
        <Container maxWidth="sm">
            <Box mt={5}>
                <Typography variant="h5">Login</Typography>
                <TextField fullWidth margin="normal" label="Username" name="username" onChange={handleChange} />
                <TextField fullWidth margin="normal" type="password" label="Password" name="password" onChange={handleChange} />
                <Button variant="contained" onClick={handleSubmit} fullWidth>Login</Button>
            </Box>
        </Container>
    );
}