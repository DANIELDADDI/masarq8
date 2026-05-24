// src/pages/EmployerDashboard.jsx - FIXED VERSION
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Container, Card, CardContent, Typography, Button, Grid, Stack, CircularProgress, Alert, Chip, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, } from '@mui/material';
import { Add as AddIcon, ViewList as ViewListIcon, Star as StarIcon, Message as MessageIcon, TrendingUp as TrendingUpIcon, Edit as EditIcon, } from '@mui/icons-material';

import jobsApi from '../../apiClaude/jobsApi';
import authApi from '../../apiClaude/authApi';
import useToast from '../../components/Toast';
import subscriptionApi from '../../apiClaude/subscriptionApi';
export default function EmployerDashboard_FIXED() {
      const navigate = useNavigate();
      const { showSuccess, showError, ToastComponent } = useToast();

      const user = authApi.getStoredUser();
      const [loading, setLoading] = useState(true);
      const [myJobs, setMyJobs] = useState([]);
      const [subscription, setSubscription] = useState(null);
      const [stats, setStats] = useState({
            totalJobs: 0,
            activeJobs: 0,
            featuredJobs: 0,
            totalApplications: 0,
      });

      useEffect(() => {
            if (!user || user.user_type !== 'employer') {
                  showError('Only employers can access this page');
                  navigate('/');
                  return;
            }

            fetchDashboardData();
      }, [user, navigate]);

      const fetchDashboardData = async () => {
            try {
                  setLoading(true);

                  // Fetch my jobs
                  const jobsResponse = await jobsApi.getMyJobs(1, 5);
                  const jobsPayload = jobsResponse?.data || jobsResponse;
                  const jobsArray = Array.isArray(jobsPayload) ? jobsPayload : jobsPayload?.data || [];

                  setMyJobs(jobsArray);

                  // Fetch subscription
                  const sub = await subscriptionApi.getMySubscription();
                  setSubscription(sub);

                  // Calculate stats
                  const totalJobs = jobsArray.length;
                  const activeJobs = jobsArray.filter(j => j.status === 'active' && !j.is_deleted).length;
                  const featuredJobs = jobsArray.filter(j => j.is_featured).length;
                  const totalApplications = jobsArray.reduce((sum, job) => sum + (job.applications_count || 0), 0);

                  setStats({
                        totalJobs,
                        activeJobs,
                        featuredJobs,
                        totalApplications,
                  });
            } catch (error) {
                  console.error('Error fetching dashboard data:', error);
                  showError(error.message || 'Failed to load dashboard');
                  setMyJobs([]);
            } finally {
                  setLoading(false);
            }
      };

      const handleRefresh = () => {
            fetchDashboardData();
      };

      const formatDate = (dateString) => {
            return new Date(dateString).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
            });
      };

      if (loading) {
            return (
                  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
                        <CircularProgress />
                  </Box>
            );
      }

      return (
            <>
                  <ToastComponent />
                  <Box sx={{ backgroundColor: '#f5f5f5', minHeight: '100vh', py: { xs: 3, sm: 4, md: 6 } }}>
                        <Container maxWidth="lg">
                              {/* Header */}
                              <Box sx={{ mb: { xs: 3, sm: 4, md: 6 } }}>
                                    <Typography
                                          variant="h4"
                                          sx={{
                                                fontWeight: 700,
                                                fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' },
                                                mb: 3,
                                          }}
                                    >
                                          👔 Employer Dashboard
                                    </Typography>

                                    {/* Subscription Info */}
                                    {subscription && (
                                          <Alert severity="info" sx={{ mb: 3 }}>
                                                <Box>
                                                      <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                                                            {subscription.plan_name} Plan
                                                      </Typography>
                                                      <Typography variant="caption">
                                                            {subscription.job_posts_limit === -1
                                                                  ? 'Unlimited job posts'
                                                                  : `${subscription.job_posts_limit - (subscription.jobs_posted || 0)} job posts remaining`}
                                                      </Typography>
                                                </Box>
                                          </Alert>
                                    )}
                              </Box>

                              {/* Statistics Cards */}
                              <Grid container spacing={{ xs: 2, sm: 3, md: 4 }} sx={{ mb: { xs: 3, sm: 4, md: 6 } }}>
                                    <Grid item xs={12} sm={6} md={3}>
                                          <Card sx={{
                                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                color: '#fff',
                                          }}>
                                                <CardContent sx={{ textAlign: 'center' }}>
                                                      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                                                            {stats.totalJobs}
                                                      </Typography>
                                                      <Typography variant="body2">
                                                            Total Jobs
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid item xs={12} sm={6} md={3}>
                                          <Card sx={{
                                                background: 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)',
                                                color: '#fff',
                                          }}>
                                                <CardContent sx={{ textAlign: 'center' }}>
                                                      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                                                            {stats.activeJobs}
                                                      </Typography>
                                                      <Typography variant="body2">
                                                            Active Jobs
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid item xs={12} sm={6} md={3}>
                                          <Card sx={{
                                                background: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)',
                                                color: '#fff',
                                          }}>
                                                <CardContent sx={{ textAlign: 'center' }}>
                                                      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                                                            {stats.featuredJobs}
                                                      </Typography>
                                                      <Typography variant="body2">
                                                            Featured Jobs
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid item xs={12} sm={6} md={3}>
                                          <Card sx={{
                                                background: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)',
                                                color: '#fff',
                                          }}>
                                                <CardContent sx={{ textAlign: 'center' }}>
                                                      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                                                            {stats.totalApplications}
                                                      </Typography>
                                                      <Typography variant="body2">
                                                            Applications
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>
                              </Grid>

                              {/* Quick Actions */}
                              <Grid container spacing={{ xs: 2, sm: 3, md: 4 }} sx={{ mb: { xs: 3, sm: 4, md: 6 } }}>
                                    <Grid item xs={12} sm={6} md={3}>
                                          <Button
                                                variant="contained"
                                                fullWidth
                                                startIcon={<AddIcon />}
                                                onClick={() => navigate('/post-job')}
                                                sx={{
                                                      py: 1.5,
                                                      fontSize: { xs: '0.9rem', sm: '1rem' },
                                                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                }}
                                          >
                                                Post New Job
                                          </Button>
                                    </Grid>

                                    <Grid item xs={12} sm={6} md={3}>
                                          <Button
                                                variant="contained"
                                                fullWidth
                                                startIcon={<ViewListIcon />}
                                                onClick={() => navigate('/employer-jobs')}
                                                sx={{
                                                      py: 1.5,
                                                      fontSize: { xs: '0.9rem', sm: '1rem' },
                                                      background: 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)',
                                                }}
                                          >
                                                View My Jobs
                                          </Button>
                                    </Grid>

                                    <Grid item xs={12} sm={6} md={3}>
                                          <Button
                                                variant="contained"
                                                fullWidth
                                                startIcon={<StarIcon />}
                                                onClick={() => navigate('/featured-jobs')}
                                                sx={{
                                                      py: 1.5,
                                                      fontSize: { xs: '0.9rem', sm: '1rem' },
                                                      background: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)',
                                                }}
                                          >
                                                Featured Jobs
                                          </Button>
                                    </Grid>

                                    <Grid item xs={12} sm={6} md={3}>
                                          <Button
                                                variant="contained"
                                                fullWidth
                                                startIcon={<MessageIcon />}
                                                onClick={() => navigate('/employer/applications')}
                                                sx={{
                                                      py: 1.5,
                                                      fontSize: { xs: '0.9rem', sm: '1rem' },
                                                      background: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)',
                                                }}
                                          >
                                                Applications
                                          </Button>
                                    </Grid>
                              </Grid>

                              {/* Recent Jobs */}
                              <Card sx={{ mb: { xs: 3, sm: 4, md: 6 } }}>
                                    <CardContent>
                                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                                <Typography
                                                      variant="h6"
                                                      sx={{
                                                            fontWeight: 700,
                                                            fontSize: { xs: '1.1rem', sm: '1.3rem', md: '1.5rem' },
                                                      }}
                                                >
                                                      📋 Recent Jobs
                                                </Typography>
                                                <Stack direction="row" spacing={1}>
                                                      <Button
                                                            size="small"
                                                            variant="outlined"
                                                            onClick={handleRefresh}
                                                      >
                                                            Refresh
                                                      </Button>
                                                      <Button
                                                            size="small"
                                                            variant="contained"
                                                            onClick={() => navigate('/employer-jobs')}
                                                      >
                                                            View All
                                                      </Button>
                                                </Stack>
                                          </Box>

                                          {myJobs && myJobs.length > 0 ? (
                                                <TableContainer>
                                                      <Table>
                                                            <TableHead>
                                                                  <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                                                        <TableCell sx={{ fontWeight: 700 }}>Job Title</TableCell>
                                                                        <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                                                                        <TableCell sx={{ fontWeight: 700 }}>Posted</TableCell>
                                                                        <TableCell sx={{ fontWeight: 700, textAlign: 'right' }}>Actions</TableCell>
                                                                  </TableRow>
                                                            </TableHead>
                                                            <TableBody>
                                                                  {myJobs.map((job) => (
                                                                        <TableRow key={job.id} hover>
                                                                              <TableCell>
                                                                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                                          {job.title}
                                                                                    </Typography>
                                                                              </TableCell>
                                                                              <TableCell>
                                                                                    <Chip
                                                                                          label={job.status?.charAt(0).toUpperCase() + job.status?.slice(1) || 'Draft'}
                                                                                          color={job.status === 'active' ? 'success' : job.status === 'closed' ? 'error' : 'warning'}
                                                                                          size="small"
                                                                                          variant="outlined"
                                                                                    />
                                                                              </TableCell>
                                                                              <TableCell>
                                                                                    <Typography variant="body2">
                                                                                          {formatDate(job.created_at)}
                                                                                    </Typography>
                                                                              </TableCell>
                                                                              <TableCell sx={{ textAlign: 'right' }}>
                                                                                    <Button
                                                                                          size="small"
                                                                                          variant="outlined"
                                                                                          startIcon={<EditIcon />}
                                                                                          onClick={() => navigate(`/edit-job/${job.id}`)}
                                                                                    >
                                                                                          Edit
                                                                                    </Button>
                                                                              </TableCell>
                                                                        </TableRow>
                                                                  ))}
                                                            </TableBody>
                                                      </Table>
                                                </TableContainer>
                                          ) : (
                                                <Alert severity="info">
                                                      No jobs posted yet. Start by posting a new job!
                                                </Alert>
                                          )}
                                    </CardContent>
                              </Card>

                              {/* Info Cards */}
                              <Grid container spacing={{ xs: 2, sm: 3, md: 4 }}>
                                    <Grid item xs={12} sm={6}>
                                          <Paper sx={{ p: 3 }}>
                                                <Stack direction="row" spacing={2} alignItems="flex-start">
                                                      <TrendingUpIcon sx={{ fontSize: '2rem', color: '#1976d2', mt: 0.5 }} />
                                                      <Box>
                                                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                                                                  Boost Your Jobs
                                                            </Typography>
                                                            <Typography variant="body2" sx={{ color: '#666', mb: 1 }}>
                                                                  Feature your jobs to get more visibility and attract top talent.
                                                            </Typography>
                                                            <Button
                                                                  size="small"
                                                                  variant="outlined"
                                                                  onClick={() => navigate('/featured-jobs')}
                                                            >
                                                                  Learn More
                                                            </Button>
                                                      </Box>
                                                </Stack>
                                          </Paper>
                                    </Grid>

                                    <Grid item xs={12} sm={6}>
                                          <Paper sx={{ p: 3 }}>
                                                <Stack direction="row" spacing={2} alignItems="flex-start">
                                                      <MessageIcon sx={{ fontSize: '2rem', color: '#ff9800', mt: 0.5 }} />
                                                      <Box>
                                                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                                                                  Manage Applications
                                                            </Typography>
                                                            <Typography variant="body2" sx={{ color: '#666', mb: 1 }}>
                                                                  Review, shortlist, and respond to candidate applications.
                                                            </Typography>
                                                            <Button
                                                                  size="small"
                                                                  variant="outlined"
                                                                  onClick={() => navigate('/employer/applications')}
                                                            >
                                                                  View All
                                                            </Button>
                                                      </Box>
                                                </Stack>
                                          </Paper>
                                    </Grid>
                              </Grid>
                        </Container>
                  </Box>
            </>
      );
}
