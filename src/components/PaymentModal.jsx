// src/components/PaymentModal.jsx
import { useState, useEffect } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, Stack, Typography, CircularProgress, Alert,
      Box, Chip, Grid, FormControlLabel, Checkbox, InputAdornment, Stepper, Step, StepLabel
} from '@mui/material';
import {Lock as LockIcon,Check as CheckIcon,Error as ErrorIcon} from '@mui/icons-material';
import paymentApi from '../apiClaude/paymentApi';
import { useToast } from './Toast';


export default function PaymentModal({ open, onClose, planData, onPaymentSuccess }) {
      const { showSuccess, showError, ToastComponent } = useToast();

      const [step, setStep] = useState(0); // 0: Details, 1: Card, 2: Confirm
      const [loading, setLoading] = useState(false);
      const [processing, setProcessing] = useState(false);
      const [paymentMethods, setPaymentMethods] = useState([]);
      const [invoiceData, setInvoiceData] = useState(null);

      const [formData, setFormData] = useState({
            // Customer info
            customerName: '',
            customerEmail: '',
            customerPhone: '',

            // Card details
            cardNumber: '',
            cardholderName: '',
            expiryMonth: '',
            expiryYear: '',
            cvv: '',

            // Options
            saveCard: false,
            agreeTerms: false
      });

      const [errors, setErrors] = useState({});
      const [cardValidation, setCardValidation] = useState({
            isValid: false,
            message: ''
      });

      const [paymentStatus, setPaymentStatus] = useState(null); // success, error, null

      useEffect(() => {
            if (open) {
                  fetchPaymentMethods();
                  // Auto-fill user info if available
                  const user = JSON.parse(localStorage.getItem('user') || '{}');
                  if (user.email) {
                        setFormData(prev => ({
                              ...prev,
                              customerEmail: user.email,
                              customerName: `${user.first_name || ''} ${user.last_name || ''}`.trim(),
                              customerPhone: user.phone || ''
                        }));
                  }
            }
      }, [open]);

      const fetchPaymentMethods = async () => {
            try {
                  const methods = await paymentApi.getPaymentMethods();
                  setPaymentMethods(methods.data.methods || []);
            } catch (error) {
                  console.error('Error fetching payment methods:', error);
            }
      };

      const handleChange = (e) => {
            const { name, value, type, checked } = e.target;
            setFormData(prev => ({
                  ...prev,
                  [name]: type === 'checkbox' ? checked : value
            }));
            if (errors[name]) {
                  setErrors(prev => ({
                        ...prev,
                        [name]: ''
                  }));
            }
      };

      const validateEmail = (email) => {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      };

      const validatePhone = (phone) => {
            return /^[0-9\s\-\+\(\)]{10,}$/.test(phone);
      };

      const validateCardNumber = (cardNum) => {
            return /^[0-9]{13,19}$/.test(cardNum.replace(/\s/g, ''));
      };

      const validateStep = (currentStep) => {
            const newErrors = {};

            if (currentStep === 0) {
                  // Validate customer details
                  if (!formData.customerName.trim()) {
                        newErrors.customerName = 'Name is required';
                  }
                  if (!formData.customerEmail.trim()) {
                        newErrors.customerEmail = 'Email is required';
                  } else if (!validateEmail(formData.customerEmail)) {
                        newErrors.customerEmail = 'Invalid email';
                  }
                  if (!formData.customerPhone.trim()) {
                        newErrors.customerPhone = 'Phone is required';
                  } else if (!validatePhone(formData.customerPhone)) {
                        newErrors.customerPhone = 'Invalid phone number';
                  }
            } else if (currentStep === 1) {
                  // Validate card details
                  if (!formData.cardNumber.trim()) {
                        newErrors.cardNumber = 'Card number is required';
                  } else if (!validateCardNumber(formData.cardNumber)) {
                        newErrors.cardNumber = 'Invalid card number';
                  }
                  if (!formData.cardholderName.trim()) {
                        newErrors.cardholderName = 'Cardholder name is required';
                  }
                  if (!formData.expiryMonth) {
                        newErrors.expiryMonth = 'Expiry month is required';
                  }
                  if (!formData.expiryYear) {
                        newErrors.expiryYear = 'Expiry year is required';
                  }
                  if (!formData.cvv || !/^[0-9]{3,4}$/.test(formData.cvv)) {
                        newErrors.cvv = 'Invalid CVV';
                  }
            } else if (currentStep === 2) {
                  // Validate agreement
                  if (!formData.agreeTerms) {
                        newErrors.agreeTerms = 'You must agree to terms';
                  }
            }

            setErrors(newErrors);
            return Object.keys(newErrors).length === 0;
      };

      const handleNext = async () => {
            if (!validateStep(step)) {
                  return;
            }

            if (step === 0) {
                  // Create payment order
                  try {
                        setLoading(true);
                        const order = await paymentApi.createPaymentOrder({
                              amount: planData.amount,
                              planId: planData.planId,
                              billingCycle: planData.billingCycle,
                              customerEmail: formData.customerEmail,
                              customerPhone: formData.customerPhone,
                              customerName: formData.customerName
                        });

                        setInvoiceData(order.data);
                        setStep(1);
                  } catch (error) {
                        showError(error.message || 'Failed to create payment order');
                  } finally {
                        setLoading(false);
                  }
            } else if (step === 1) {
                  // Validate card
                  try {
                        setLoading(true);
                        const validation = await paymentApi.validateCard({
                              cardNumber: formData.cardNumber,
                              expiryMonth: formData.expiryMonth,
                              expiryYear: formData.expiryYear,
                              cvv: formData.cvv
                        });

                        if (validation.data.isValid) {
                              setCardValidation({ isValid: true, message: 'Card validated successfully' });
                              setStep(2);
                        } else {
                              showError('Card validation failed');
                        }
                  } catch (error) {
                        showError(error.message || 'Card validation failed');
                  } finally {
                        setLoading(false);
                  }
            }
      };

      const handlePayment = async () => {
            try {
                  setProcessing(true);
                  setPaymentStatus(null);

                  const response = await paymentApi.processPayment({
                        invoiceId: invoiceData.invoiceId,
                        paymentMethodId: '1', // Default to card payment
                        customerEmail: formData.customerEmail,
                        customerPhone: formData.customerPhone,
                        customerName: formData.customerName,
                        amount: planData.amount,
                        cardToken: null, // Would be from hosted field
                        saveCard: formData.saveCard
                  });

                  if (response.success) {
                        setPaymentStatus('success');
                        showSuccess('Payment processed successfully!');

                        setTimeout(() => {
                              onPaymentSuccess?.(response.data);
                              handleClose();
                        }, 2000);
                  } else {
                        setPaymentStatus('error');
                        showError(response.message || 'Payment failed');
                  }
            } catch (error) {
                  setPaymentStatus('error');
                  showError(error.message || 'Payment processing failed');
            } finally {
                  setProcessing(false);
            }
      };

      const handleBack = () => {
            setStep(Math.max(0, step - 1));
      };

      const handleClose = () => {
            setStep(0);
            setFormData({
                  customerName: '',
                  customerEmail: '',
                  customerPhone: '',
                  cardNumber: '',
                  cardholderName: '',
                  expiryMonth: '',
                  expiryYear: '',
                  cvv: '',
                  saveCard: false,
                  agreeTerms: false
            });
            setErrors({});
            setPaymentStatus(null);
            setInvoiceData(null);
            onClose();
      };

      return (
            <>
                  <ToastComponent />
                  <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
                        <DialogTitle sx={{ fontWeight: 700, fontSize: '1.25rem' }}>
                              💳 Payment Details
                        </DialogTitle>

                        <DialogContent sx={{ pt: 2 }}>
                              {paymentStatus === 'success' && (
                                    <Alert severity="success" icon={<CheckIcon />} sx={{ mb: 2 }}>
                                          ✅ Payment completed successfully!
                                    </Alert>
                              )}

                              {paymentStatus === 'error' && (
                                    <Alert severity="error" icon={<ErrorIcon />} sx={{ mb: 2 }}>
                                          ❌ Payment failed. Please try again.
                                    </Alert>
                              )}

                              {/* Stepper */}
                              <Stepper activeStep={step} sx={{ mb: 3 }}>
                                    <Step>
                                          <StepLabel>Customer Info</StepLabel>
                                    </Step>
                                    <Step>
                                          <StepLabel>Card Details</StepLabel>
                                    </Step>
                                    <Step>
                                          <StepLabel>Confirm</StepLabel>
                                    </Step>
                              </Stepper>

                              {/* Order Summary */}
                              <Box sx={{
                                    p: 2,
                                    bgcolor: '#f5f5f5',
                                    borderRadius: 1,
                                    mb: 3
                              }}>
                                    <Stack spacing={1}>
                                          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <Typography variant="body2" sx={{ color: '#666' }}>
                                                      Plan:
                                                </Typography>
                                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                      {planData.planName} ({planData.billingCycle})
                                                </Typography>
                                          </Box>
                                          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <Typography variant="body2" sx={{ color: '#666' }}>
                                                      Amount:
                                                </Typography>
                                                <Typography variant="h6" sx={{ fontWeight: 700, color: '#4caf50' }}>
                                                      KWD {planData.amount.toFixed(3)}
                                                </Typography>
                                          </Box>
                                    </Stack>
                              </Box>

                              {/* Step 0: Customer Details */}
                              {step === 0 && (
                                    <Stack spacing={2}>
                                          <TextField
                                                fullWidth
                                                label="Full Name"
                                                name="customerName"
                                                value={formData.customerName}
                                                onChange={handleChange}
                                                error={!!errors.customerName}
                                                helperText={errors.customerName}
                                                disabled={loading}
                                          />

                                          <TextField
                                                fullWidth
                                                label="Email"
                                                name="customerEmail"
                                                type="email"
                                                value={formData.customerEmail}
                                                onChange={handleChange}
                                                error={!!errors.customerEmail}
                                                helperText={errors.customerEmail}
                                                disabled={loading}
                                          />

                                          <TextField
                                                fullWidth
                                                label="Phone Number"
                                                name="customerPhone"
                                                value={formData.customerPhone}
                                                onChange={handleChange}
                                                error={!!errors.customerPhone}
                                                helperText={errors.customerPhone}
                                                disabled={loading}
                                                placeholder="+965XXXXXXXX"
                                          />
                                    </Stack>
                              )}

                              {/* Step 1: Card Details */}
                              {step === 1 && (
                                    <Stack spacing={2}>
                                          <Alert severity="info">
                                                🔒 Your payment information is secure and encrypted
                                          </Alert>

                                          <TextField
                                                fullWidth
                                                label="Card Number"
                                                name="cardNumber"
                                                value={formData.cardNumber}
                                                onChange={handleChange}
                                                error={!!errors.cardNumber}
                                                helperText={errors.cardNumber || 'Enter 13-19 digit card number'}
                                                disabled={loading || processing}
                                                placeholder="1234 5678 9012 3456"
                                                InputProps={{
                                                      startAdornment: <InputAdornment position="start"><LockIcon /></InputAdornment>
                                                }}
                                          />

                                          <TextField
                                                fullWidth
                                                label="Cardholder Name"
                                                name="cardholderName"
                                                value={formData.cardholderName}
                                                onChange={handleChange}
                                                error={!!errors.cardholderName}
                                                helperText={errors.cardholderName}
                                                disabled={loading || processing}
                                          />

                                          <Grid container spacing={2}>
                                                <Grid item xs={6}>
                                                      <TextField
                                                            fullWidth
                                                            label="Expiry Month"
                                                            name="expiryMonth"
                                                            value={formData.expiryMonth}
                                                            onChange={handleChange}
                                                            error={!!errors.expiryMonth}
                                                            helperText={errors.expiryMonth}
                                                            disabled={loading || processing}
                                                            placeholder="MM"
                                                      />
                                                </Grid>

                                                <Grid item xs={6}>
                                                      <TextField
                                                            fullWidth
                                                            label="Expiry Year"
                                                            name="expiryYear"
                                                            value={formData.expiryYear}
                                                            onChange={handleChange}
                                                            error={!!errors.expiryYear}
                                                            helperText={errors.expiryYear}
                                                            disabled={loading || processing}
                                                            placeholder="YY"
                                                      />
                                                </Grid>
                                          </Grid>

                                          <TextField
                                                fullWidth
                                                label="CVV"
                                                name="cvv"
                                                value={formData.cvv}
                                                onChange={handleChange}
                                                error={!!errors.cvv}
                                                helperText={errors.cvv || '3-4 digit security code'}
                                                disabled={loading || processing}
                                                type="password"
                                                placeholder="***"
                                          />

                                          <FormControlLabel
                                                control={
                                                      <Checkbox
                                                            name="saveCard"
                                                            checked={formData.saveCard}
                                                            onChange={handleChange}
                                                            disabled={loading || processing}
                                                      />
                                                }
                                                label="Save card for future payments"
                                          />
                                    </Stack>
                              )}

                              {/* Step 2: Confirmation */}
                              {step === 2 && (
                                    <Stack spacing={2}>
                                          <Alert severity="info">
                                                Review your payment details before confirming
                                          </Alert>

                                          <Box sx={{ p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                                                <Stack spacing={1.5}>
                                                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                            <Typography variant="body2">Name:</Typography>
                                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                  {formData.customerName}
                                                            </Typography>
                                                      </Box>

                                                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                            <Typography variant="body2">Email:</Typography>
                                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                  {formData.customerEmail}
                                                            </Typography>
                                                      </Box>

                                                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                            <Typography variant="body2">Card:</Typography>
                                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                  •••• {formData.cardNumber.slice(-4)}
                                                            </Typography>
                                                      </Box>

                                                      <Box sx={{ display: 'flex', justifyContent: 'space-between', pt: 1 }}>
                                                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                                                  Total:
                                                            </Typography>
                                                            <Typography variant="h6" sx={{ fontWeight: 700, color: '#4caf50' }}>
                                                                  KWD {planData.amount.toFixed(3)}
                                                            </Typography>
                                                      </Box>
                                                </Stack>
                                          </Box>

                                          <FormControlLabel
                                                control={
                                                      <Checkbox
                                                            name="agreeTerms"
                                                            checked={formData.agreeTerms}
                                                            onChange={handleChange}
                                                            disabled={processing}
                                                      />
                                                }
                                                label="I agree to the terms and conditions"
                                          />
                                          {errors.agreeTerms && (
                                                <Typography variant="caption" sx={{ color: '#d32f2f' }}>
                                                      {errors.agreeTerms}
                                                </Typography>
                                          )}
                                    </Stack>
                              )}
                        </DialogContent>

                        <DialogActions sx={{ p: 2 }}>
                              <Button onClick={handleClose} disabled={processing}>
                                    Cancel
                              </Button>

                              {step > 0 && (
                                    <Button onClick={handleBack} disabled={loading || processing}>
                                          Back
                                    </Button>
                              )}

                              {step < 2 && (
                                    <Button
                                          variant="contained"
                                          onClick={handleNext}
                                          disabled={loading || processing}
                                    >
                                          {loading ? <CircularProgress size={20} /> : 'Next'}
                                    </Button>
                              )}

                              {step === 2 && (
                                    <Button
                                          variant="contained"
                                          color="success"
                                          onClick={handlePayment}
                                          disabled={processing || !formData.agreeTerms}
                                    >
                                          {processing ? (
                                                <Stack direction="row" spacing={1} alignItems="center">
                                                      <CircularProgress size={20} />
                                                      <span>Processing...</span>
                                                </Stack>
                                          ) : (
                                                `Pay KWD ${planData.amount.toFixed(3)}`
                                          )}
                                    </Button>
                              )}
                        </DialogActions>
                  </Dialog>
            </>
      );
}