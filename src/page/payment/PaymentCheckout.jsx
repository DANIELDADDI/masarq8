// src/pages/PaymentCheckout.jsx
import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {Box,Container,Card,CardContent,Typography,Button,Grid,Stack, CircularProgress, Alert, Divider, Chip, List, ListItem,
      ListItemIcon,ListItemText,Stepper,Step,StepLabel,Tab,Tabs
} from '@mui/material';
import {Check as CheckIcon,Lock as LockIcon,CreditCard as CardIcon,AccountBalance as BankIcon,Phone as PhoneIcon,Wallet as WalletIcon,
      ArrowBack as ArrowBackIcon
} from '@mui/icons-material';
import subscriptionApi from '../../apiClaude/subscriptionApi';
import PaymentModal from '../../components/PaymentModal';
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

export default function PaymentCheckout() {
      const navigate = useNavigate();
      const [searchParams] = useSearchParams();
      const { showSuccess, showError, ToastComponent } = useToast();

      const user = authApi.getStoredUser();
      const [loading, setLoading] = useState(true);
      const [plan, setPlan] = useState(null);
      const [billingCycle, setBillingCycle] = useState('monthly');
      const [step, setStep] = useState(0);
      const [paymentTab, setPaymentTab] = useState(0);
      const [paymentModalOpen, setPaymentModalOpen] = useState(false);

      const planId = searchParams.get('planId');
      const cycle = searchParams.get('cycle') || 'monthly';

      useEffect(() => {
            if (!user) {
                  showError('Please login first');
                  navigate('/login');
                  return;
            }

            if (!planId) {
                  showError('Invalid plan');
                  navigate('/subscriptions');
                  return;
            }

            fetchPlanDetails();
      }, [planId]);

      const fetchPlanDetails = async () => {
            try {
                  setLoading(true);
                  const plans = await subscriptionApi.getSubscriptionPlans();
                  const selectedPlan = plans.find(p => p.id === parseInt(planId));

                  if (selectedPlan) {
                        setPlan(selectedPlan);
                        setBillingCycle(cycle);
                  } else {
                        showError('Plan not found');
                        navigate('/subscriptions');
                  }
            } catch (error) {
                  showError(error.message || 'Failed to load plan');
            } finally {
                  setLoading(false);
            }
      };

      const getNumericPrice = (value) => {
            const price = Number(value);
            return Number.isFinite(price) ? price : 0;
      };

      const getPlanMonthlyPrice = () => {
            return getNumericPrice(plan?.price_monthly ?? plan?.price ?? 0);
      };

      const getPlanYearlyPrice = () => {
            if (plan?.price_yearly != null) {
                  return getNumericPrice(plan.price_yearly);
            }
            return getPlanMonthlyPrice() * 12;
      };

      const getPlanYearlyBasePrice = () => {
            return getPlanMonthlyPrice() * 12;
      };

      const calculatePrice = () => {
            if (!plan) return 0;
            if (billingCycle === 'yearly') {
                  if (plan?.price_yearly != null) {
                        return getPlanYearlyPrice();
                  }
                  return getPlanYearlyBasePrice() * 0.85;
            }
            return getPlanMonthlyPrice();
      };

      const handlePaymentSuccess = () => {
            showSuccess('Payment successful! Your subscription is now active.');
            setTimeout(() => {
                  navigate('/employer-dashboard');
            }, 2000);
      };

      if (loading) {
            return (
                  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
                        <CircularProgress size={60} />
                  </Box>
            );
      }

      if (!plan) {
            return (
                  <Container maxWidth="md" sx={{ py: 4 }}>
                        <Alert severity="error">Plan not found</Alert>
                  </Container>
            );
      }

      const finalPrice = calculatePrice();
      const selectedPlanPrice = billingCycle === 'yearly' ? getPlanYearlyBasePrice() : getPlanMonthlyPrice();
      const discount = billingCycle === 'yearly' ? Math.max(selectedPlanPrice - finalPrice, 0) : 0;

      return (
            <Box>
                  <ToastComponent />
                  <Box sx={{ backgroundColor: '#2d2d2d', minHeight: '100vh', py: { xs: 2, sm: 4, md: 6 } }}>
                        <Container maxWidth="lg">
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
                                                💳 Payment Checkout
                                          </Typography>
                                          <Typography variant="body1" sx={{ color: '#666' }}>
                                                Complete your subscription upgrade
                                          </Typography>
                                    </Box>
                                    <Button
                                          startIcon={<ArrowBackIcon />}
                                          onClick={() => navigate('/subscriptions')}
                                          sx={{ textTransform: 'none' }}
                                    >
                                          Back to Plans
                                    </Button>
                              </Box>




                              {/* Stepper */}
                              <Box sx={{ mb: 4 }}>
                                    <Stepper activeStep={step}>
                                          <Step>
                                                <StepLabel>Review Plan</StepLabel>
                                          </Step>
                                          <Step>
                                                <StepLabel>Payment Method</StepLabel>
                                          </Step>
                                          <Step>
                                                <StepLabel>Confirmation</StepLabel>
                                          </Step>
                                    </Stepper>
                              </Box>




                              <Grid container spacing={3}>
                                    {/* Left Column - Checkout */}
                                    <Grid size={{xs:12, md:8}} >
                                          <Card>
                                                <CardContent sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
                                                      {/* Step 1: Plan Review */}
                                                      <TabPanel value={step} index={0}>
                                                            <Stack spacing={3}>
                                                                  <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.1rem' }}>
                                                                        📋 Plan Details
                                                                  </Typography>


                                                                  <Alert severity="info" icon={<CheckIcon />}>
                                                                        You're upgrading to <strong>{plan.name}</strong> plan
                                                                  </Alert>


                                                                  <Box sx={{ p: 2, bgcolor: '#292828', borderRadius: 1 }}>
                                                                        <Stack spacing={2}>
                                                                              {/* Plan features */}
                                                                              <Box>
                                                                                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                                                                                          Plan Includes:
                                                                                    </Typography>
                                                                                    <List dense>
                                                                                          <ListItem>
                                                                                                <ListItemIcon>
                                                                                                      <CheckIcon sx={{ color: '#4caf50', fontSize: '1.2rem' }} />
                                                                                                </ListItemIcon>
                                                                                                <ListItemText
                                                                                                      primary={`${plan.job_posts_limit} Job Posts per Month`}
                                                                                                      secondary={`Current limit: ${plan.job_posts_limit}`}
                                                                                                />
                                                                                          </ListItem>
                                                                                          <ListItem>
                                                                                                <ListItemIcon>
                                                                                                      <CheckIcon sx={{ color: '#4caf50', fontSize: '1.2rem' }} />
                                                                                                </ListItemIcon>
                                                                                                <ListItemText
                                                                                                      primary={`${plan.featured_jobs_limit} Featured Jobs`}
                                                                                                      secondary="Highlight your job listings"
                                                                                                />
                                                                                          </ListItem>
                                                                                          <ListItem>
                                                                                                <ListItemIcon>
                                                                                                      <CheckIcon sx={{ color: '#4caf50', fontSize: '1.2rem' }} />
                                                                                                </ListItemIcon>
                                                                                                <ListItemText
                                                                                                      primary="Priority Support"
                                                                                                      secondary="24/7 customer support"
                                                                                                />
                                                                                          </ListItem>
                                                                                    </List>
                                                                              </Box>

                                                                              <Divider />

                                                                              {/* Billing Cycle */}
                                                                              <Box>
                                                                                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                                                                                          Billing Cycle:
                                                                                    </Typography>
                                                                                    <Stack direction="row" spacing={2}>
                                                                                          <Chip
                                                                                                label="Monthly"
                                                                                                onClick={() => setBillingCycle('monthly')}
                                                                                                color={billingCycle === 'monthly' ? 'primary' : 'default'}
                                                                                                variant={billingCycle === 'monthly' ? 'filled' : 'outlined'}
                                                                                          />
                                                                                          <Chip
                                                                                                label="Yearly (Save 15%)"
                                                                                                onClick={() => setBillingCycle('yearly')}
                                                                                                color={billingCycle === 'yearly' ? 'primary' : 'default'}
                                                                                                variant={billingCycle === 'yearly' ? 'filled' : 'outlined'}
                                                                                          />
                                                                                    </Stack>
                                                                              </Box>
                                                                        </Stack>
                                                                  </Box>

                                                                  <Button
                                                                        fullWidth
                                                                        variant="contained"
                                                                        onClick={() => setStep(1)}
                                                                        size="large"
                                                                  >
                                                                        Continue to Payment
                                                                  </Button>
                                                            </Stack>
                                                      </TabPanel>




                                                      {/* Step 2: Payment Method */}
                                                      <TabPanel value={step} index={1}>
                                                            <Stack spacing={3}>
                                                                  <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.1rem' }}>
                                                                        💳 Payment Method
                                                                  </Typography>

                                                                  <Tabs
                                                                        value={paymentTab}
                                                                        onChange={(e, newValue) => setPaymentTab(newValue)}
                                                                        sx={{ borderBottom: '1px solid #e0e0e0' }}
                                                                  >
                                                                        <Tab label="💳 Credit Card" icon={<CardIcon />} iconPosition="start" />
                                                                        <Tab label="🏦 Bank Transfer" icon={<BankIcon />} iconPosition="start" />
                                                                        <Tab label="📱 Mobile Wallet" icon={<WalletIcon />} iconPosition="start" />
                                                                  </Tabs>

                                                                  {/* Credit Card Tab */}
                                                                  <TabPanel value={paymentTab} index={0}>
                                                                        <Alert severity="info" icon={<LockIcon />} sx={{ mb: 2 }}>
                                                                              🔒 All transactions are encrypted and secure
                                                                        </Alert>

                                                                        <Stack spacing={2}>
                                                                              <Typography variant="body2" sx={{ color: '#666' }}>
                                                                                    Accepted cards: Visa, Mastercard, American Express
                                                                              </Typography>

                                                                              <Button
                                                                                    fullWidth
                                                                                    variant="contained"
                                                                                    startIcon={<CardIcon />}
                                                                                    onClick={() => setPaymentModalOpen(true)}
                                                                                    size="large"
                                                                              >
                                                                                    Pay with Credit Card
                                                                              </Button>
                                                                        </Stack>
                                                                  </TabPanel>

                                                                  {/* Bank Transfer Tab */}
                                                                  <TabPanel value={paymentTab} index={1}>
                                                                        <Stack spacing={2}>
                                                                              <Alert severity="info">
                                                                                    Bank transfer details will be provided after clicking proceed
                                                                              </Alert>

                                                                              <Button
                                                                                    fullWidth
                                                                                    variant="contained"
                                                                                    startIcon={<BankIcon />}
                                                                                    size="large"
                                                                              >
                                                                                    Proceed with Bank Transfer
                                                                              </Button>
                                                                        </Stack>
                                                                  </TabPanel>

                                                                  {/* Mobile Wallet Tab */}
                                                                  <TabPanel value={paymentTab} index={2}>
                                                                        <Stack spacing={2}>
                                                                              <Alert severity="info">
                                                                                    Available payment wallets: Apple Pay, Google Pay
                                                                              </Alert>

                                                                              <Button
                                                                                    fullWidth
                                                                                    variant="contained"
                                                                                    startIcon={<WalletIcon />}
                                                                                    size="large"
                                                                              >
                                                                                    Pay with Wallet
                                                                              </Button>
                                                                        </Stack>
                                                                  </TabPanel>

                                                                  <Divider sx={{ my: 2 }} />

                                                                  <Stack direction="row" spacing={2}>
                                                                        <Button
                                                                              fullWidth
                                                                              variant="outlined"
                                                                              onClick={() => setStep(0)}
                                                                        >
                                                                              Back
                                                                        </Button>
                                                                        <Button
                                                                              fullWidth
                                                                              variant="contained"
                                                                              onClick={() => setStep(2)}
                                                                        >
                                                                              Next
                                                                        </Button>
                                                                  </Stack>
                                                            </Stack>
                                                      </TabPanel>

                                                      {/* Step 3: Confirmation */}
                                                      <TabPanel value={step} index={2}>
                                                            <Stack spacing={3}>
                                                                  <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.1rem' }}>
                                                                        ✅ Confirm Your Subscription
                                                                  </Typography>

                                                                  <Alert severity="success">
                                                                        Ready to complete your upgrade
                                                                  </Alert>

                                                                  <Box sx={{ p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                                                                        <Stack spacing={2}>
                                                                              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                                    <Typography variant="body2">Plan:</Typography>
                                                                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                                          {plan.name}
                                                                                    </Typography>
                                                                              </Box>

                                                                              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                                    <Typography variant="body2">Billing Cycle:</Typography>
                                                                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                                          {billingCycle === 'yearly' ? 'Yearly' : 'Monthly'}
                                                                                    </Typography>
                                                                              </Box>

                                                                              <Divider />

                                                                              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                                                                          Total:
                                                                                    </Typography>
                                                                                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#4caf50' }}>
                                                                                          KWD {finalPrice.toFixed(3)}
                                                                                    </Typography>
                                                                              </Box>
                                                                        </Stack>
                                                                  </Box>

                                                                  <Stack direction="row" spacing={2}>
                                                                        <Button
                                                                              fullWidth
                                                                              variant="outlined"
                                                                              onClick={() => setStep(1)}
                                                                        >
                                                                              Back
                                                                        </Button>
                                                                        <Button
                                                                              fullWidth
                                                                              variant="contained"
                                                                              color="success"
                                                                              onClick={() => setPaymentModalOpen(true)}
                                                                              size="large"
                                                                        >
                                                                              Complete Payment
                                                                        </Button>
                                                                  </Stack>
                                                            </Stack>
                                                      </TabPanel>
                                                </CardContent>
                                          </Card>
                                    </Grid>

                                    {/* Right Column - Order Summary */}
                                    <Grid size={{xs:12, md:4}}>
                                          <Card sx={{ position: { md: 'sticky' }, top: { md: 20 } }}>
                                                <CardContent sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
                                                      <Stack spacing={3}>
                                                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                                                  📦 Order Summary
                                                            </Typography>

                                                            <Box sx={{ p: 2, bgcolor: '#292828', borderRadius: 1 }}>
                                                                  <Stack spacing={2}>
                                                                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                              <Typography variant="body2" sx={{ color: '#666' }}>
                                                                                    Plan {billingCycle === 'yearly' ? 'yearly' : 'monthly'}:
                                                                              </Typography>
                                                                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                                    KWD {selectedPlanPrice.toFixed(3)}
                                                                              </Typography>
                                                                        </Box>

                                                                        {discount > 0 && (
                                                                              <Box sx={{ display: 'flex', justifyContent: 'space-between', color: '#4caf50' }}>
                                                                                    <Typography variant="body2">
                                                                                          Discount (15%):
                                                                                    </Typography>
                                                                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                                                          -KWD {discount.toFixed(3)}
                                                                                    </Typography>
                                                                              </Box>
                                                                        )}

                                                                        <Divider />

                                                                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                                                                    Total:
                                                                              </Typography>
                                                                              <Typography variant="h6" sx={{ fontWeight: 700, color: '#4caf50' }}>
                                                                                    KWD {finalPrice.toFixed(3)}
                                                                              </Typography>
                                                                        </Box>
                                                                  </Stack>
                                                            </Box>

                                                            <Alert severity="info" icon={<LockIcon />}>
                                                                  Secure payment processed by MyFatoorah
                                                            </Alert>

                                                            <Stack spacing={1}>
                                                                  <Typography variant="caption" sx={{ color: '#666', fontSize: '0.75rem' }}>
                                                                        ✓ Encrypted & Secure
                                                                  </Typography>
                                                                  <Typography variant="caption" sx={{ color: '#666', fontSize: '0.75rem' }}>
                                                                        ✓ Multiple Payment Methods
                                                                  </Typography>
                                                                  <Typography variant="caption" sx={{ color: '#666', fontSize: '0.75rem' }}>
                                                                        ✓ Instant Activation
                                                                  </Typography>
                                                            </Stack>
                                                      </Stack>
                                                </CardContent>
                                          </Card>
                                    </Grid>
                              </Grid>
                        </Container>
                  </Box>

                  {/* Payment Modal */}
                  <PaymentModal
                        open={paymentModalOpen}
                        onClose={() => setPaymentModalOpen(false)}
                        planData={{
                              planId: plan.id,
                              planName: plan.name,
                              amount: finalPrice,
                              billingCycle: billingCycle
                        }}
                        onPaymentSuccess={handlePaymentSuccess}
                  />
            </Box>
      );
}
