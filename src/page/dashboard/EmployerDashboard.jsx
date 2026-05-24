// src/pages/EmployerDashboard.jsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Container, Grid, Card, CardContent, Typography, Button, Tab, Tabs, Stack, Alert, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Avatar, Chip, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { PostAdd as PostAddIcon, Visibility as ViewsIcon, GroupAdd as ApplicationsIcon, TrendingUp as StatsIcon, Star as StarIcon, Edit as EditIcon, Delete as DeleteIcon, Close as CloseIcon } from '@mui/icons-material';
import authApi from '../../apiClaude/authApi';
import jobsApi from '../../apiClaude/jobsApi';
import subscriptionApi from '../../apiClaude/subscriptionApi';
import { useToast } from '../../components/Toast';


function TabPanel(props) {
      const { children, value, index, ...other } = props;
      return (
            <div
                  role="tabpanel"
                  hidden={value !== index}
                  id={`tabpanel-${index}`}
                  aria-labelledby={`tab-${index}`}
                  {...other}
            >
                  {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
            </div>
      );
}

export default function EmployerDashboard() {
      const navigate = useNavigate();
      const { showError, showSuccess, ToastComponent } = useToast();

      const user = authApi.getStoredUser();
      const [tabValue, setTabValue] = useState(0);
      const [loading, setLoading] = useState(true);
      const [subscription, setSubscription] = useState(null);
      const [myJobs, setMyJobs] = useState([]);
      const [stats, setStats] = useState({
            totalJobs: 0,
            totalApplications: 0,
            totalViews: 0,
            featuredJobs: 0
      });
      const [deleteDialog, setDeleteDialog] = useState({ open: false, jobId: null });

      useEffect(() => {
            if (!user || user.user_type !== 'employer') {
                  showError('Access denied. Employer dashboard only.');
                  navigate('/');
                  return;
            }

            fetchDashboardData();
      }, []);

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
                  setStats({
                        totalJobs: jobsArray.length || 0,
                        totalApplications: jobsArray.reduce((sum, job) => sum + (job.applications_count || 0), 0) || 0,
                        totalViews: jobsArray.reduce((sum, job) => sum + (job.views_count || 0), 0) || 0,
                        featuredJobs: jobsArray.filter(job => job.is_featured).length || 0
                  });
            } catch (error) {
                  showError(error.message || 'Failed to load dashboard');
            } finally {
                  setLoading(false);
            }
      };

      const handleTabChange = (event, newValue) => {
            setTabValue(newValue);
      };

      const handleDeleteJob = async () => {
            try {
                  await jobsApi.deleteJob(deleteDialog.jobId);
                  showSuccess('Job deleted successfully');
                  setDeleteDialog({ open: false, jobId: null });
                  fetchDashboardData();
            } catch (error) {
                  showError(error.message || 'Failed to delete job');
            }
      };

      const handleFeatureJob = async (jobId) => {
            try {
                  await jobsApi.featureJob(jobId);
                  showSuccess('Job featured successfully!');
                  fetchDashboardData();
            } catch (error) {
                  showError(error.message || 'Failed to feature job');
            }
      };

      const getStatusColor = (status) => {
            const colors = {
                  published: 'success',
                  draft: 'warning',
                  closed: 'error',
                  archived: 'default'
            };
            return colors[status] || 'default';
      };

      if (loading) {
            return (
                  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
                        <CircularProgress />
                  </Box>
            );
      }

      return (
            <Box>
                  <ToastComponent />
                  <Box sx={{ backgroundColor: '#1d1d1d', minHeight: '100vh', py: 4 }}>
                        <Container maxWidth="lg">


                              {/* Welcome Section */}
                              <Box sx={{ mb: 4 }}>
                                    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
                                          <Avatar
                                                sx={{
                                                      width: 64,
                                                      height: 64,
                                                      bgcolor: '#1976d2',
                                                      fontSize: '1.5rem',
                                                      color: 'white'
                                                }}
                                          >
                                                {user?.first_name?.[0]?.toUpperCase()}
                                          </Avatar>
                                          <Box>
                                                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                                                      Welcome, {user?.first_name}!
                                                </Typography>
                                                <Typography variant="body1" sx={{ color: '#666' }}>
                                                      Manage your job listings and connect with top talent
                                                </Typography>
                                          </Box>
                                    </Stack>



                                    {subscription && (
                                          <Alert severity={subscription.plan_name === 'Basic' ? 'warning' : 'success'} sx={{ mb: 3 }}>
                                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                                      <Box>
                                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                  📅 Current Plan: <strong>{subscription.plan_name}</strong>
                                                            </Typography>
                                                            <Typography variant="body2">
                                                                  📊 Posts Remaining: <strong>{subscription.remaining_posts || subscription.job_posts_limit === -1 ? '∞' : subscription.remaining_posts}</strong> / {subscription.job_posts_limit === -1 ? '∞' : subscription.job_posts_limit}
                                                            </Typography>
                                                      </Box>
                                                      <Button
                                                            variant="contained"
                                                            size="small"
                                                            onClick={() => navigate('/subscriptions')}
                                                      >
                                                            Upgrade Plan
                                                      </Button>
                                                </Stack>
                                          </Alert>
                                    )}
                              </Box>



                              {/* Stats Section */}
                              <Grid container spacing={3} sx={{ mb: 4 }}>
                                    <Grid size={{ xs: 12, sm: 6, md: 3 }} >
                                          <Card sx={{ textAlign: 'center', py: 2 }}>
                                                <CardContent>
                                                      <PostAddIcon sx={{ fontSize: 40, color: '#1976d2', mb: 1 }} />
                                                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                                            {stats.totalJobs}
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ color: '#666' }}>
                                                            Total Jobs Posted
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                          <Card sx={{ textAlign: 'center', py: 2 }}>
                                                <CardContent>
                                                      <ApplicationsIcon sx={{ fontSize: 40, color: '#ff9800', mb: 1 }} />
                                                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                                            {stats.totalApplications}
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ color: '#666' }}>
                                                            Total Applications
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                          <Card sx={{ textAlign: 'center', py: 2 }}>
                                                <CardContent>
                                                      <ViewsIcon sx={{ fontSize: 40, color: '#4caf50', mb: 1 }} />
                                                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                                            {stats.totalViews}
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ color: '#666' }}>
                                                            Profile Views
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                          <Card sx={{ textAlign: 'center', py: 2 }}>
                                                <CardContent>
                                                      <StarIcon sx={{ fontSize: 40, color: '#f44336', mb: 1 }} />
                                                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                                            {stats.featuredJobs}
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ color: '#666' }}>
                                                            Featured Jobs
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>
                              </Grid>

                              {/* Tabs Section */}
                              <Card sx={{ mb: 4 }}>
                                    <Tabs
                                          value={tabValue}
                                          onChange={handleTabChange}
                                          sx={{
                                                borderBottom: '1px solid #e0e0e0',
                                                '& .MuiTab-root': {
                                                      textTransform: 'none',
                                                      fontSize: '1rem',
                                                }
                                          }}
                                    >
                                          <Tab label="📋 My Jobs" id="tab-0" />
                                          <Tab label="📬 Applications" id="tab-1" />
                                          <Tab label="🏢 Company Info" id="tab-2" />
                                          <Tab label="⚙️ Settings" id="tab-3" />
                                    </Tabs>

                                    {/* My Jobs Tab */}
                                    <TabPanel value={tabValue} index={0}>
                                          <Stack spacing={2}>
                                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                                            Your Job Listings
                                                      </Typography>
                                                      <Button
                                                            variant="contained"
                                                            onClick={() => navigate('/post-job')}
                                                            startIcon={<PostAddIcon />}
                                                      >
                                                            Post New Job
                                                      </Button>
                                                </Box>

                                                {myJobs.length === 0 ? (
                                                      <Card variant="outlined" sx={{ p: 3, textAlign: 'center' }}>
                                                            <Typography variant="body1" sx={{ color: '#666', mb: 2 }}>
                                                                  You haven't posted any jobs yet.
                                                            </Typography>
                                                            <Button
                                                                  variant="contained"
                                                                  onClick={() => navigate('/post-job')}
                                                            >
                                                                  Post Your First Job
                                                            </Button>
                                                      </Card>
                                                ) : (
                                                      <TableContainer component={Card}>
                                                            <Table>
                                                                  <TableHead sx={{ backgroundColor: '#292828' }}>
                                                                        <TableRow>
                                                                              <TableCell sx={{ fontWeight: 700 }}>Job Title</TableCell>
                                                                              <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                                                                              <TableCell sx={{ fontWeight: 700 }}>Applications</TableCell>
                                                                              <TableCell sx={{ fontWeight: 700 }}>Views</TableCell>
                                                                              <TableCell sx={{ fontWeight: 700 }}>Featured</TableCell>
                                                                              <TableCell sx={{ fontWeight: 700 }} align="right">Actions</TableCell>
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
                                                                                                label={job.status}
                                                                                                color={getStatusColor(job.status)}
                                                                                                size="small"
                                                                                          />
                                                                                    </TableCell>
                                                                                    <TableCell>
                                                                                          <Typography variant="body2">
                                                                                                {job.applications_count || 0}
                                                                                          </Typography>
                                                                                    </TableCell>
                                                                                    <TableCell>
                                                                                          <Typography variant="body2">
                                                                                                {job.views_count || 0}
                                                                                          </Typography>
                                                                                    </TableCell>
                                                                                    <TableCell>
                                                                                          {job.is_featured ? (
                                                                                                <StarIcon sx={{ color: '#f44336' }} fontSize="small" />
                                                                                          ) : (
                                                                                                '-'
                                                                                          )}
                                                                                    </TableCell>
                                                                                    <TableCell align="right">
                                                                                          <Stack direction="row" spacing={1} justifyContent="flex-end">
                                                                                                {!job.is_featured && (
                                                                                                      <Button
                                                                                                            size="small"
                                                                                                            startIcon={<StarIcon />}
                                                                                                            onClick={() => handleFeatureJob(job.id)}
                                                                                                            sx={{ textTransform: 'none' }}
                                                                                                      >
                                                                                                            Feature
                                                                                                      </Button>
                                                                                                )}
                                                                                                <Button
                                                                                                      size="small"
                                                                                                      startIcon={<EditIcon />}
                                                                                                      onClick={() => navigate(`/edit-job/${job.id}`)}
                                                                                                      sx={{ textTransform: 'none' }}
                                                                                                >
                                                                                                      Edit
                                                                                                </Button>
                                                                                                <Button
                                                                                                      size="small"
                                                                                                      color="error"
                                                                                                      startIcon={<DeleteIcon />}
                                                                                                      onClick={() => setDeleteDialog({ open: true, jobId: job.id })}
                                                                                                      sx={{ textTransform: 'none' }}
                                                                                                >
                                                                                                      Delete
                                                                                                </Button>
                                                                                          </Stack>
                                                                                    </TableCell>
                                                                              </TableRow>
                                                                        ))}
                                                                  </TableBody>
                                                            </Table>
                                                      </TableContainer>
                                                )}
                                          </Stack>
                                    </TabPanel>

                                    {/* Applications Tab */}
                                    <TabPanel value={tabValue} index={1}>
                                          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                                                Recent Applications
                                          </Typography>
                                          <Card variant="outlined" sx={{ p: 3, textAlign: 'center' }}>
                                                <Typography variant="body1" sx={{ color: '#666' }}>
                                                      Total Applications: <strong>{stats.totalApplications}</strong>
                                                </Typography>
                                                <Typography variant="body2" sx={{ color: '#999', mt: 1 }}>
                                                      Application management will be available once integrated with backend.
                                                </Typography>
                                          </Card>
                                    </TabPanel>

                                    {/* Company Info Tab */}
                                    <TabPanel value={tabValue} index={2}>
                                          <Stack spacing={2}>
                                                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                                                      Company Information
                                                </Typography>

                                                <Card variant="outlined">
                                                      <CardContent>
                                                            <Grid container spacing={2}>
                                                                  <Grid size={{ xs: 12, sm: 6 }}>
                                                                        <Typography variant="body2" sx={{ color: '#666' }}>
                                                                              Contact Email
                                                                        </Typography>
                                                                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                                                              {user?.email}
                                                                        </Typography>
                                                                  </Grid>

                                                                  <Grid size={{ xs: 12, sm: 6 }}>
                                                                        <Typography variant="body2" sx={{ color: '#666' }}>
                                                                              Phone
                                                                        </Typography>
                                                                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                                                              {user?.phone || 'Not provided'}
                                                                        </Typography>
                                                                  </Grid>

                                                                  <Grid size={{ xs: 12 }}>
                                                                        <Button variant="contained" onClick={() => navigate('/company-profile')}>
                                                                              Edit Company Profile
                                                                        </Button>
                                                                  </Grid>
                                                            </Grid>
                                                      </CardContent>
                                                </Card>
                                          </Stack>
                                    </TabPanel>

                                    {/* Settings Tab */}
                                    <TabPanel value={tabValue} index={3}>
                                          <Stack spacing={2}>
                                                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                                                      Account Settings
                                                </Typography>

                                                <Card variant="outlined">
                                                      <CardContent>
                                                            <Stack spacing={2}>
                                                                  <Box>
                                                                        <Typography variant="body1" sx={{ fontWeight: 600, mb: 1 }}>
                                                                              🔒 Change Password
                                                                        </Typography>
                                                                        <Button variant="outlined">
                                                                              Change Password
                                                                        </Button>
                                                                  </Box>

                                                                  <Box sx={{ pt: 2, borderTop: '1px solid #e0e0e0' }}>
                                                                        <Typography variant="body1" sx={{ fontWeight: 600, mb: 1 }}>
                                                                              💼 Subscription
                                                                        </Typography>
                                                                        <Typography variant="body2" sx={{ color: '#666', mb: 2 }}>
                                                                              Current Plan: <strong>{subscription?.plan_name}</strong>
                                                                        </Typography>
                                                                        <Button variant="outlined" onClick={() => navigate('/subscriptions')}>
                                                                              Manage Subscription
                                                                        </Button>
                                                                  </Box>
                                                            </Stack>
                                                      </CardContent>
                                                </Card>
                                          </Stack>
                                    </TabPanel>
                              </Card>

                              {/* Quick Actions */}
                              <Card>
                                    <CardContent>
                                          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                                                🚀 Quick Actions
                                          </Typography>

                                          <Grid container spacing={2}>
                                                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                                      <Button
                                                            variant="contained"
                                                            fullWidth
                                                            onClick={() => navigate('/post-job')}
                                                            sx={{ py: 1.5, textTransform: 'none' }}
                                                      >
                                                            Post New Job
                                                      </Button>
                                                </Grid>

                                                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                                      <Button
                                                            variant="outlined"
                                                            fullWidth
                                                            onClick={() => navigate('/employer-jobs')}
                                                            sx={{ py: 1.5, textTransform: 'none' }}
                                                      >
                                                            My Jobs
                                                      </Button>
                                                </Grid>

                                                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                                      <Button
                                                            variant="outlined"
                                                            fullWidth
                                                            onClick={() => navigate('/subscriptions')}
                                                            sx={{ py: 1.5, textTransform: 'none' }}
                                                      >
                                                            Upgrade Plan
                                                      </Button>
                                                </Grid>

                                                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                                      <Button
                                                            variant="outlined"
                                                            fullWidth
                                                            onClick={() => navigate('/featured-jobs')}
                                                            sx={{ py: 1.5, textTransform: 'none' }}
                                                      >
                                                            View Featured
                                                      </Button>
                                                </Grid>
                                          </Grid>
                                    </CardContent>
                              </Card>
                        </Container>
                  </Box>

                  {/* Delete Job Dialog */}
                  <Dialog open={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, jobId: null })}>
                        <DialogTitle>Delete Job?</DialogTitle>
                        <DialogContent>
                              <Typography>
                                    Are you sure you want to delete this job? This action cannot be undone.
                              </Typography>
                        </DialogContent>
                        <DialogActions>
                              <Button onClick={() => setDeleteDialog({ open: false, jobId: null })}>
                                    Cancel
                              </Button>
                              <Button
                                    variant="contained"
                                    color="error"
                                    onClick={handleDeleteJob}
                              >
                                    Delete
                              </Button>
                        </DialogActions>
                  </Dialog>
            </Box>
      );
}