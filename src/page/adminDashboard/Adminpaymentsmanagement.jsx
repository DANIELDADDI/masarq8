// src/pages/AdminPaymentsManagement.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {Box,Container,Card,CardContent,Typography,Button,Grid,Stack,CircularProgress,Table,TableBody,TableCell,TableContainer,TableHead,TableRow,
      Dialog,DialogTitle,DialogContent,DialogActions,TextField,Chip,IconButton,InputAdornment,FormControl,InputLabel,Select,MenuItem,Tab,Tabs
} from '@mui/material';
import { Delete as DeleteIcon, Refresh as RefreshIcon, FileDownload as DownloadIcon, Search as SearchIcon, ArrowBack as ArrowBackIcon, Undo as UndoIcon
} from '@mui/icons-material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import adminApi from '../../apiClaude/adminApi';
import authApi from '../../apiClaude/authApi';
import { useToast } from '../../components/Toast';

function TabPanel(props) {
      const { children, value, index, ...other } = props;
      return (
            <div role="tabpanel" hidden={value !== index} {...other}>
                  {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
            </div>
      );
}

const COLORS = ['#4caf50', '#ff9800', '#f44336', '#1976d2'];

export default function AdminPaymentsManagement() {
      const navigate = useNavigate();
      const { showSuccess, showError, ToastComponent } = useToast();

      const user = authApi.getStoredUser();
      const [tabValue, setTabValue] = useState(0);
      const [loading, setLoading] = useState(true);
      const [transactions, setTransactions] = useState([]);
      const [subscriptionPayments, setSubscriptionPayments] = useState([]);
      const [filteredTransactions, setFilteredTransactions] = useState([]);
      const [searchQuery, setSearchQuery] = useState('');
      const [statusFilter, setStatusFilter] = useState('all');
      const [page, setPage] = useState(1);
      const [limit, setLimit] = useState(10);

      const [refundDialog, setRefundDialog] = useState({ open: false, transactionId: null });
      const [refundReason, setRefundReason] = useState('');
      const [submitting, setSubmitting] = useState(false);

      const [stats, setStats] = useState({
            totalTransactions: 0,
            totalRevenue: 0,
            averageTransaction: 0,
            pendingPayments: 0,
            successfulPayments: 0,
            failedPayments: 0,
            monthlyRevenue: []
      });

      useEffect(() => {
            if (user?.user_type !== 'admin') {
                  showError('Admin access required');
                  navigate('/');
                  return;
            }

            fetchData();
      }, [page, statusFilter, tabValue]);

      const fetchData = async () => {
            try {
                  setLoading(true);
                  const filters = statusFilter !== 'all' ? { payment_status: statusFilter } : {};

                  if (tabValue === 0) {
                        const data = await adminApi.getAllTransactions(page, limit, filters);
                        setTransactions(data.data || []);
                        setFilteredTransactions(data.data || []);
                  } else {
                        const data = await adminApi.getSubscriptionPayments(page, limit);
                        setSubscriptionPayments(data.data || []);
                  }
            } catch (error) {
                  showError(error.message || 'Failed to fetch data');
            } finally {
                  setLoading(false);
            }
      };

      const handleSearch = (query) => {
            setSearchQuery(query);
            const toSearch = tabValue === 0 ? transactions : subscriptionPayments;
            const filtered = toSearch.filter(item =>
                  item.id.toString().includes(query) ||
                  (item.company_name && item.company_name.toLowerCase().includes(query.toLowerCase())) ||
                  (item.employer_name && item.employer_name.toLowerCase().includes(query.toLowerCase()))
            );
            setFilteredTransactions(filtered);
      };

      const handleRefund = async () => {
            if (!refundReason.trim()) {
                  showError('Please provide a refund reason');
                  return;
            }

            try {
                  setSubmitting(true);
                  await adminApi.processRefund(refundDialog.transactionId, refundReason);
                  showSuccess('Refund processed successfully!');
                  setRefundDialog({ open: false, transactionId: null });
                  setRefundReason('');
                  await fetchData();
            } catch (error) {
                  showError(error.message || 'Failed to process refund');
            } finally {
                  setSubmitting(false);
            }
      };

      const handleExport = async (format = 'csv') => {
            try {
                  const blob = await adminApi.exportData('transactions', format);
                  const url = window.URL.createObjectURL(blob);
                  const link = document.createElement('a');
                  link.href = url;
                  link.download = `transactions.${format}`;
                  link.click();
            } catch (error) {
                  showError(error.message || 'Failed to export data');
            }
      };

      const getStatusColor = (status) => {
            switch (status) {
                  case 'completed': return 'success';
                  case 'pending': return 'warning';
                  case 'failed': return 'error';
                  default: return 'default';
            }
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
                  <Box sx={{ backgroundColor: '#f5f5f5', minHeight: '100vh', py: { xs: 2, sm: 3, md: 4 } }}>
                        <Container maxWidth="xl">
                              {/* Header */}
                              <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                                    <Box>
                                          <Typography variant="h4" sx={{ fontWeight: 700, fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' }, mb: 1 }}>
                                                💳 Payments & Revenue
                                          </Typography>
                                          <Typography variant="body1" sx={{ color: '#666', fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1rem' } }}>
                                                Manage transactions, subscriptions, and process refunds
                                          </Typography>
                                    </Box>
                                    <Button
                                          startIcon={<ArrowBackIcon />}
                                          onClick={() => navigate('/admin-dashboard')}
                                          sx={{ textTransform: 'none', fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}
                                    >
                                          Back
                                    </Button>
                              </Box>

                              {/* Stats Cards */}
                              <Grid container spacing={{ xs: 2, sm: 2, md: 3 }} sx={{ mb: 4 }}>
                                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                          <Card>
                                                <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                                                      <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                            Total Transactions
                                                      </Typography>
                                                      <Typography variant="h5" sx={{ fontWeight: 700, fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' } }}>
                                                            {stats.totalTransactions}
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid size={{xs:12, sm:6, md:3}} >
                                          <Card>
                                                <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                                                      <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                            Total Revenue
                                                      </Typography>
                                                      <Typography variant="h5" sx={{ fontWeight: 700, fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' }, color: '#4caf50' }}>
                                                            KWD {stats.totalRevenue.toLocaleString()}
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid size={{xs:12, sm:6, md:3}}>
                                          <Card>
                                                <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                                                      <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                            Successful
                                                      </Typography>
                                                      <Typography variant="h5" sx={{ fontWeight: 700, fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' }, color: '#4caf50' }}>
                                                            {stats.successfulPayments}
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid size={{xs:12, sm:6, md:3}}>
                                          <Card>
                                                <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                                                      <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                            Pending
                                                      </Typography>
                                                      <Typography variant="h5" sx={{ fontWeight: 700, fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' }, color: '#ff9800' }}>
                                                            {stats.pendingPayments}
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>
                              </Grid>

                              {/* Tabs */}
                              <Card>
                                    <Tabs
                                          value={tabValue}
                                          onChange={(e, newValue) => setTabValue(newValue)}
                                          sx={{
                                                borderBottom: '1px solid #e0e0e0',
                                                '& .MuiTab-root': {
                                                      textTransform: 'none',
                                                      fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1rem' }
                                                }
                                          }}
                                    >
                                          <Tab label="📋 All Transactions" id="tab-0" />
                                          <Tab label="💳 Subscriptions" id="tab-1" />
                                    </Tabs>

                                    {/* All Transactions Tab */}
                                    <TabPanel value={tabValue} index={0}>
                                          <Stack spacing={3}>
                                                {/* Filters */}
                                                <Grid container spacing={2}>
                                                      <Grid size={{xs:12, sm:6, md:4}}>
                                                            <TextField
                                                                  fullWidth
                                                                  placeholder="Search transactions..."
                                                                  value={searchQuery}
                                                                  onChange={(e) => handleSearch(e.target.value)}
                                                                  size="small"
                                                                  InputProps={{
                                                                        startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>
                                                                  }}
                                                            />
                                                      </Grid>
                                                      <Grid size={{xs:12, sm:6, md:4}}>
                                                            <FormControl fullWidth size="small">
                                                                  <InputLabel>Status</InputLabel>
                                                                  <Select
                                                                        value={statusFilter}
                                                                        onChange={(e) => setStatusFilter(e.target.value)}
                                                                        label="Status"
                                                                  >
                                                                        <MenuItem value="all">All Status</MenuItem>
                                                                        <MenuItem value="completed">Completed</MenuItem>
                                                                        <MenuItem value="pending">Pending</MenuItem>
                                                                        <MenuItem value="failed">Failed</MenuItem>
                                                                  </Select>
                                                            </FormControl>
                                                      </Grid>
                                                      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                                            <Stack direction="row" spacing={1}>
                                                                  <Button
                                                                        fullWidth
                                                                        variant="outlined"
                                                                        startIcon={<DownloadIcon />}
                                                                        onClick={() => handleExport('csv')}
                                                                        size="small"
                                                                  >
                                                                        Export CSV
                                                                  </Button>
                                                            </Stack>
                                                      </Grid>
                                                </Grid>

                                                {/* Table */}
                                                <TableContainer component={Card}>
                                                      <Table>
                                                            <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                                                                  <TableRow>
                                                                        <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>ID</TableCell>
                                                                        <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>Company</TableCell>
                                                                        <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>Amount</TableCell>
                                                                        <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>Type</TableCell>
                                                                        <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>Status</TableCell>
                                                                        <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }} align="right">Actions</TableCell>
                                                                  </TableRow>
                                                            </TableHead>
                                                            <TableBody>
                                                                  {filteredTransactions.map(transaction => (
                                                                        <TableRow key={transaction.id} hover>
                                                                              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                                    #{transaction.id}
                                                                              </TableCell>
                                                                              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                                    {transaction.company_name}
                                                                              </TableCell>
                                                                              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' }, fontWeight: 700 }}>
                                                                                    KWD {transaction.amount.toLocaleString()}
                                                                              </TableCell>
                                                                              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                                    {transaction.transaction_type}
                                                                              </TableCell>
                                                                              <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                                    <Chip
                                                                                          label={transaction.payment_status}
                                                                                          color={getStatusColor(transaction.payment_status)}
                                                                                          size="small"
                                                                                    />
                                                                              </TableCell>
                                                                              <TableCell align="right">
                                                                                    {transaction.payment_status === 'completed' && (
                                                                                          <IconButton
                                                                                                size="small"
                                                                                                onClick={() => {
                                                                                                      setRefundDialog({ open: true, transactionId: transaction.id });
                                                                                                      setRefundReason('');
                                                                                                }}
                                                                                                title="Process Refund"
                                                                                          >
                                                                                                <UndoIcon fontSize="small" />
                                                                                          </IconButton>
                                                                                    )}
                                                                              </TableCell>
                                                                        </TableRow>
                                                                  ))}
                                                            </TableBody>
                                                      </Table>
                                                </TableContainer>
                                          </Stack>
                                    </TabPanel>

                                    {/* Subscriptions Tab */}
                                    <TabPanel value={tabValue} index={1}>
                                          <TableContainer component={Card}>
                                                <Table>
                                                      <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                                                            <TableRow>
                                                                  <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>Company</TableCell>
                                                                  <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>Plan</TableCell>
                                                                  <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>Amount</TableCell>
                                                                  <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>Billing Cycle</TableCell>
                                                                  <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>Status</TableCell>
                                                            </TableRow>
                                                      </TableHead>
                                                      <TableBody>
                                                            {subscriptionPayments.map(payment => (
                                                                  <TableRow key={payment.id} hover>
                                                                        <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                              {payment.company_name}
                                                                        </TableCell>
                                                                        <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                              {payment.plan_name}
                                                                        </TableCell>
                                                                        <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' }, fontWeight: 700 }}>
                                                                              KWD {payment.amount.toLocaleString()}
                                                                        </TableCell>
                                                                        <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                              {payment.billing_cycle}
                                                                        </TableCell>
                                                                        <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                              <Chip
                                                                                    label={payment.status}
                                                                                    color={getStatusColor(payment.status)}
                                                                                    size="small"
                                                                              />
                                                                        </TableCell>
                                                                  </TableRow>
                                                            ))}
                                                      </TableBody>
                                                </Table>
                                          </TableContainer>
                                    </TabPanel>
                              </Card>
                        </Container>
                  </Box>

                  {/* Refund Dialog */}
                  <Dialog open={refundDialog.open} onClose={() => setRefundDialog({ open: false, transactionId: null })} maxWidth="sm" fullWidth>
                        <DialogTitle>Process Refund</DialogTitle>
                        <DialogContent sx={{ pt: 2 }}>
                              <TextField
                                    fullWidth
                                    label="Refund Reason"
                                    multiline
                                    rows={3}
                                    value={refundReason}
                                    onChange={(e) => setRefundReason(e.target.value)}
                                    placeholder="Explain the reason for this refund..."
                              />
                        </DialogContent>
                        <DialogActions>
                              <Button onClick={() => setRefundDialog({ open: false, transactionId: null })}>Cancel</Button>
                              <Button
                                    variant="contained"
                                    color="error"
                                    onClick={handleRefund}
                                    disabled={submitting}
                              >
                                    {submitting ? 'Processing...' : 'Process Refund'}
                              </Button>
                        </DialogActions>
                  </Dialog>
            </Box>
      );
}