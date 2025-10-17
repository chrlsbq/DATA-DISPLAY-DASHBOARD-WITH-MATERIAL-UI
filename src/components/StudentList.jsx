import React from 'react';
import {
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Typography,
  Box,
  Chip,
  Paper,
} from '@mui/material';
import { School, Person, AccountCircle } from '@mui/icons-material';

/**
 * StudentList Component
 * Displays a list of students with avatars, names, courses, and year levels
 * Uses common Filipino names for demonstration
 */
const StudentList = () => {
  // Sample student data with Filipino names
  const students = [
    {
      id: 1,
      name: 'Charles D. Buque',
      course: 'Information Technology',
      year: 'Junior',
      avatar: 'CD',
      avatarSrc: '/profile-photo.jpg.jfif',
    },
    {
      id: 2,
      name: 'Maria Santos',
      course: 'Computer Science',
      year: 'Senior',
      avatar: 'MS',
    },
    {
      id: 3,
      name: 'Jose Garcia',
      course: 'Information Technology',
      year: 'Sophomore',
      avatar: 'JG',
    },
    {
      id: 4,
      name: 'Ana Cruz',
      course: 'Computer Engineering',
      year: 'Freshman',
      avatar: 'AC',
    },
    {
      id: 5,
      name: 'Miguel Rodriguez',
      course: 'Information Technology',
      year: 'Junior',
      avatar: 'MR',
    },
    {
      id: 6,
      name: 'Sofia Martinez',
      course: 'Computer Science',
      year: 'Senior',
      avatar: 'SM',
    },
    {
      id: 7,
      name: 'Carlos Lopez',
      course: 'Information Technology',
      year: 'Sophomore',
      avatar: 'CL',
    },
    {
      id: 8,
      name: 'Isabella Reyes',
      course: 'Computer Engineering',
      year: 'Freshman',
      avatar: 'IR',
    },
  ];

  // Function to get year level color
  const getYearColor = (year) => {
    switch (year) {
      case 'Freshman':
        return 'success';
      case 'Sophomore':
        return 'info';
      case 'Junior':
        return 'warning';
      case 'Senior':
        return 'error';
      default:
        return 'default';
    }
  };

  return (
    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', overflow: 'hidden', maxWidth: 400, width: '100%', mx: 'auto' }}>
      <Typography variant="h5" component="h2" gutterBottom sx={{ mb: 3, textAlign: 'center' }}>
        <School sx={{ mr: 1, verticalAlign: 'middle' }} />
        Student Directory
      </Typography>
      
      <List sx={{ width: '100%', overflowY: 'auto', pr: 1, maxHeight: { xs: 420, md: 460 } }}>
        {students.map((student) => (
          <ListItem
            key={student.id}
            sx={{
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              mb: 1,
              backgroundColor: '#fafafa',
              '&:hover': {
                backgroundColor: '#f0f0f0',
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
              },
              transition: 'all 0.2s ease-in-out',
            }}
          >
            <ListItemAvatar>
              <Avatar
                src={student.avatarSrc}
                sx={{
                  bgcolor: student.avatarSrc ? 'transparent' : '#eceff1',
                  color: '#607d8b',
                  width: 48,
                  height: 48,
                }}
              >
                {!student.avatarSrc && <AccountCircle />}
              </Avatar>
            </ListItemAvatar>
            
            <ListItemText
              primary={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                  <Typography variant="h6" component="span">
                    {student.name}
                  </Typography>
                  <Chip
                    label={student.year}
                    color={getYearColor(student.year)}
                    size="small"
                    variant="outlined"
                  />
                </Box>
              }
              secondary={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Person sx={{ fontSize: 16, color: 'text.secondary' }} />
                  <Typography variant="body2" color="text.secondary">
                    {student.course}
                  </Typography>
                </Box>
              }
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default StudentList;
