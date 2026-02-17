// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import LandingPage from './pages/LandingPage';
// import JobDetails from './pages/JobDetails';
// import { Routes, Route } from 'react-router-dom';
// import Login from './components/Auth/Login';
// import Register from './components/Auth/Register';

// const App = () => (
  
//   <Routes>
//     <Route path="/" element={<LandingPage />} />
//     <Route path="/jobs/:id" element={<JobDetails />} />
//     <Route path="/login" element={<Login />} />
//     <Route path="/register" element={<Register />} />
//   </Routes>
// );

// export default App

// src/App.jsx
import { useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { isTokenExpired, scheduleAutoLogout } from './utils/auth';

import LandingPage from './pages/LandingPage';
import JobDetails   from './pages/JobDetails';
import Login        from './components/Auth/Login';
import Register     from './components/Auth/Register';

export default function App() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    // If already expired, immediately clear and redirect
    if (isTokenExpired(token)) {
      localStorage.removeItem('token');
      navigate('/login', { replace: true });
      return;
    }

    // Otherwise schedule auto-logout when it really expires
    scheduleAutoLogout(token, () => {
      localStorage.removeItem('token');
      alert('Session expired — please log in again.');
      navigate('/login', { replace: true });
    });
  }, [navigate]);

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/jobs/:id" element={<JobDetails />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}
