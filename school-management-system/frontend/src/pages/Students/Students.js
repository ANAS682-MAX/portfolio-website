import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const Students = () => {
  return (
    <Container maxWidth="lg">
      <Box mt={4}>
        <Typography variant="h4" gutterBottom>
          Students Management
        </Typography>
        <Typography variant="body1">
          Student management features will be implemented here.
        </Typography>
      </Box>
    </Container>
  );
};

export default Students;



