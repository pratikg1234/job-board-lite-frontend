// import { AppBar, Toolbar, Typography } from '@mui/material';

// const Header = () => {
//   return (
//     <AppBar
//       // position="static"
//       sx={{
//         width: '100%',
//         mb: 4 
//       }}
//     >
//       <Toolbar sx={{ justifyContent: 'center' }}>
//         <Typography variant="h6" component="div">
//           Job Portal
//         </Typography>
//       </Toolbar>
//     </AppBar>
//   );
// };

// export default Header;


// src/components/Header.js
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: '#1976d2' }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', cursor: 'pointer' }} onClick={() => navigate('/')}>
          Job Board Lite
        </Typography>
        {/* <Box>
          <Button
            color="inherit"
            onClick={() => navigate('/login')}
            sx={{ marginRight: 2, fontWeight: 600 }}
          >
            Login
          </Button>
          <Button
            variant="outlined"
            sx={{
              color: 'white',
              borderColor: 'white',
              fontWeight: 600,
              '&:hover': {
                backgroundColor: 'white',
                color: '#1976d2',
              },
            }}
            onClick={() => navigate('/register')}
          >
            Register
          </Button>
        </Box> */}
        <Box display="flex" justifyContent="flex-end" mb={2}>
          {isLoggedIn ? (
            <Button
              variant="contained"
              color="error"
              onClick={handleLogout}
              sx={{ mx: 1 }}
            >
              Logout
            </Button>
          ) : (
            <>
              <Button
                variant="contained"
                onClick={() => navigate('/login')}
                sx={{ mx: 1 }}
              >
                Login
              </Button>
              <Button
                variant="contained"
                onClick={() => navigate('/register')}
                sx={{ mx: 1 }}
              >
                Register
              </Button>
            </>
          )}
        </Box>

      </Toolbar>
    </AppBar>
  );
}
