import React from 'react';
import { ThemeProvider, CssBaseline, Container, Typography, Box, Grid } from '@mui/material';
import { School, Dashboard } from '@mui/icons-material';
import theme from './theme';

// Import all components
import StudentProfileCard from './components/StudentProfileCard';
import StudentList from './components/StudentList';
import AvatarWithBadge from './components/AvatarWithBadge';
import StudentTable from './components/StudentTable';
import FaqAccordion from './components/FaqAccordion';

/**
 * Main App Component
 * Integrates all Material-UI components into a comprehensive student dashboard
 * Uses ThemeProvider for consistent styling and responsive layout
 */
function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="xl" sx={{ py: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Header Section */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography 
            variant="h3" 
            component="h1" 
            gutterBottom 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              color: 'primary.main',
              fontWeight: 'bold'
            }}
          >
            <Dashboard sx={{ mr: 2, fontSize: '2.5rem' }} />
            Student Dashboard
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
            Comprehensive Student Information Management System
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Built with React + Vite and Material-UI Components
          </Typography>
        </Box>

        {/* Stack: Profile, then Notifications, then Directory */}
        <Grid container spacing={3} sx={{ mb: 6 }} direction="column" alignItems="center" justifyContent="center">
          <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Typography variant="h5" component="h2" gutterBottom sx={{ mb: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: 'primary.main' }}>
              <School sx={{ mr: 0.5, color: 'primary.main', fontSize: '1.25rem' }} />
              Student Profile
            </Typography>
            <StudentProfileCard />
          </Grid>

          <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Typography variant="h5" component="h2" gutterBottom sx={{ mb: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: 'primary.main' }}>
              <School sx={{ mr: 0.5, color: 'primary.main', fontSize: '1.25rem' }} />
              Notifications & Messages
            </Typography>
            <AvatarWithBadge />
          </Grid>

          <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Typography variant="h5" component="h2" gutterBottom sx={{ mb: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: 'primary.main' }}>
              <School sx={{ mr: 0.5, color: 'primary.main', fontSize: '1.25rem' }} />
              Student Directory
            </Typography>
            <StudentList />
          </Grid>
        </Grid>

        {/* Student Table Section */}
        <Box sx={{ mb: 6, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Typography variant="h5" component="h2" gutterBottom sx={{ mb: 2, display: 'flex', alignItems: 'center', color: 'primary.main' }}>
            <School sx={{ mr: 0.5, color: 'primary.main', fontSize: '1.25rem' }} />
            Detailed Student Information
          </Typography>
          <StudentTable />
        </Box>

        {/* FAQ Section */}
        <Box sx={{ mb: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Typography variant="h5" component="h2" gutterBottom sx={{ mb: 2, display: 'flex', alignItems: 'center', color: 'primary.main' }}>
            <School sx={{ mr: 0.5, color: 'primary.main', fontSize: '1.25rem' }} />
            Frequently Asked Questions
          </Typography>
          <FaqAccordion />
        </Box>

        {/* Footer */}
        <Box sx={{ textAlign: 'center', mt: 6, pt: 4, borderTop: '1px solid #e0e0e0' }}>
          <Typography variant="body2" color="text.secondary">
            Student Dashboard - Built with React, Vite, and Material-UI
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Charles D. Buque - Bachelor of Science in Information Technology
          </Typography>
        </Box>
      </Container>
    </ThemeProvider>
  );
}

export default App;