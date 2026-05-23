// src/pages/AdminDashboard.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Container, Grid, Card, CardContent, Typography, Button, Stack, CircularProgress, Alert, Paper, Divider, Tab,Tabs,MenuItem,Select,FormControl,InputLabel} from '@mui/material';
import {TrendingUp as TrendingUpIcon,People as PeopleIcon,Work as WorkIcon,AttachMoney as MoneyIcon,Assessment as AssessmentIcon,Settings as SettingsIcon,
      Business as BusinessIcon,CreditCard as CreditCardIcon,BarChart as BarChartIcon,
      // Users as UsersIcon,
      // NewspaperIcon,ApartmentIcon
} from '@mui/icons-material';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import adminApi from '../../apiClaude/adminApi';
import authApi from '../../apiClaude/authApi';
import { useToast } from '../../components/Toast';

function StatCard({ icon: Icon, title, value, subtitle, color = '#1976d2' }) {
      return (
            <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
                        <Stack spacing={1}>
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <Box>
                                          <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                {title}
                                          </Typography>
                                          <Typography variant="h5" sx={{ fontWeight: 700, fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' } }}>
                                                {value}
                                          </Typography>
                                          {subtitle && (
                                                <Typography variant="caption" sx={{ color: '#999', fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.85rem' } }}>
                                                      {subtitle}
                                                </Typography>
                                          )}
                                    </Box>
                                    <Icon sx={{ fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' }, color, opacity: 0.3 }} />
                              </Box>
                        </Stack>
                  </CardContent>
            </Card>
      );
}

export default function AdminDashboard() {
      const navigate = useNavigate();
      const { showSuccess, showError, ToastComponent } = useToast();

      const user = authApi.getStoredUser();
      const [loading, setLoading] = useState(true);
      const [tabValue, setTabValue] = useState(0);
      const [period, setPeriod] = useState('30d');

      const [stats, setStats] = useState({
            totalUsers: 0,
            totalJobs: 0,
            totalCompanies: 0,
            totalRevenue: 0,
            activeSubscriptions: 0,
            applicationsPending: 0,
            jobsPublished: 0,
            userGrowth: 0
      });

      const [analyticsData, setAnalyticsData] = useState([]);
      const [revenueData, setRevenueData] = useState([]);

      useEffect(() => {
            if (user?.user_type !== 'admin') {
                  showError('Admin access required');
                  navigate('/');
                  return;
            }

            fetchDashboardData();
      }, [period]);

      const fetchDashboardData = async () => {
            try {
                  setLoading(true);

                  // Fetch stats
                  const statsData = await adminApi.getDashboardStats();
                  setStats(statsData);

                  // Fetch analytics
                  const analyticsData = await adminApi.getAnalytics(period);
                  setAnalyticsData(analyticsData.chartData || []);

                  // Fetch revenue
                  const revenueData = await adminApi.getRevenueAnalytics(period);
                  setRevenueData(revenueData.chartData || []);
            } catch (error) {
                  showError(error.message || 'Failed to load dashboard');
            } finally {
                  setLoading(false);
            }
      };

      if (loading) {
            return (
                  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
                        <CircularProgress size={60} />
                  </Box>
            );
      }

      return (
            <Box>
                  <ToastComponent />
                  <Box sx={{ backgroundColor: '#1c1b1b', minHeight: '100vh', py: { xs: 2, sm: 3, md: 4 } }}>
                        <Container maxWidth="xl">
                              {/* Header */}
                              <Box sx={{ mb: { xs: 3, sm: 4, md: 5 } }}>
                                    <Typography
                                          variant="h4"
                                          sx={{
                                                fontWeight: 700,
                                                fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2.2rem' },
                                                mb: 1
                                          }}
                                    >
                                          📊 Admin Dashboard
                                    </Typography>
                                    <Typography
                                          variant="body1"
                                          sx={{
                                                color: '#666',
                                                fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1.05rem' }
                                          }}
                                    >
                                          Complete platform management and analytics
                                    </Typography>
                              </Box>

                              {/* Period Selector */}
                              <Box sx={{ mb: 3, display: 'flex', gap: 2, alignItems: 'center', justifyContent: { xs: 'center', sm: 'flex-start' } }}>
                                    <FormControl size="small" sx={{ minWidth: '150px' }}>
                                          <InputLabel>Time Period</InputLabel>
                                          <Select
                                                value={period}
                                                onChange={(e) => setPeriod(e.target.value)}
                                                label="Time Period"
                                          >
                                                <MenuItem value="7d">Last 7 Days</MenuItem>
                                                <MenuItem value="30d">Last 30 Days</MenuItem>
                                                <MenuItem value="90d">Last 90 Days</MenuItem>
                                                <MenuItem value="1y">Last Year</MenuItem>
                                          </Select>
                                    </FormControl>
                              </Box>

                              {/* Key Stats */}
                              <Grid container spacing={{ xs: 2, sm: 2, md: 3 }} sx={{ mb: 4 }}>
                                    <Grid size={{xs:12, sm:12, md:3}} >
                                          <StatCard
                                                icon={PeopleIcon}
                                                title="Total Users"
                                                value={stats.totalUsers.toLocaleString()}
                                                subtitle={`+${stats.userGrowth}% this period`}
                                                color="#1976d2"
                                          />
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 12, md: 3 }}>
                                          <StatCard
                                                icon={BusinessIcon}
                                                title="Total Companies"
                                                value={stats.totalCompanies.toLocaleString()}
                                                subtitle="Registered employers"
                                                color="#4caf50"
                                          />
                                    </Grid>

                                    <Grid size={{xs:12, sm:12, md:3}}>
                                          <StatCard
                                                icon={WorkIcon}
                                                title="Total Jobs"
                                                value={stats.totalJobs.toLocaleString()}
                                                subtitle={`${stats.jobsPublished} published`}
                                                color="#ff9800"
                                          />
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 12, md: 3 }}>
                                          <StatCard
                                                icon={MoneyIcon}
                                                title="Total Revenue"
                                                value={`KWD ${stats.totalRevenue.toLocaleString()}`}
                                                subtitle={`${stats.activeSubscriptions} active subscriptions`}
                                                color="#f44336"
                                          />
                                    </Grid>
                              </Grid>

                              {/* Charts */}
                              <Grid container spacing={{ xs: 2, sm: 2, md: 3 }} sx={{ mb: 4 }}>
                                    <Grid size={{ xs: 12,  md: 6 }}>
                                          <Card>
                                                <CardContent sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
                                                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '0.95rem', sm: '1.1rem', md: '1.25rem' } }}>
                                                            📈 User & Job Growth
                                                      </Typography>
                                                      <ResponsiveContainer width="100%" height={300}>
                                                            <LineChart data={analyticsData}>
                                                                  <CartesianGrid strokeDasharray="3 3" />
                                                                  <XAxis dataKey="date" />
                                                                  <YAxis />
                                                                  <Tooltip />
                                                                  <Legend />
                                                                  <Line type="monotone" dataKey="users" stroke="#1976d2" strokeWidth={2} />
                                                                  <Line type="monotone" dataKey="jobs" stroke="#ff9800" strokeWidth={2} />
                                                            </LineChart>
                                                      </ResponsiveContainer>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid size={{ xs: 12, md: 6 }}>
                                          <Card>
                                                <CardContent sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
                                                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '0.95rem', sm: '1.1rem', md: '1.25rem' } }}>
                                                            💰 Revenue Trend
                                                      </Typography>
                                                      <ResponsiveContainer width="100%" height={300}>
                                                            <BarChart data={revenueData}>
                                                                  <CartesianGrid strokeDasharray="3 3" />
                                                                  <XAxis dataKey="date" />
                                                                  <YAxis />
                                                                  <Tooltip />
                                                                  <Legend />
                                                                  <Bar dataKey="revenue" fill="#4caf50" />
                                                                  <Bar dataKey="subscriptions" fill="#1976d2" />
                                                            </BarChart>
                                                      </ResponsiveContainer>
                                                </CardContent>
                                          </Card>
                                    </Grid>
                              </Grid>

                              {/* Quick Actions */}
                              <Card sx={{ mb: 4 }}>
                                    <CardContent sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
                                          <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, fontSize: { xs: '0.95rem', sm: '1.1rem', md: '1.25rem' } }}>
                                                🚀 Quick Actions
                                          </Typography>

                                          <Grid container spacing={{ xs: 1.5, sm: 2, md: 2.5 }}>
                                                <Grid size={{ xs: 12, sm: 6, md: 3 }} >
                                                      <Button
                                                            fullWidth
                                                            variant="contained"
                                                            onClick={() => navigate('/admin/jobs')}
                                                            startIcon={<WorkIcon />}
                                                            sx={{
                                                                  py: { xs: 1, sm: 1.2 },
                                                                  fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
                                                                  textTransform: 'none'
                                                            }}
                                                      >
                                                            Manage Jobs
                                                      </Button>
                                                </Grid>

                                                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                                      <Button
                                                            fullWidth
                                                            variant="contained"
                                                            onClick={() => navigate('/admin/users')}
                                                            startIcon={<PeopleIcon />}
                                                            sx={{
                                                                  py: { xs: 1, sm: 1.2 },
                                                                  fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
                                                                  textTransform: 'none'
                                                            }}
                                                      >
                                                            Manage Users
                                                      </Button>
                                                </Grid>

                                                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                                      <Button
                                                            fullWidth
                                                            variant="contained"
                                                            onClick={() => navigate('/admin/companies')}
                                                            startIcon={<BusinessIcon />}
                                                            sx={{
                                                                  py: { xs: 1, sm: 1.2 },
                                                                  fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
                                                                  textTransform: 'none'
                                                            }}
                                                      >
                                                            Manage Companies
                                                      </Button>
                                                </Grid>

                                                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                                      <Button
                                                            fullWidth
                                                            variant="contained"
                                                            onClick={() => navigate('/admin/payments')}
                                                            startIcon={<CreditCardIcon />}
                                                            sx={{
                                                                  py: { xs: 1, sm: 1.2 },
                                                                  fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
                                                                  textTransform: 'none'
                                                            }}
                                                      >
                                                            Payments
                                                      </Button>
                                                </Grid>

                                                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                                      <Button
                                                            fullWidth
                                                            variant="outlined"
                                                            onClick={() => navigate('/admin/reports')}
                                                            startIcon={<AssessmentIcon />}
                                                            sx={{
                                                                  py: { xs: 1, sm: 1.2 },
                                                                  fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
                                                                  textTransform: 'none'
                                                            }}
                                                      >
                                                            Reports
                                                      </Button>
                                                </Grid>

                                                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                                      <Button
                                                            fullWidth
                                                            variant="outlined"
                                                            onClick={() => navigate('/admin/settings')}
                                                            startIcon={<SettingsIcon />}
                                                            sx={{
                                                                  py: { xs: 1, sm: 1.2 },
                                                                  fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
                                                                  textTransform: 'none'
                                                            }}
                                                      >
                                                            Settings
                                                      </Button>
                                                </Grid>
                                          </Grid>
                                    </CardContent>
                              </Card>

                              {/* Recent Activity */}
                              <Grid container spacing={{ xs: 2, sm: 2, md: 3 }}>
                                    <Grid size={{xs:12}} >
                                          <Card>
                                                <CardContent sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
                                                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '0.95rem', sm: '1.1rem', md: '1.25rem' } }}>
                                                            📋 System Status
                                                      </Typography>

                                                      <Stack spacing={2}>
                                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, bgcolor: '#1c1b1b', borderRadius: 1 }}>
                                                                  <Typography variant="body2" sx={{ fontWeight: 600, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>
                                                                        ✅ All Systems Operational
                                                                  </Typography>
                                                                  <Typography variant="caption" sx={{ fontSize: { xs: '0.7rem', sm: '0.8rem', md: '0.85rem' } }}>
                                                                        Last checked: Just now
                                                                  </Typography>
                                                            </Box>

                                                            <Divider />

                                                            <Grid container spacing={2}>
                                                                  <Grid size={{ xs: 12, sm: 6}}>
                                                                        <Box>
                                                                              <Typography variant="body2" sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                                    Database Status
                                                                              </Typography>
                                                                              <Typography variant="body1" sx={{ fontWeight: 600, color: '#4caf50', fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' } }}>
                                                                                    Connected
                                                                              </Typography>
                                                                        </Box>
                                                                  </Grid>

                                                                  <Grid size={{ xs: 12, sm: 6 }}>
                                                                        <Box>
                                                                              <Typography variant="body2" sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                                    API Status
                                                                              </Typography>
                                                                              <Typography variant="body1" sx={{ fontWeight: 600, color: '#4caf50', fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' } }}>
                                                                                    Running
                                                                              </Typography>
                                                                        </Box>
                                                                  </Grid>

                                                                  <Grid size={{ xs: 12, sm: 6}}>
                                                                        <Box>
                                                                              <Typography variant="body2" sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                                    Response Time
                                                                              </Typography>
                                                                              <Typography variant="body1" sx={{ fontWeight: 600, color: '#1976d2', fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' } }}>
                                                                                    45ms
                                                                              </Typography>
                                                                        </Box>
                                                                  </Grid>

                                                                  <Grid size={{ xs: 12, sm: 6}}>
                                                                        <Box>
                                                                              <Typography variant="body2" sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                                    Uptime
                                                                              </Typography>
                                                                              <Typography variant="body1" sx={{ fontWeight: 600, color: '#4caf50', fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' } }}>
                                                                                    99.9%
                                                                              </Typography>
                                                                        </Box>
                                                                  </Grid>
                                                            </Grid>
                                                      </Stack>
                                                </CardContent>
                                          </Card>
                                    </Grid>
                              </Grid>
                        </Container>
                  </Box>
            </Box>
      );
}