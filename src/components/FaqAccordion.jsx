import React from 'react';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  Paper,
} from '@mui/material';
import {
  ExpandMore,
  Help,
  School,
  QuestionAnswer,
} from '@mui/icons-material';

/**
 * FaqAccordion Component
 * Displays frequently asked questions in an accordion format
 * Includes two separate accordion sections for different topics
 */
const FaqAccordion = () => {
  return (
    <Box sx={{ maxWidth: 800, margin: 'auto' }}>
      {/* First Accordion - General Questions */}
      <Paper sx={{ mb: 3, overflow: 'hidden' }}>
        <Box sx={{ p: 2, backgroundColor: 'primary.main', color: 'white' }}>
          <Typography variant="h5" component="h2" sx={{ display: 'flex', alignItems: 'center', color: 'white' }}>
            <Help sx={{ mr: 1 }} />
            General Information
          </Typography>
          <Typography variant="body2" sx={{ mt: 1, color: 'white' }}>
            Common questions about the student dashboard
          </Typography>
        </Box>

        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography variant="h6">
              How do I update my profile information?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" color="text.secondary">
              To update your profile information, click the "Edit Profile" button on your profile card. 
              You can modify your name, email, course, and year level. Changes will be saved automatically 
              and reflected across all dashboard components.
            </Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls="panel2-content"
            id="panel2-header"
          >
            <Typography variant="h6">
              How can I view my portfolio?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" color="text.secondary">
              Click the "View Portfolio" button on your profile card to access your student portfolio. 
              This will open a new page where you can view and manage your academic projects, 
              achievements, and other portfolio items.
            </Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls="panel3-content"
            id="panel3-header"
          >
            <Typography variant="h6">
              What do the notification badges mean?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" color="text.secondary">
              The red badge on your profile picture shows the number of unread messages, while the pink badge 
              shows unread notifications. Click on the respective buttons to view and manage your messages 
              and notifications.
            </Typography>
          </AccordionDetails>
        </Accordion>
      </Paper>

      {/* Second Accordion - Academic Questions */}
      <Paper sx={{ overflow: 'hidden' }}>
        <Box sx={{ p: 2, backgroundColor: 'secondary.main', color: 'white' }}>
          <Typography variant="h5" component="h2" sx={{ display: 'flex', alignItems: 'center', color: 'white' }}>
            <School sx={{ mr: 1 }} />
            Academic Information
          </Typography>
          <Typography variant="body2" sx={{ mt: 1, color: 'white' }}>
            Questions about courses, year levels, and academic features
          </Typography>
        </Box>

        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls="panel4-content"
            id="panel4-header"
          >
            <Typography variant="h6">
              How is the student table sorted and filtered?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" color="text.secondary">
              The student table can be sorted by clicking on the column headers (Name, Course, Year Level). 
              You can also change the number of rows displayed per page using the pagination controls at the bottom. 
              The table supports sorting in both ascending and descending order.
            </Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls="panel5-content"
            id="panel5-header"
          >
            <Typography variant="h6">
              What do the different year level colors mean?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" color="text.secondary">
              Year levels are color-coded for easy identification: Green for Freshman, Blue for Sophomore, 
              Orange for Junior, and Red for Senior. This color coding is consistent across all components 
              including the student list, table, and profile cards.
            </Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls="panel6-content"
            id="panel6-header"
          >
            <Typography variant="h6">
              How can I contact other students?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" color="text.secondary">
              You can find contact information for other students in the student table. Each student's email 
              address is displayed in the table. You can also use the messaging system by clicking on the 
              message button in the notification section to send messages to other students.
            </Typography>
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMore />}
            aria-controls="panel7-content"
            id="panel7-header"
          >
            <Typography variant="h6">
              Is there a mobile version of this dashboard?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" color="text.secondary">
              Yes, this dashboard is fully responsive and works on mobile devices. The layout automatically 
              adjusts to different screen sizes, and all features including sorting, pagination, and navigation 
              are optimized for touch interfaces.
            </Typography>
          </AccordionDetails>
        </Accordion>
      </Paper>
    </Box>
  );
};

export default FaqAccordion;
