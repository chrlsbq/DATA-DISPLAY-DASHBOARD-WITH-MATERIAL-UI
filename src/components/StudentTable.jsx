import React, { useState, useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  TableSortLabel,
  Typography,
  Box,
  Chip,
  Avatar,
} from '@mui/material';
import { School, Person, AccountCircle } from '@mui/icons-material';

/**
 * StudentTable Component
 * Displays student information in a table format with sorting and pagination
 * Includes columns for name, email, course, and year level
 */
const StudentTable = () => {
  // Sample student data
  const students = [
    {
      id: 1,
      name: 'Charles D. Buque',
      email: 'buque.c.bsinfotech@gmail.com',
      course: 'Information Technology',
      year: 'Junior',
      avatarSrc: '/profile-photo.jpg.jfif',
    },
    {
      id: 2,
      name: 'Maria Santos',
      email: 'maria.santos@student.edu',
      course: 'Computer Science',
      year: 'Senior',
    },
    {
      id: 3,
      name: 'Jose Garcia',
      email: 'jose.garcia@student.edu',
      course: 'Information Technology',
      year: 'Sophomore',
    },
    {
      id: 4,
      name: 'Ana Cruz',
      email: 'ana.cruz@student.edu',
      course: 'Computer Engineering',
      year: 'Freshman',
    },
    {
      id: 5,
      name: 'Miguel Rodriguez',
      email: 'miguel.rodriguez@student.edu',
      course: 'Information Technology',
      year: 'Junior',
    },
    {
      id: 6,
      name: 'Sofia Martinez',
      email: 'sofia.martinez@student.edu',
      course: 'Computer Science',
      year: 'Senior',
    },
    {
      id: 7,
      name: 'Carlos Lopez',
      email: 'carlos.lopez@student.edu',
      course: 'Information Technology',
      year: 'Sophomore',
    },
    {
      id: 8,
      name: 'Isabella Reyes',
      email: 'isabella.reyes@student.edu',
      course: 'Computer Engineering',
      year: 'Freshman',
    },
    {
      id: 9,
      name: 'Diego Torres',
      email: 'diego.torres@student.edu',
      course: 'Information Technology',
      year: 'Junior',
    },
    {
      id: 10,
      name: 'Valentina Flores',
      email: 'valentina.flores@student.edu',
      course: 'Computer Science',
      year: 'Senior',
    },
    {
      id: 11,
      name: 'Sebastian Ramos',
      email: 'sebastian.ramos@student.edu',
      course: 'Computer Engineering',
      year: 'Sophomore',
    },
    {
      id: 12,
      name: 'Camila Herrera',
      email: 'camila.herrera@student.edu',
      course: 'Information Technology',
      year: 'Freshman',
    },
  ];

  // State for pagination and sorting
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [orderBy, setOrderBy] = useState('name');
  const [order, setOrder] = useState('asc');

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

  // Function to get initials from name
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase();
  };

  // Sorting function
  const handleSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  // Sort and paginate data
  const sortedAndPaginatedStudents = useMemo(() => {
    const sorted = [...students].sort((a, b) => {
      if (orderBy === 'name') {
        return order === 'asc' 
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      } else if (orderBy === 'course') {
        return order === 'asc'
          ? a.course.localeCompare(b.course)
          : b.course.localeCompare(a.course);
      } else if (orderBy === 'year') {
        const yearOrder = { 'Freshman': 1, 'Sophomore': 2, 'Junior': 3, 'Senior': 4 };
        return order === 'asc'
          ? yearOrder[a.year] - yearOrder[b.year]
          : yearOrder[b.year] - yearOrder[a.year];
      }
      return 0;
    });

    return sorted.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  }, [students, orderBy, order, page, rowsPerPage]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
      <Box sx={{ p: 2, backgroundColor: 'primary.main', color: 'white' }}>
        <Typography variant="h5" component="h2" sx={{ display: 'flex', alignItems: 'center', color: 'white' }}>
          <School sx={{ mr: 1 }} />
          Student Information Table
        </Typography>
        <Typography variant="body2" sx={{ mt: 1, color: 'white' }}>
          Complete student directory with sorting and pagination
        </Typography>
      </Box>

      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'name'}
                  direction={orderBy === 'name' ? order : 'asc'}
                  onClick={() => handleSort('name')}
                >
                  Student
                </TableSortLabel>
              </TableCell>
              <TableCell>Email</TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'course'}
                  direction={orderBy === 'course' ? order : 'asc'}
                  onClick={() => handleSort('course')}
                >
                  Course
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'year'}
                  direction={orderBy === 'year' ? order : 'asc'}
                  onClick={() => handleSort('year')}
                >
                  Year Level
                </TableSortLabel>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedAndPaginatedStudents.map((student) => (
              <TableRow
                key={student.id}
                hover
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar
                      src={student.avatarSrc}
                      sx={{
                        bgcolor: student.avatarSrc ? 'transparent' : '#eceff1',
                        color: '#607d8b',
                        width: 40,
                        height: 40,
                      }}
                    >
                      {!student.avatarSrc && <AccountCircle />}
                    </Avatar>
                    <Typography variant="body2" fontWeight="medium">
                      {student.name}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="text.secondary">
                    {student.email}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Person sx={{ fontSize: 16, color: 'text.secondary' }} />
                    <Typography variant="body2">
                      {student.course}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip
                    label={student.year}
                    color={getYearColor(student.year)}
                    size="small"
                    variant="outlined"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={students.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        labelRowsPerPage="Rows per page:"
        labelDisplayedRows={({ from, to, count }) =>
          `${from}-${to} of ${count !== -1 ? count : `more than ${to}`}`
        }
      />
    </Paper>
  );
};

export default StudentTable;
