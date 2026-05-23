// src/pages/PaymentHistory.jsx
import { useState, useEffect } from 'react';
import {Box,Container,Card,CardContent,Typography,Button,Table,TableBody,TableCell,TableContainer,TableHead,TableRow,Chip,
      CircularProgress,Stack,TextField,InputAdornment,Grid,Dialog,DialogTitle,DialogContent,DialogActions
} from '@mui/material';
import {Download as DownloadIcon,Search as SearchIcon,ArrowBack as ArrowBackIcon,
      // Refund as RefundIcon,
      Info as InfoIcon
} from '@mui/icons-material';

import paymentApi from '../../apiClaude/paymentApi';
import authApi from '../../apiClaude/authApi';
import { useToast } from '../../components/Toast';
import { useNavigate } from 'react-router-dom';

export default function PaymentHistory() {
      const navigate = useNavigate();
      const { showSuccess, showError, ToastComponent } = useToast();

      const user = authApi.getStoredUser();
      const [loading, setLoading] = useState(true);
      const [payments, setPayments] = useState([]);
      const [searchQuery, setSearchQuery] = useState('');
      const [page, setPage] = useState(1);
      const [limit, setLimit] = useState(10);
      const [totalPayments, setTotalPayments] = useState(0);

      const [selectedPayment, setSelectedPayment] = useState(null);
      const [detailsOpen, setDetailsOpen] = useState(false);
      const [refundDialog, setRefundDialog] = useState({ open: false, paymentId: null });
      const [refundReason, setRefundReason] = useState('');
      const [refunding, setRefunding] = useState(false);

      useEffect(() => {
            if (!user) {
                  showError('Please login first');
                  navigate('/login');
                  return;
            }

            fetchPayments();
      }, [page]);

      const fetchPayments = async () => {
            try {
                  setLoading(true);
                  const data = await paymentApi.getPaymentHistory(page, limit);
                  setPayments(data.data || []);
                  setTotalPayments(data.pagination.total || 0);
            } catch (error) {
                  showError(error.message || 'Failed to fetch payment history');
            } finally {
                  setLoading(false);
            }
      };

      const handleSearch = (query) => {
            setSearchQuery(query);
            // Filter payments locally
            if (!query) {
                  fetchPayments();
            }
      };

      const handleRefund = async () => {
            if (!refundReason.trim()) {
                  showError('Please provide a reason for refund');
                  return;
            }

            try {
                  setRefunding(true);
                  await paymentApi.refundPayment(refundDialog.paymentId, {
                        amount: selectedPayment?.amount,
                        reason: refundReason
                  });

                  showSuccess('Refund request submitted successfully!');
                  setRefundDialog({ open: false, paymentId: null });
                  setRefundReason('');
                  await fetchPayments();
            } catch (error) {
                  showError(error.message || 'Failed to process refund');
            } finally {
                  setRefunding(false);
            }
      };

      const openPaymentDetails = (payment) => {
            setSelectedPayment(payment);
            setDetailsOpen(true);
      };

      const openRefundDialog = (payment) => {
            setSelectedPayment(payment);
            setRefundDialog({ open: true, paymentId: payment.invoice_id });
      };

      const getStatusColor = (status) => {
            switch (status) {
                  case 'completed':
                        return 'success';
                  case 'pending':
                        return 'warning';
                  case 'failed':
                        return 'error';
                  case 'refunded':
                        return 'info';
                  default:
                        return 'default';
            }
      };

      const formatDate = (dateString) => {
            return new Date(dateString).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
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
            <Box>
                  <ToastComponent />
                  <Box sx={{ backgroundColor: '#f5f5f5', minHeight: '100vh', py: { xs: 2, sm: 4, md: 6 } }}>
                        <Container maxWidth="xl">
                              {/* Header */}
                              <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Box>
                                          <Typography
                                                variant="h4"
                                                sx={{
                                                      fontWeight: 700,
                                                      fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2.2rem' },
                                                      mb: 1
                                                }}
                                          >
                                                💳 Payment History
                                          </Typography>
                                          <Typography variant="body1" sx={{ color: '#666' }}>
                                                View and manage your transactions
                                          </Typography>
                                    </Box>
                                    <Button
                                          startIcon={<ArrowBackIcon />}
                                          onClick={() => navigate('/employer-dashboard')}
                                          sx={{ textTransform: 'none' }}
                                    >
                                          Back to Dashboard
                                    </Button>
                              </Box>

                              {/* Statistics Cards */}
                              <Grid container spacing={3} sx={{ mb: 4 }}>
                                    <Grid size={{ xs: 12,sm:6, md: 3 }} >
                                          <Card>
                                                <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                                                      <Typography variant="body2" sx={{ color: '#666', mb: 1 }}>
                                                            Total Transactions
                                                      </Typography>
                                                      <Typography variant="h5" sx={{ fontWeight: 700 }}>
                                                            {totalPayments}
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                          <Card>
                                                <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                                                      <Typography variant="body2" sx={{ color: '#666', mb: 1 }}>
                                                            Completed Payments
                                                      </Typography>
                                                      <Typography variant="h5" sx={{ fontWeight: 700, color: '#4caf50' }}>
                                                            {payments.filter(p => p.status === 'completed').length}
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                          <Card>
                                                <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                                                      <Typography variant="body2" sx={{ color: '#666', mb: 1 }}>
                                                            Pending Payments
                                                      </Typography>
                                                      <Typography variant="h5" sx={{ fontWeight: 700, color: '#ff9800' }}>
                                                            {payments.filter(p => p.status === 'pending').length}
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                          <Card>
                                                <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                                                      <Typography variant="body2" sx={{ color: '#666', mb: 1 }}>
                                                            Total Spent
                                                      </Typography>
                                                      <Typography variant="h5" sx={{ fontWeight: 700, color: '#1976d2' }}>
                                                            KWD {payments
                                                                  .filter(p => p.status === 'completed')
                                                                  .reduce((sum, p) => sum + (p.amount || 0), 0)
                                                                  .toFixed(3)}
                                                      </Typography>
                                                </CardContent>
                                          </Card>
                                    </Grid>
                              </Grid>

                              {/* Search */}
                              <Card sx={{ mb: 3 }}>
                                    <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                                          <TextField
                                                fullWidth
                                                placeholder="Search by invoice number or amount..."
                                                value={searchQuery}
                                                onChange={(e) => handleSearch(e.target.value)}
                                                size="small"
                                                InputProps={{
                                                      startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment>
                                                }}
                                          />
                                    </CardContent>
                              </Card>

                              {/* Payments Table */}
                              <Card>
                                    <TableContainer>
                                          <Table>
                                                <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                                                      <TableRow>
                                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>
                                                                  Invoice
                                                            </TableCell>
                                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>
                                                                  Date
                                                            </TableCell>
                                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>
                                                                  Amount
                                                            </TableCell>
                                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }}>
                                                                  Status
                                                            </TableCell>
                                                            <TableCell sx={{ fontWeight: 700, fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' } }} align="right">
                                                                  Actions
                                                            </TableCell>
                                                      </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                      {payments.length > 0 ? (
                                                            payments.map(payment => (
                                                                  <TableRow key={payment.id} hover>
                                                                        <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                                    {payment.invoice_number}
                                                                              </Typography>
                                                                        </TableCell>
                                                                        <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                              {formatDate(payment.created_at)}
                                                                        </TableCell>
                                                                        <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' }, fontWeight: 700 }}>
                                                                              KWD {payment.amount.toFixed(3)}
                                                                        </TableCell>
                                                                        <TableCell sx={{ fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.95rem' } }}>
                                                                              <Chip
                                                                                    label={payment.status}
                                                                                    color={getStatusColor(payment.status)}
                                                                                    size="small"
                                                                              />
                                                                        </TableCell>
                                                                        <TableCell align="right">
                                                                              <Stack direction="row" spacing={1} justifyContent="flex-end">
                                                                                    <Button
                                                                                          size="small"
                                                                                          startIcon={<InfoIcon />}
                                                                                          onClick={() => openPaymentDetails(payment)}
                                                                                          sx={{ fontSize: '0.75rem' }}
                                                                                    >
                                                                                          Details
                                                                                    </Button>
                                                                                    {payment.status === 'completed' && (
                                                                                          <Button
                                                                                                size="small"
                                                                                                startIcon={<RefundIcon />}
                                                                                                color="warning"
                                                                                                onClick={() => openRefundDialog(payment)}
                                                                                                sx={{ fontSize: '0.75rem' }}
                                                                                          >
                                                                                                Refund
                                                                                          </Button>
                                                                                    )}
                                                                              </Stack>
                                                                        </TableCell>
                                                                  </TableRow>
                                                            ))
                                                      ) : (
                                                            <TableRow>
                                                                  <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                                                                        <Typography variant="body2" sx={{ color: '#999' }}>
                                                                              No payments found
                                                                        </Typography>
                                                                  </TableCell>
                                                            </TableRow>
                                                      )}
                                                </TableBody>
                                          </Table>
                                    </TableContainer>
                              </Card>

                              {/* Pagination */}
                              <Box sx={{ mt: 3, textAlign: 'center' }}>
                                    <Typography variant="body2" sx={{ color: '#666' }}>
                                          Page {page} of {Math.ceil(totalPayments / limit)}
                                    </Typography>
                                    <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 2 }}>
                                          <Button
                                                disabled={page === 1}
                                                onClick={() => setPage(Math.max(1, page - 1))}
                                          >
                                                Previous
                                          </Button>
                                          <Button
                                                disabled={page >= Math.ceil(totalPayments / limit)}
                                                onClick={() => setPage(page + 1)}
                                          >
                                                Next
                                          </Button>
                                    </Stack>
                              </Box>
                        </Container>
                  </Box>

                  {/* Payment Details Dialog */}
                  <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} maxWidth="sm" fullWidth>
                        <DialogTitle sx={{ fontWeight: 700 }}>
                              📋 Payment Details
                        </DialogTitle>
                        <DialogContent sx={{ pt: 2 }}>
                              {selectedPayment && (
                                    <Stack spacing={2}>
                                          <Box sx={{ p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                                                <Stack spacing={1.5}>
                                                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                            <Typography variant="body2" sx={{ color: '#666' }}>
                                                                  Invoice ID:
                                                            </Typography>
                                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                  {selectedPayment.invoice_number}
                                                            </Typography>
                                                      </Box>

                                                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                            <Typography variant="body2" sx={{ color: '#666' }}>
                                                                  Amount:
                                                            </Typography>
                                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                  KWD {selectedPayment.amount.toFixed(3)}
                                                            </Typography>
                                                      </Box>

                                                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                            <Typography variant="body2" sx={{ color: '#666' }}>
                                                                  Status:
                                                            </Typography>
                                                            <Chip
                                                                  label={selectedPayment.status}
                                                                  color={getStatusColor(selectedPayment.status)}
                                                                  size="small"
                                                            />
                                                      </Box>

                                                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                            <Typography variant="body2" sx={{ color: '#666' }}>
                                                                  Date:
                                                            </Typography>
                                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                  {formatDate(selectedPayment.created_at)}
                                                            </Typography>
                                                      </Box>

                                                      {selectedPayment.transaction_reference && (
                                                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                  <Typography variant="body2" sx={{ color: '#666' }}>
                                                                        Reference:
                                                                  </Typography>
                                                                  <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.8rem' }}>
                                                                        {selectedPayment.transaction_reference}
                                                                  </Typography>
                                                            </Box>
                                                      )}

                                                      {selectedPayment.payment_method && (
                                                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                  <Typography variant="body2" sx={{ color: '#666' }}>
                                                                        Method:
                                                                  </Typography>
                                                                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                        {selectedPayment.payment_method}
                                                                  </Typography>
                                                            </Box>
                                                      )}
                                                </Stack>
                                          </Box>
                                    </Stack>
                              )}
                        </DialogContent>
                        <DialogActions>
                              <Button onClick={() => setDetailsOpen(false)}>Close</Button>
                        </DialogActions>
                  </Dialog>

                  {/* Refund Dialog */}
                  <Dialog open={refundDialog.open} onClose={() => setRefundDialog({ open: false, paymentId: null })} maxWidth="sm" fullWidth>
                        <DialogTitle sx={{ fontWeight: 700 }}>
                              💸 Request Refund
                        </DialogTitle>
                        <DialogContent sx={{ pt: 2 }}>
                              <Stack spacing={2}>
                                    {selectedPayment && (
                                          <Box sx={{ p: 2, bgcolor: '#fff3e0', borderRadius: 1 }}>
                                                <Typography variant="body2">
                                                      Amount to refund: <strong>KWD {selectedPayment.amount.toFixed(3)}</strong>
                                                </Typography>
                                          </Box>
                                    )}

                                    <TextField
                                          fullWidth
                                          label="Reason for Refund"
                                          multiline
                                          rows={3}
                                          value={refundReason}
                                          onChange={(e) => setRefundReason(e.target.value)}
                                          placeholder="Please explain why you need a refund..."
                                          disabled={refunding}
                                    />
                              </Stack>
                        </DialogContent>
                        <DialogActions>
                              <Button onClick={() => setRefundDialog({ open: false, paymentId: null })} disabled={refunding}>
                                    Cancel
                              </Button>
                              <Button
                                    variant="contained"
                                    color="warning"
                                    onClick={handleRefund}
                                    disabled={refunding || !refundReason.trim()}
                              >
                                    {refunding ? 'Processing...' : 'Request Refund'}
                              </Button>
                        </DialogActions>
                  </Dialog>
            </Box>
      );
}