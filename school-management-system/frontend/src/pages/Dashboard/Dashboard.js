import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Avatar,
  Chip,
  CircularProgress,
  Alert
} from '@mui/material';
import {
  School,
  People,
  Assignment,
  TrendingUp,
  Person,
  Email,
  Phone,
  CalendarToday
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { studentService } from '../../services/authService';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalStudents: 0,
    studentsByGrade: [],
    recentStudents: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        if (user?.role === 'admin') {
          const response = await studentService.getStudentStats();
          setStats(response.data.data);
        }
        setLoading(false);
      } catch (error) {
        console.error('Error fetching stats:', error);
        toast.error('Failed to load dashboard data');
        setLoading(false);
      }
    };

    fetchStats();
  }, [user]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'error';
      case 'teacher': return 'primary';
      case 'student': return 'success';
      case 'parent': return 'warning';
      default: return 'default';
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return <School />;
      case 'teacher': return <Assignment />;
      case 'student': return <Person />;
      case 'parent': return <People />;
      default: return <Person />;
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Welcome Section */}
      <Box mb={4}>
        <Typography variant="h4" gutterBottom>
          {getGreeting()}, {user?.firstName}! 👋
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Welcome to your School Management Dashboard
        </Typography>
      </Box>

      {/* User Info Card */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <Avatar
                  sx={{
                    bgcolor: 'primary.main',
                    width: 56,
                    height: 56,
                    mr: 2
                  }}
                >
                  {getRoleIcon(user?.role)}
                </Avatar>
                <Box>
                  <Typography variant="h6">
                    {user?.firstName} {user?.lastName}
                  </Typography>
                  <Chip
                    label={user?.role?.toUpperCase()}
                    color={getRoleColor(user?.role)}
                    size="small"
                  />
                </Box>
              </Box>
              
              <Box mt={2}>
                <Box display="flex" alignItems="center" mb={1}>
                  <Email fontSize="small" color="action" sx={{ mr: 1 }} />
                  <Typography variant="body2">{user?.email}</Typography>
                </Box>
                {user?.phone && (
                  <Box display="flex" alignItems="center" mb={1}>
                    <Phone fontSize="small" color="action" sx={{ mr: 1 }} />
                    <Typography variant="body2">{user?.phone}</Typography>
                  </Box>
                )}
                {user?.studentId && (
                  <Box display="flex" alignItems="center" mb={1}>
                    <School fontSize="small" color="action" sx={{ mr: 1 }} />
                    <Typography variant="body2">ID: {user?.studentId}</Typography>
                  </Box>
                )}
                {user?.employeeId && (
                  <Box display="flex" alignItems="center" mb={1}>
                    <School fontSize="small" color="action" sx={{ mr: 1 }} />
                    <Typography variant="body2">ID: {user?.employeeId}</Typography>
                  </Box>
                )}
                {user?.grade && (
                  <Box display="flex" alignItems="center" mb={1}>
                    <CalendarToday fontSize="small" color="action" sx={{ mr: 1 }} />
                    <Typography variant="body2">Grade: {user?.grade}</Typography>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Quick Stats */}
        <Grid item xs={12} md={8}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Paper sx={{ p: 2, textAlign: 'center' }}>
                <People color="primary" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" color="primary">
                  {stats.totalStudents}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Students
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Paper sx={{ p: 2, textAlign: 'center' }}>
                <TrendingUp color="success" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" color="success.main">
                  {stats.studentsByGrade.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Active Grades
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      {/* Role-based Content */}
      {user?.role === 'admin' && (
        <Grid container spacing={3}>
          {/* Students by Grade */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Students by Grade
              </Typography>
              {stats.studentsByGrade.length > 0 ? (
                <Box>
                  {stats.studentsByGrade.map((grade) => (
                    <Box
                      key={grade._id}
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      py={1}
                    >
                      <Typography variant="body1">
                        Grade {grade._id}
                      </Typography>
                      <Chip
                        label={grade.count}
                        color="primary"
                        size="small"
                      />
                    </Box>
                  ))}
                </Box>
              ) : (
                <Alert severity="info">
                  No student data available
                </Alert>
              )}
            </Paper>
          </Grid>

          {/* Recent Students */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Recent Students
              </Typography>
              {stats.recentStudents.length > 0 ? (
                <Box>
                  {stats.recentStudents.map((student) => (
                    <Box
                      key={student._id}
                      display="flex"
                      alignItems="center"
                      py={1}
                    >
                      <Avatar sx={{ width: 32, height: 32, mr: 2 }}>
                        {student.firstName[0]}
                      </Avatar>
                      <Box>
                        <Typography variant="body2">
                          {student.firstName} {student.lastName}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {student.studentId}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              ) : (
                <Alert severity="info">
                  No recent students
                </Alert>
              )}
            </Paper>
          </Grid>
        </Grid>
      )}

      {/* Teacher/Student specific content */}
      {(user?.role === 'teacher' || user?.role === 'student') && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Quick Actions
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {user?.role === 'teacher' 
                  ? 'Manage your classes, view students, and track attendance.'
                  : 'View your grades, assignments, and schedule.'
                }
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      )}
    </Container>
  );
};

export default Dashboard;



