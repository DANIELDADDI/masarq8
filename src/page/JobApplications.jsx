// src/pages/JobApplications.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {Box,Container,Card,CardContent,Typography,Table,TableBody,TableCell,TableContainer,TableHead,TableRow,TablePagination,Button,Stack,CircularProgress,
      Alert, Chip,Dialog,DialogTitle,DialogContent,DialogActions,TextField,Paper,Grid} from '@mui/material';
import {ArrowBack as ArrowBackIcon,Delete as DeleteIcon,
      // Eye as EyeIcon,
      CheckCircle as CheckCircleIcon, HourglassTop as HourglassIcon, Close as CloseIcon, Cancel as CancelIcon} from '@mui/icons-material';
import applicationsApi from '../apiClaude/applicationsApi';
import authApi from '../apiClaude/authApi';
import { useToast } from '../components/Toast';


export default function JobApplications() {
      const navigate = useNavigate();
      const { showSuccess, showError, ToastComponent } = useToast();

      const user = authApi.getStoredUser();
      const [loading, setLoading] = useState(true);
      const [applications, setApplications] = useState([]);
      const [page, setPage] = useState(0);
      const [limit, setLimit] = useState(10);
      const [total, setTotal] = useState(0);

      const [selectedApplication, setSelectedApplication] = useState(null);
      const [detailsOpen, setDetailsOpen] = useState(false);
      const [withdrawOpen, setWithdrawOpen] = useState(false);
      const [withdrawReason, setWithdrawReason] = useState('');
      const [stats, setStats] = useState({
            total: 0,
            pending: 0,
            accepted: 0,
            rejected: 0
      });

      useEffect(() => {
            if (!user || user.user_type !== 'jobseeker') {
                  showError('Only jobseekers can view applications');
                  navigate('/');
                  return;
            }

            fetchApplications();
            fetchStats();
      }, [user, page, limit, navigate]);

      const fetchApplications = async () => {
            try {
                  setLoading(true);
                  const result = await applicationsApi.getMyApplications(page + 1, limit);
                  setApplications(result.data || []);
                  setTotal(result.pagination?.total || 0);
            } catch (error) {
                  showError(error.message || 'Failed to fetch applications');
                  setApplications([]);
            } finally {
                  setLoading(false);
            }
      };

      const fetchStats = async () => {
            try {
                  const result = await applicationsApi.getApplicationStats();
                  setStats(result || {});
            } catch (error) {
                  console.error('Failed to fetch stats');
            }
      };

      const handlePageChange = (event, newPage) => {
            setPage(newPage);
      };

      const handleLimitChange = (event) => {
            setLimit(parseInt(event.target.value, 10));
            setPage(0);
      };

      const handleViewDetails = async (application) => {
            try {
                  const detail = await applicationsApi.getApplicationById(application.id);
                  setSelectedApplication(detail);
                  setDetailsOpen(true);
            } catch (error) {
                  showError('Failed to load application details');
            }
      };

      const handleWithdrawClick = (application) => {
            setSelectedApplication(application);
            setWithdrawOpen(true);
      };

      const handleWithdraw = async () => {
            try {
                  await applicationsApi.withdrawApplication(selectedApplication.id);
                  showSuccess('Application withdrawn successfully');
                  setWithdrawOpen(false);
                  setWithdrawReason('');
                  fetchApplications();
                  fetchStats();
            } catch (error) {
                  showError(error.message || 'Failed to withdraw application');
            }
      };

      const getStatusColor = (status) => {
            switch (status) {
                  case 'pending':
                        return 'warning';
                  case 'shortlisted':
                        return 'info';
                  case 'accepted':
                        return 'success';
                  case 'rejected':
                        return 'error';
                  default:
                        return 'default';
            }
      };

      const getStatusIcon = (status) => {
            switch (status) {
                  case 'accepted':
                        return <CheckCircleIcon />;
                  case 'pending':
                  case 'shortlisted':
                        return <HourglassIcon />;
                  case 'rejected':
                        return <CloseIcon />;
                  default:
                        return null;
            }
      };

      const formatDate = (dateString) => {
            return new Date(dateString).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
            });
      };

      if (loading && applications.length === 0) {
            return (
                  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
                        <CircularProgress />
                  </Box>
            );
      }

      return (
            <Box>
                  <ToastComponent />
                  <Box sx={{ backgroundColor: '#f5f5f5', minHeight: '100vh', py: { xs: 3, sm: 4, md: 6 } }}>
                        <Container maxWidth="lg">
                              {/* Header */}
                              <Box sx={{ mb: { xs: 3, sm: 4, md: 6 } }}>
                                    <Button
                                          startIcon={<ArrowBackIcon />}
                                          onClick={() => navigate('/jobseeker-dashboard')}
                                          sx={{ mb: 2, textTransform: 'none' }}
                                    >
                                          Back to Dashboard
                                    </Button>

                                    <Typography
                                          variant="h4"
                                          sx={{
                                                fontWeight: 700,
                                                fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' },
                                                mb: 1
                                          }}
                                    >
                                          📋 My Applications
                                    </Typography>
                                    <Typography
                                          variant="body1"
                                          sx={{
                                                color: '#666',
                                                fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' }
                                          }}
                                    >
                                          Track and manage all your job applications
                                    </Typography>
                              </Box>

                              {/* Statistics Cards */}
                              <Grid container spacing={{ xs: 2, sm: 3, md: 4 }} sx={{ mb: { xs: 3, sm: 4, md: 6 } }}>
                                    <Grid item xs={12} sm={6} md={3}>
                                          <Card>
                                                <CardContent sx={{ textAlign: 'center' }}>
                                                      <Typography variant="h4" sx={{ fontWeight: 700, color: '#1976d2', mb: 1 }}>
                                                            {stats.total}
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ color: '#666' }}>
                                                            Total Applications
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid item xs={12} sm={6} md={3}>
                                          <Card>
                                                <CardContent sx={{ textAlign: 'center' }}>
                                                      <Typography variant="h4" sx={{ fontWeight: 700, color: '#ff9800', mb: 1 }}>
                                                            {stats.pending}
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ color: '#666' }}>
                                                            Pending
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid item xs={12} sm={6} md={3}>
                                          <Card>
                                                <CardContent sx={{ textAlign: 'center' }}>
                                                      <Typography variant="h4" sx={{ fontWeight: 700, color: '#4caf50', mb: 1 }}>
                                                            {stats.accepted}
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ color: '#666' }}>
                                                            Accepted
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid item xs={12} sm={6} md={3}>
                                          <Card>
                                                <CardContent sx={{ textAlign: 'center' }}>
                                                      <Typography variant="h4" sx={{ fontWeight: 700, color: '#f44336', mb: 1 }}>
                                                            {stats.rejected}
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ color: '#666' }}>
                                                            Rejected
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>
                              </Grid>

                              {/* Applications Table */}
                              {applications.length > 0 ? (
                                    <Card>
                                          <TableContainer>
                                                <Table>
                                                      <TableHead>
                                                            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                                                  <TableCell sx={{ fontWeight: 700 }}>Job Title</TableCell>
                                                                  <TableCell sx={{ fontWeight: 700 }}>Company</TableCell>
                                                                  <TableCell sx={{ fontWeight: 700 }}>Applied Date</TableCell>
                                                                  <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                                                                  <TableCell sx={{ fontWeight: 700, textAlign: 'right' }}>Actions</TableCell>
                                                            </TableRow>
                                                      </TableHead>
                                                      <TableBody>
                                                            {applications.map((app) => (
                                                                  <TableRow key={app.id} hover>
                                                                        <TableCell>
                                                                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                                    {app.job_title || 'Job'}
                                                                              </Typography>
                                                                        </TableCell>
                                                                        <TableCell>
                                                                              <Typography variant="body2" sx={{ color: '#666' }}>
                                                                                    {app.company_name || 'N/A'}
                                                                              </Typography>
                                                                        </TableCell>
                                                                        <TableCell>
                                                                              <Typography variant="body2">
                                                                                    {formatDate(app.created_at)}
                                                                              </Typography>
                                                                        </TableCell>
                                                                        <TableCell>
                                                                              <Chip
                                                                                    icon={getStatusIcon(app.status)}
                                                                                    label={app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                                                                                    color={getStatusColor(app.status)}
                                                                                    size="small"
                                                                                    variant="outlined"
                                                                              />
                                                                        </TableCell>
                                                                        <TableCell sx={{ textAlign: 'right' }}>
                                                                              <Stack direction="row" spacing={1} justifyContent="flex-end">
                                                                                    <Button
                                                                                          size="small"
                                                                                          variant="outlined"
                                                                                          startIcon={<EyeIcon />}
                                                                                          onClick={() => handleViewDetails(app)}
                                                                                    >
                                                                                          View
                                                                                    </Button>
                                                                                    {app.status === 'pending' && (
                                                                                          <Button
                                                                                                size="small"
                                                                                                variant="outlined"
                                                                                                color="error"
                                                                                                startIcon={<CancelIcon />}
                                                                                                onClick={() => handleWithdrawClick(app)}
                                                                                          >
                                                                                                Withdraw
                                                                                          </Button>
                                                                                    )}
                                                                              </Stack>
                                                                        </TableCell>
                                                                  </TableRow>
                                                            ))}
                                                      </TableBody>
                                                </Table>
                                          </TableContainer>
                                          <TablePagination
                                                rowsPerPageOptions={[5, 10, 25]}
                                                component="div"
                                                count={total}
                                                rowsPerPage={limit}
                                                page={page}
                                                onPageChange={handlePageChange}
                                                onRowsPerPageChange={handleLimitChange}
                                          />
                                    </Card>
                              ) : (
                                    <Alert severity="info">
                                          You haven't applied to any jobs yet. Start browsing available jobs!
                                    </Alert>
                              )}
                        </Container>
                  </Box>

                  {/* Details Dialog */}
                  <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} maxWidth="sm" fullWidth>
                        <DialogTitle>Application Details</DialogTitle>
                        <DialogContent sx={{ pt: 2 }}>
                              {selectedApplication && (
                                    <Stack spacing={2}>
                                          <Box>
                                                <Typography variant="caption" sx={{ color: '#666' }}>
                                                      Job Title
                                                </Typography>
                                                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                                      {selectedApplication.job_title || 'N/A'}
                                                </Typography>
                                          </Box>

                                          <Box>
                                                <Typography variant="caption" sx={{ color: '#666' }}>
                                                      Company
                                                </Typography>
                                                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                                      {selectedApplication.company_name || 'N/A'}
                                                </Typography>
                                          </Box>

                                          <Box>
                                                <Typography variant="caption" sx={{ color: '#666' }}>
                                                      Applied Date
                                                </Typography>
                                                <Typography variant="body1">
                                                      {formatDate(selectedApplication.created_at)}
                                                </Typography>
                                          </Box>

                                          <Box>
                                                <Typography variant="caption" sx={{ color: '#666' }}>
                                                      Status
                                                </Typography>
                                                <Chip
                                                      icon={getStatusIcon(selectedApplication.status)}
                                                      label={selectedApplication.status.charAt(0).toUpperCase() + selectedApplication.status.slice(1)}
                                                      color={getStatusColor(selectedApplication.status)}
                                                      size="small"
                                                      variant="outlined"
                                                />
                                          </Box>

                                          {selectedApplication.cover_letter && (
                                                <Box>
                                                      <Typography variant="caption" sx={{ color: '#666' }}>
                                                            Cover Letter
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ mt: 1, p: 1.5, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                                                            {selectedApplication.cover_letter}
                                                      </Typography>
                                                </Box>
                                          )}

                                          {selectedApplication.rejection_reason && (
                                                <Box>
                                                      <Typography variant="caption" sx={{ color: '#f44336' }}>
                                                            Rejection Reason
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ mt: 1, p: 1.5, bgcolor: '#ffebee', borderRadius: 1 }}>
                                                            {selectedApplication.rejection_reason}
                                                      </Typography>
                                                </Box>
                                          )}
                                    </Stack>
                              )}
                        </DialogContent>
                        <DialogActions>
                              <Button onClick={() => setDetailsOpen(false)}>Close</Button>
                        </DialogActions>
                  </Dialog>

                  {/* Withdraw Dialog */}
                  <Dialog open={withdrawOpen} onClose={() => setWithdrawOpen(false)} maxWidth="sm" fullWidth>
                        <DialogTitle>Withdraw Application</DialogTitle>
                        <DialogContent sx={{ pt: 2 }}>
                              <Typography variant="body2" sx={{ mb: 2, color: '#666' }}>
                                    Are you sure you want to withdraw your application? This action cannot be undone.
                              </Typography>
                              <TextField
                                    fullWidth
                                    multiline
                                    rows={3}
                                    label="Reason for withdrawal (optional)"
                                    value={withdrawReason}
                                    onChange={(e) => setWithdrawReason(e.target.value)}
                                    placeholder="Tell us why you're withdrawing..."
                                    size="small"
                              />
                        </DialogContent>
                        <DialogActions>
                              <Button onClick={() => setWithdrawOpen(false)}>Cancel</Button>
                              <Button
                                    onClick={handleWithdraw}
                                    variant="contained"
                                    color="error"
                                    startIcon={<CancelIcon />}
                              >
                                    Withdraw
                              </Button>
                        </DialogActions>
                  </Dialog>
            </Box>
      );
}