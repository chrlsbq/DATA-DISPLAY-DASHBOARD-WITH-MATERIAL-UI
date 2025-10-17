import React from 'react';
import {
  Card,
  CardContent,
  Avatar,
  Typography,
  Button,
  Box,
  Chip,
} from '@mui/material';
import { Edit, Visibility, Email, School } from '@mui/icons-material';

/**
 * StudentProfileCard Component
 * Displays a student's profile information in a card format
 * Includes image, name, title, description, and action buttons
 */
const StudentProfileCard = () => {
  return (
    <Card sx={{ maxWidth: 400, width: '100%', mx: 'auto' }}>
      <CardContent sx={{ textAlign: 'center', p: 3 }}>
        {/* Profile Image - Circular Avatar */}
        <Avatar
          src="/profile-photo.jpg.jfif"
          alt="Charles D. Buque Profile"
          sx={{
            width: 120,
            height: 120,
            margin: '0 auto 16px auto',
            border: '3px solid #1976d2',
          }}
        />
        {/* Student Name */}
        <Typography variant="h5" component="h2" gutterBottom>
          Charles D. Buque
        </Typography>
        
        {/* Course and Year */}
        <Box sx={{ mb: 2 }}>
          <Chip 
            label="Bachelor of Science in Information Technology" 
            color="primary" 
            variant="outlined"
            sx={{ mb: 1 }}
          />
          <br />
          <Chip 
            label="Junior" 
            color="secondary" 
            size="small"
          />
        </Box>
        
        {/* Email */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
          <Email sx={{ fontSize: 16, color: 'text.secondary', mr: 1 }} />
          <Typography variant="body2" color="text.secondary">
            buque.c.bsinfotech@gmail.com
          </Typography>
        </Box>
        
        {/* School */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 3 }}>
          <School sx={{ fontSize: 16, color: 'text.secondary', mr: 1 }} />
          <Typography variant="body2" color="text.secondary">
            Eulogio "Amang" Rodriguez Institute of Science and Technology
          </Typography>
        </Box>
        
        {/* Action Buttons */}
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button
            variant="contained"
            startIcon={<Edit />}
            color="primary"
            sx={{ flex: 1 }}
          >
            Edit Profile
          </Button>
          <Button
            variant="outlined"
            startIcon={<Visibility />}
            color="secondary"
            sx={{ flex: 1 }}
          >
            View Portfolio
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default StudentProfileCard;
