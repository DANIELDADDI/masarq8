// src/pages/JobseekerDashboard.jsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {Box,Container,Grid,Card,CardContent,Typography,Button,Tab,Tabs,Stack,Alert,CircularProgress,Chip,Avatar} from '@mui/material';
import {Work as WorkIcon,FavoriteBorder as SavedIcon,CheckCircle as AppliedIcon,TrendingUp as StatsIcon} from '@mui/icons-material';
import authApi from '../../apiClaude/authApi';
import jobsApi from '../../apiClaude/jobsApi';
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

export default function JobseekerDashboard() {
      const navigate = useNavigate();
      const { showError, ToastComponent } = useToast();

      const user = authApi.getStoredUser();
      const [tabValue, setTabValue] = useState(0);
      const [loading, setLoading] = useState(true);
      const [stats, setStats] = useState({
            totalApplications: 0,
            savedJobs: 0,
            appliedJobs: 0
      });

      useEffect(() => {
            if (!user || user.user_type !== 'jobseeker') {
                  showError('Access denied. Jobseeker dashboard only.');
                  navigate('/');
                  return;
            }

            fetchDashboardData();
      }, []);

      const fetchDashboardData = async () => {
            try {
                  setLoading(true);
                  // TODO: Fetch user's applied jobs, saved jobs, and stats
                  // For now, using placeholder data
                  setStats({
                        totalApplications: 5,
                        savedJobs: 12,
                        appliedJobs: 5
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
                  <Box sx={{ backgroundColor: '#181717', minHeight: '100vh', py: 4 }}>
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
                                                }}
                                          >
                                                {user?.first_name?.[0]?.toUpperCase()}
                                          </Avatar>
                                          <Box>
                                                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                                                      Welcome, {user?.first_name}!
                                                </Typography>
                                                <Typography variant="body1" sx={{ color: '#666' }}>
                                                      Ready to find your next opportunity?
                                                </Typography>
                                          </Box>
                                    </Stack>

                                    <Alert severity="info" sx={{ mb: 3 }}>
                                          Tip: Browse our <strong>Featured Jobs</strong> section to see premium job listings from top employers.
                                    </Alert>
                              </Box>

                              {/* Stats Section */}
                              <Grid container spacing={3} sx={{ mb: 4 }}>
                                    <Grid size={{xs:12, sm:6, md:3}} >
                                          <Card sx={{ textAlign: 'center', py: 2 }}>
                                                <CardContent>
                                                      <AppliedIcon sx={{ fontSize: 40, color: '#1976d2', mb: 1 }} />
                                                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                                            {stats.appliedJobs}
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ color: '#666' }}>
                                                            Applications
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                          <Card sx={{ textAlign: 'center', py: 2 }}>
                                                <CardContent>
                                                      <SavedIcon sx={{ fontSize: 40, color: '#ff9800', mb: 1 }} />
                                                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                                            {stats.savedJobs}
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ color: '#666' }}>
                                                            Saved Jobs
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                          <Card sx={{ textAlign: 'center', py: 2 }}>
                                                <CardContent>
                                                      <WorkIcon sx={{ fontSize: 40, color: '#4caf50', mb: 1 }} />
                                                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                                            0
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
                                                      <StatsIcon sx={{ fontSize: 40, color: '#f44336', mb: 1 }} />
                                                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                                            4.5/5
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ color: '#666' }}>
                                                            Profile Score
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
                                          <Tab label="👨‍💼 My Profile" id="tab-0" />
                                          <Tab label="📋 My Applications" id="tab-1" />
                                          <Tab label="❤️ Saved Jobs" id="tab-2" />
                                          <Tab label="⚙️ Settings" id="tab-3" />
                                    </Tabs>

                                    {/* Profile Tab */}
                                    <TabPanel value={tabValue} index={0}>
                                          <Stack spacing={2}>
                                                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                                                      Your Profile Information
                                                </Typography>

                                                <Card variant="outlined">
                                                      <CardContent>
                                                            <Grid container spacing={2}>
                                                                  <Grid item xs={12} sm={6}>
                                                                        <Typography variant="body2" sx={{ color: '#666' }}>
                                                                              First Name
                                                                        </Typography>
                                                                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                                                              {user?.first_name}
                                                                        </Typography>
                                                                  </Grid>

                                                                  <Grid item xs={12} sm={6}>
                                                                        <Typography variant="body2" sx={{ color: '#666' }}>
                                                                              Last Name
                                                                        </Typography>
                                                                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                                                              {user?.last_name}
                                                                        </Typography>
                                                                  </Grid>

                                                                  <Grid item xs={12} sm={6}>
                                                                        <Typography variant="body2" sx={{ color: '#666' }}>
                                                                              Email
                                                                        </Typography>
                                                                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                                                              {user?.email}
                                                                        </Typography>
                                                                  </Grid>

                                                                  <Grid item xs={12} sm={6}>
                                                                        <Typography variant="body2" sx={{ color: '#666' }}>
                                                                              Phone
                                                                        </Typography>
                                                                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                                                              {user?.phone || 'Not provided'}
                                                                        </Typography>
                                                                  </Grid>

                                                                  <Grid item xs={12}>
                                                                        <Button
                                                                              variant="contained"
                                                                              onClick={() => navigate('/profile')}
                                                                        >
                                                                              Edit Profile
                                                                        </Button>
                                                                  </Grid>
                                                            </Grid>
                                                      </CardContent>
                                                </Card>
                                          </Stack>
                                    </TabPanel>

                                    {/* Applications Tab */}
                                    <TabPanel value={tabValue} index={1}>
                                          <Stack spacing={2}>
                                                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                                                      Your Job Applications
                                                </Typography>

                                                <Alert severity="info">
                                                      You have applied to <strong>{stats.appliedJobs} jobs</strong>. Check your email for updates!
                                                </Alert>

                                                {stats.appliedJobs === 0 ? (
                                                      <Card variant="outlined" sx={{ p: 3, textAlign: 'center' }}>
                                                            <Typography variant="body1" sx={{ color: '#666', mb: 2 }}>
                                                                  You haven't applied to any jobs yet.
                                                            </Typography>
                                                            <Button
                                                                  variant="contained"
                                                                  onClick={() => navigate('/jobs')}
                                                            >
                                                                  Browse Jobs
                                                            </Button>
                                                      </Card>
                                                ) : (
                                                      <Card variant="outlined">
                                                            <CardContent>
                                                                  <Typography variant="body2" sx={{ color: '#666' }}>
                                                                        Application list will be displayed here once integrated with backend.
                                                                  </Typography>
                                                            </CardContent>
                                                      </Card>
                                                )}
                                          </Stack>
                                    </TabPanel>

                                    {/* Saved Jobs Tab */}
                                    <TabPanel value={tabValue} index={2}>
                                          <Stack spacing={2}>
                                                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                                                      Saved Jobs
                                                </Typography>

                                                <Alert severity="info">
                                                      You have saved <strong>{stats.savedJobs} jobs</strong>.
                                                </Alert>

                                                {stats.savedJobs === 0 ? (
                                                      <Card variant="outlined" sx={{ p: 3, textAlign: 'center' }}>
                                                            <Typography variant="body1" sx={{ color: '#666', mb: 2 }}>
                                                                  You haven't saved any jobs yet.
                                                            </Typography>
                                                            <Button
                                                                  variant="contained"
                                                                  onClick={() => navigate('/jobs')}
                                                            >
                                                                  Browse Jobs
                                                            </Button>
                                                      </Card>
                                                ) : (
                                                      <Card variant="outlined">
                                                            <CardContent>
                                                                  <Typography variant="body2" sx={{ color: '#666' }}>
                                                                        Saved jobs list will be displayed here once integrated with backend.
                                                                  </Typography>
                                                            </CardContent>
                                                      </Card>
                                                )}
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
                                                                        <Typography variant="body2" sx={{ color: '#666', mb: 2 }}>
                                                                              Keep your account secure by updating your password regularly.
                                                                        </Typography>
                                                                        <Button variant="outlined">
                                                                              Change Password
                                                                        </Button>
                                                                  </Box>

                                                                  <Box sx={{ pt: 2, borderTop: '1px solid #e0e0e0' }}>
                                                                        <Typography variant="body1" sx={{ fontWeight: 600, mb: 1 }}>
                                                                              🔔 Notifications
                                                                        </Typography>
                                                                        <Typography variant="body2" sx={{ color: '#666', mb: 2 }}>
                                                                              Manage your notification preferences.
                                                                        </Typography>
                                                                        <Button variant="outlined">
                                                                              Notification Settings
                                                                        </Button>
                                                                  </Box>

                                                                  <Box sx={{ pt: 2, borderTop: '1px solid #e0e0e0' }}>
                                                                        <Typography variant="body1" sx={{ fontWeight: 600, mb: 1, color: '#d32f2f' }}>
                                                                              🗑️ Delete Account
                                                                        </Typography>
                                                                        <Typography variant="body2" sx={{ color: '#666', mb: 2 }}>
                                                                              Permanently delete your account and all associated data.
                                                                        </Typography>
                                                                        <Button variant="outlined" color="error">
                                                                              Delete Account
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
                                                <Grid item xs={12} sm={6} md={3}>
                                                      <Button
                                                            variant="contained"
                                                            fullWidth
                                                            onClick={() => navigate('/jobs')}
                                                            sx={{ py: 1.5, textTransform: 'none' }}
                                                      >
                                                            Browse All Jobs
                                                      </Button>
                                                </Grid>

                                                <Grid item xs={12} sm={6} md={3}>
                                                      <Button
                                                            variant="outlined"
                                                            fullWidth
                                                            onClick={() => navigate('/featured-jobs')}
                                                            sx={{ py: 1.5, textTransform: 'none' }}
                                                      >
                                                            View Featured Jobs
                                                      </Button>
                                                </Grid>

                                                <Grid item xs={12} sm={6} md={3}>
                                                      <Button
                                                            variant="outlined"
                                                            fullWidth
                                                            onClick={() => navigate('/profile')}
                                                            sx={{ py: 1.5, textTransform: 'none' }}
                                                      >
                                                            Update Profile
                                                      </Button>
                                                </Grid>

                                                <Grid item xs={12} sm={6} md={3}>
                                                      <Button
                                                            variant="outlined"
                                                            fullWidth
                                                            onClick={() => navigate('/subscriptions')}
                                                            sx={{ py: 1.5, textTransform: 'none' }}
                                                      >
                                                            View Premium Plans
                                                      </Button>
                                                </Grid>
                                          </Grid>
                                    </CardContent>
                              </Card>
                        </Container>
                  </Box>
            </Box>
      );
}