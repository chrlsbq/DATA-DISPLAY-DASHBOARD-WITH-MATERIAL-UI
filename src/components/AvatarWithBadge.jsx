import React from 'react';
import {
  Avatar,
  Badge,
  Box,
  Typography,
  Paper,
  IconButton,
  Tooltip,
  Button,
  Chip,
} from '@mui/material';
import {
  Notifications,
  Mail,
  Message,
  ClearAll,
} from '@mui/icons-material';

/**
 * AvatarWithBadge Component
 * Displays a user's profile picture with badge counts for notifications and messages
 * Shows unread messages and notifications count
 */
const AvatarWithBadge = () => {
  // Sample data for notifications and messages
  const unreadMessages = 5;
  const unreadNotifications = 12;

  return (
    <Paper sx={{ p: 4, textAlign: 'center', maxWidth: 400, width: '100%', mx: 'auto' }}>
      {/* Profile Section - Center */}
      <Box sx={{ mb: 4 }}>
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
        <Typography variant="h6" component="h3" gutterBottom>
          Charles D. Buque
        </Typography>
        <Chip 
          label="Bachelor of Science in Information Technology" 
          color="primary" 
          variant="outlined"
          size="small"
        />
      </Box>

      {/* Messages and Notifications in Circles */}
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 4, mb: 3 }}>
        {/* Messages Circle */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Badge
            badgeContent={unreadMessages}
            color="error"
            overlap="circular"
            anchorOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
          >
            <Avatar
              sx={{
                width: 60,
                height: 60,
                bgcolor: 'primary.main',
                color: 'white',
              }}
            >
              <Message />
            </Avatar>
          </Badge>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Messages
          </Typography>
        </Box>

        {/* Notifications Circle */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Badge
            badgeContent={unreadNotifications}
            color="secondary"
            overlap="circular"
            anchorOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
          >
            <Avatar
              sx={{
                width: 60,
                height: 60,
                bgcolor: 'secondary.main',
                color: 'white',
              }}
            >
              <Notifications />
            </Avatar>
          </Badge>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Notifications
          </Typography>
        </Box>
      </Box>

      {/* Clear All Notifications Button */}
      <Button
        variant="outlined"
        startIcon={<ClearAll />}
        color="secondary"
        sx={{ 
          borderRadius: '20px',
          textTransform: 'none',
          px: 3,
        }}
      >
        Clear All Notifications
      </Button>
    </Paper>
  );
};

export default AvatarWithBadge;
