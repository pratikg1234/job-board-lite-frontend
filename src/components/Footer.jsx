// import { AppBar, Box, Typography } from '@mui/material';

// const Footer = () => {
//   return (
//     <AppBar
//       component="footer"
//       sx={{
//         bgcolor: '#f0f0f0',
//         textAlign: 'center',
//         // py: 2,
//         width: '100%',
//         mt: 4, 
//         position: 'static',
//       }}
//     >
//       <Typography variant="body2">
//         © 2025 Job Portal. All rights reserved.
//       </Typography>
//     </AppBar>
//   );
// };

// export default Footer;


import { AppBar, Toolbar, Typography } from '@mui/material';

const Footer = () => {
  return (
    <AppBar
      position="fixed"
      sx={{
        top: 'auto',
        bottom: 0,
        width: '100%',
        backgroundColor: '#808080'
      }}
    >
      <Toolbar sx={{ justifyContent: 'center' }}>
        <Typography variant="h6" component="div">
          © 2025 Job Portal. All rights reserved.
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Footer;
