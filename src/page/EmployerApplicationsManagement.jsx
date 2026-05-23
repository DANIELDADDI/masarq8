// src/pages/EmployerApplicationsManagement.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {Box,Container,Card,CardContent,Typography,Table,TableBody,TableCell,TableContainer,TableHead,TableRow,TablePagination,Button,Stack,
      CircularProgress,Alert,Chip,Dialog,DialogTitle,DialogContent,DialogActions,TextField,Paper,Grid,MenuItem,Select,FormControl,InputLabel
} from '@mui/material';
import {ArrowBack as ArrowBackIcon, CheckCircle as CheckCircleIcon, Close as CloseIcon, ThumbUp as ThumbUpIcon, ThumbDown as ThumbDownIcon, 
      // Eye as EyeIcon,
      Download as DownloadIcon
} from '@mui/icons-material';
import applicationsApi from '../apiClaude/applicationsApi';
import authApi from '../apiClaude/authApi';
import { useToast } from '../components/Toast';

export default function EmployerApplicationsManagement() {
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
      const [rejectOpen, setRejectOpen] = useState(false);
      const [rejectionReason, setRejectionReason] = useState('');
      const [statusFilter, setStatusFilter] = useState('all');

      const [stats, setStats] = useState({
            total: 0,
            pending: 0,
            shortlisted: 0,
            accepted: 0,
            rejected: 0
      });

      useEffect(() => {
            if (!user || user.user_type !== 'employer') {
                  showError('Only employers can access this page');
                  navigate('/');
                  return;
            }

            fetchApplications();
            fetchStats();
      }, [user, page, limit, statusFilter, navigate]);

      const fetchApplications = async () => {
            try {
                  setLoading(true);
                  const filters = statusFilter !== 'all' ? { status: statusFilter } : {};
                  const result = await applicationsApi.getEmployerApplications(page + 1, limit);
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

      const handleShortlist = async (applicationId) => {
            try {
                  await applicationsApi.shortlistApplication(applicationId);
                  showSuccess('Application shortlisted');
                  fetchApplications();
                  fetchStats();
            } catch (error) {
                  showError(error.message || 'Failed to shortlist application');
            }
      };

      const handleAccept = async (applicationId) => {
            try {
                  await applicationsApi.updateApplicationStatus(applicationId, 'accepted');
                  showSuccess('Application accepted');
                  fetchApplications();
                  fetchStats();
            } catch (error) {
                  showError(error.message || 'Failed to accept application');
            }
      };

      const handleRejectClick = (application) => {
            setSelectedApplication(application);
            setRejectOpen(true);
      };

      const handleReject = async () => {
            try {
                  await applicationsApi.rejectApplication(selectedApplication.id, rejectionReason);
                  showSuccess('Application rejected');
                  setRejectOpen(false);
                  setRejectionReason('');
                  fetchApplications();
                  fetchStats();
            } catch (error) {
                  showError(error.message || 'Failed to reject application');
            }
      };

      const handleExport = async () => {
            try {
                  const data = await applicationsApi.exportApplications('csv');
                  // Create download link
                  const url = window.URL.createObjectURL(new Blob([data]));
                  const link = document.createElement('a');
                  link.href = url;
                  link.setAttribute('download', 'applications.csv');
                  document.body.appendChild(link);
                  link.click();
                  link.parentNode.removeChild(link);
                  showSuccess('Applications exported successfully');
            } catch (error) {
                  showError(error.message || 'Failed to export applications');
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
                                          onClick={() => navigate('/employer-dashboard')}
                                          sx={{ mb: 2, textTransform: 'none' }}
                                    >
                                          Back to Dashboard
                                    </Button>

                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                                          <Box>
                                                <Typography
                                                      variant="h4"
                                                      sx={{
                                                            fontWeight: 700,
                                                            fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' },
                                                            mb: 1
                                                      }}
                                                >
                                                      📋 Job Applications
                                                </Typography>
                                                <Typography
                                                      variant="body1"
                                                      sx={{
                                                            color: '#666',
                                                            fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' }
                                                      }}
                                                >
                                                      Manage applications from candidates
                                                </Typography>
                                          </Box>
                                          <Button
                                                variant="outlined"
                                                startIcon={<DownloadIcon />}
                                                onClick={handleExport}
                                          >
                                                Export
                                          </Button>
                                    </Box>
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
                                                      <Typography variant="h4" sx={{ fontWeight: 700, color: '#2196f3', mb: 1 }}>
                                                            {stats.shortlisted}
                                                      </Typography>
                                                      <Typography variant="body2" sx={{ color: '#666' }}>
                                                            Shortlisted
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
                              </Grid>

                              {/* Filter */}
                              <Box sx={{ mb: 3 }}>
                                    <FormControl sx={{ minWidth: 200 }}>
                                          <InputLabel>Filter by Status</InputLabel>
                                          <Select
                                                value={statusFilter}
                                                label="Filter by Status"
                                                onChange={(e) => {
                                                      setStatusFilter(e.target.value);
                                                      setPage(0);
                                                }}
                                          >
                                                <MenuItem value="all">All Applications</MenuItem>
                                                <MenuItem value="pending">Pending</MenuItem>
                                                <MenuItem value="shortlisted">Shortlisted</MenuItem>
                                                <MenuItem value="accepted">Accepted</MenuItem>
                                                <MenuItem value="rejected">Rejected</MenuItem>
                                          </Select>
                                    </FormControl>
                              </Box>

                              {/* Applications Table */}
                              {applications.length > 0 ? (
                                    <Card>
                                          <TableContainer>
                                                <Table>
                                                      <TableHead>
                                                            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                                                  <TableCell sx={{ fontWeight: 700 }}>Candidate</TableCell>
                                                                  <TableCell sx={{ fontWeight: 700 }}>Job</TableCell>
                                                                  <TableCell sx={{ fontWeight: 700 }}>Applied</TableCell>
                                                                  <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                                                                  <TableCell sx={{ fontWeight: 700, textAlign: 'right' }}>Actions</TableCell>
                                                            </TableRow>
                                                      </TableHead>
                                                      <TableBody>
                                                            {applications.map((app) => (
                                                                  <TableRow key={app.id} hover>
                                                                        <TableCell>
                                                                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                                    {app.applicant_name || 'N/A'}
                                                                              </Typography>
                                                                              <Typography variant="caption" sx={{ color: '#666' }}>
                                                                                    {app.applicant_email}
                                                                              </Typography>
                                                                        </TableCell>
                                                                        <TableCell>
                                                                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                                    {app.job_title || 'Job'}
                                                                              </Typography>
                                                                        </TableCell>
                                                                        <TableCell>
                                                                              <Typography variant="body2">
                                                                                    {formatDate(app.created_at)}
                                                                              </Typography>
                                                                        </TableCell>
                                                                        <TableCell>
                                                                              <Chip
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
                                                                                          <>
                                                                                                <Button
                                                                                                      size="small"
                                                                                                      variant="contained"
                                                                                                      color="info"
                                                                                                      startIcon={<CheckCircleIcon />}
                                                                                                      onClick={() => handleShortlist(app.id)}
                                                                                                >
                                                                                                      Shortlist
                                                                                                </Button>
                                                                                                <Button
                                                                                                      size="small"
                                                                                                      variant="outlined"
                                                                                                      color="error"
                                                                                                      startIcon={<CloseIcon />}
                                                                                                      onClick={() => handleRejectClick(app)}
                                                                                                >
                                                                                                      Reject
                                                                                                </Button>
                                                                                          </>
                                                                                    )}
                                                                                    {app.status === 'shortlisted' && (
                                                                                          <>
                                                                                                <Button
                                                                                                      size="small"
                                                                                                      variant="contained"
                                                                                                      color="success"
                                                                                                      startIcon={<ThumbUpIcon />}
                                                                                                      onClick={() => handleAccept(app.id)}
                                                                                                >
                                                                                                      Accept
                                                                                                </Button>
                                                                                                <Button
                                                                                                      size="small"
                                                                                                      variant="outlined"
                                                                                                      color="error"
                                                                                                      startIcon={<ThumbDownIcon />}
                                                                                                      onClick={() => handleRejectClick(app)}
                                                                                                >
                                                                                                      Reject
                                                                                                </Button>
                                                                                          </>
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
                                          No applications yet. Once candidates apply for your jobs, they will appear here.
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
                                                      Candidate Name
                                                </Typography>
                                                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                                      {selectedApplication.applicant_name || 'N/A'}
                                                </Typography>
                                          </Box>

                                          <Box>
                                                <Typography variant="caption" sx={{ color: '#666' }}>
                                                      Email
                                                </Typography>
                                                <Typography variant="body1">
                                                      {selectedApplication.applicant_email}
                                                </Typography>
                                          </Box>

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
                                                      Applied Date
                                                </Typography>
                                                <Typography variant="body1">
                                                      {formatDate(selectedApplication.created_at)}
                                                </Typography>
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
                                    </Stack>
                              )}
                        </DialogContent>
                        <DialogActions>
                              <Button onClick={() => setDetailsOpen(false)}>Close</Button>
                        </DialogActions>
                  </Dialog>

                  {/* Reject Dialog */}
                  <Dialog open={rejectOpen} onClose={() => setRejectOpen(false)} maxWidth="sm" fullWidth>
                        <DialogTitle>Reject Application</DialogTitle>
                        <DialogContent sx={{ pt: 2 }}>
                              <Typography variant="body2" sx={{ mb: 2, color: '#666' }}>
                                    Provide a reason for rejection (optional):
                              </Typography>
                              <TextField
                                    fullWidth
                                    multiline
                                    rows={3}
                                    label="Rejection Reason"
                                    value={rejectionReason}
                                    onChange={(e) => setRejectionReason(e.target.value)}
                                    placeholder="Provide constructive feedback..."
                                    size="small"
                              />
                        </DialogContent>
                        <DialogActions>
                              <Button onClick={() => setRejectOpen(false)}>Cancel</Button>
                              <Button
                                    onClick={handleReject}
                                    variant="contained"
                                    color="error"
                                    startIcon={<CloseIcon />}
                              >
                                    Reject
                              </Button>
                        </DialogActions>
                  </Dialog>
            </Box>
      );
}