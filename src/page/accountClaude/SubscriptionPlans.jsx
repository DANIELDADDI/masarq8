// // src/pages/SubscriptionPlans.jsx
// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//       Box, Grid, Card, CardContent, Typography, Button, Switch, FormControlLabel, List, ListItem, ListItemIcon, Stack, CircularProgress, Alert,
//       Dialog, DialogTitle, DialogContent, DialogActions
// } from '@mui/material';
// import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// import subscriptionApi from '../../apiClaude/subscriptionApi.js';
// import authApi from '../../apiClaude/authApi.js';
// import { useToast } from '../../components/Toast';
// import PaymentCheckout from '../payment/PaymentCheckout.jsx';

// export default function SubscriptionPlans() {
//       const navigate = useNavigate();
//       const { showSuccess, showError, ToastComponent } = useToast();

//       const [plans, setPlans] = useState([]);
//       const [currentSubscription, setCurrentSubscription] = useState(null);
//       const [isYearly, setIsYearly] = useState(false);
//       const [loading, setLoading] = useState(true);
//       const [selectedPlan, setSelectedPlan] = useState(null);
//       const [openDialog, setOpenDialog] = useState(false);
//       const [processingPlan, setProcessingPlan] = useState(null);

//       const isAuthenticated = authApi.isAuthenticated();
//       const user = authApi.getStoredUser();

//       useEffect(() => {
//             fetchPlans();
//             if (isAuthenticated) {
//                   fetchCurrentSubscription();
//             }
//       }, []);

//       const fetchPlans = async () => {
//             try {
//                   setLoading(true);
//                   const data = await subscriptionApi.getPlans();
//                   setPlans(data);
//             } catch (error) {
//                   showError(error.message || 'Failed to load subscription plans');
//             } finally {
//                   setLoading(false);
//             }
//       };

//       const fetchCurrentSubscription = async () => {
//             try {
//                   const data = await subscriptionApi.getMySubscription();
//                   setCurrentSubscription(data);
//             } catch (error) {
//                   // User may not have a subscription yet
//                   console.log('No active subscription');
//             }
//       };

//       const handlePlanClick = (plan) => {
//             if (!isAuthenticated) {
//                   showError('Please login to subscribe');
//                   window.location.href = '/login';
//                   return;
//             }

//             if (user?.user_type !== 'employer') {
//                   showError('Only employers can purchase subscription plans');
//                   return;
//             }

//             setSelectedPlan(plan);
//             setOpenDialog(true);
//       };

//       const handleSubscribe = async (billingCycle) => {
//             if (!selectedPlan) return;

//             try {
//                   setProcessingPlan(selectedPlan.id);

//                   if (currentSubscription) {
//                         // User has existing subscription
//                         if (selectedPlan.name === currentSubscription.plan_name) {
//                               showError('You already have this plan');
//                               return;
//                         }

//                         // Determine if upgrade or downgrade
//                         const planHierarchy = { Basic: 1, Standard: 2, Premium: 3 };
//                         if (planHierarchy[selectedPlan.name] > planHierarchy[currentSubscription.plan_name]) {
//                               // Upgrade
//                               const result = await subscriptionApi.upgradeSubscription(selectedPlan.id, billingCycle);
//                               showSuccess('Subscription upgraded successfully!');
//                         } else {
//                               // Downgrade
//                               const result = await subscriptionApi.downgradeSubscription(selectedPlan.id, billingCycle);
//                               showSuccess('Subscription downgrade scheduled for next billing cycle');
//                         }
//                   } else {
//                         // New subscription
//                         const result = await subscriptionApi.createSubscription(selectedPlan.id, billingCycle);
//                         showSuccess('Subscription created successfully!');
//                   }

//                   // Refresh subscription
//                   await fetchCurrentSubscription();
//                   setOpenDialog(false);
//                   setSelectedPlan(null);

//             } catch (error) {
//                   showError(error.message || 'Failed to process subscription');
//             } finally {
//                   setProcessingPlan(null);
//             }
//       };

//       const getPlanColor = (planName) => {
//             const colors = {
//                   Basic: 'orange',
//                   Standard: 'deeppink',
//                   Premium: 'dodgerblue'
//             };
//             return colors[planName] || 'gray';
//       };

//       if (loading) {
//             return (
//                   <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
//                         <CircularProgress />
//                   </Box>
//             );
//       }

//       return (
//             <>
//                   <ToastComponent />
//                   <Box sx={{ p: { xs: 2, md: 4 } }}>
//                         <Box sx={{ textAlign: 'center', mb: 4 }}>
//                               <Typography
//                                     variant="h4"
//                                     sx={{
//                                           fontWeight: 700,
//                                           fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' },
//                                           mb: 2
//                                     }}
//                               >
//                                     Choose Your Plan
//                               </Typography>

//                               {currentSubscription && (
//                                     <Alert severity="info" sx={{ mb: 2, display: 'inline-block', maxWidth: '400px' }}>
//                                           Current Plan: <strong>{currentSubscription.plan_name}</strong>
//                                           {currentSubscription.subscription_end_date && (
//                                                 <>
//                                                       <br />
//                                                       Expires: {new Date(currentSubscription.subscription_end_date).toLocaleDateString()}
//                                                 </>
//                                           )}
//                                     </Alert>
//                               )}

//                               <FormControlLabel
//                                     control={
//                                           <Switch
//                                                 checked={isYearly}
//                                                 onChange={() => setIsYearly(!isYearly)}
//                                                 color="primary"
//                                           />
//                                     }
//                                     label={
//                                           <Typography variant="body1">
//                                                 {isYearly ? 'Yearly Billing' : 'Monthly Billing'}
//                                                 {isYearly && (
//                                                       <Typography
//                                                             component="span"
//                                                             sx={{ color: '#4caf50', fontWeight: 600, ml: 1 }}
//                                                       >
//                                                             Save 10%
//                                                       </Typography>
//                                                 )}
//                                           </Typography>
//                                     }
//                                     sx={{ mt: 2 }}
//                               />
//                         </Box>

//                         {!isAuthenticated && (
//                               <Alert severity="warning" sx={{ mb: 3 }}>
//                                     <Typography variant="body2">
//                                           Please{' '}
//                                           <Button
//                                                 size="small"
//                                                 onClick={() => { window.location.href = '/login'; }}
//                                                 sx={{ textDecoration: 'underline' }}
//                                           >
//                                                 login
//                                           </Button>
//                                           {' '}or{' '}
//                                           <Button
//                                                 size="small"
//                                                 onClick={() => { window.location.href = '/register'; }}
//                                                 sx={{ textDecoration: 'underline' }}
//                                           >
//                                                 register
//                                           </Button>
//                                           {' '}to subscribe to a plan
//                                     </Typography>
//                               </Alert>
//                         )}

//                         <Grid container spacing={3}>
//                               {plans.map((plan) => {
//                                     const color = getPlanColor(plan.name);
//                                     const price = isYearly ? plan.price_yearly : plan.price_monthly;
//                                     const isCurrentPlan = currentSubscription?.plan_name === plan.name;

//                                     return (
//                                           <Grid size={{ xs: 12, sm: 6, md: 4 }} key={plan.id}>
//                                                 <Card
//                                                       sx={{
//                                                             height: '100%',
//                                                             border: '2px solid',
//                                                             borderColor: color,
//                                                             transition: '0.3s',
//                                                             backgroundColor: isCurrentPlan ? '#6f04fa' : 'black',
//                                                             position: 'relative',
//                                                             '&:hover': {
//                                                                   boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
//                                                                   transform: 'translateY(-4px)'
//                                                             }
//                                                       }}
//                                                 >
//                                                       {isCurrentPlan && (
//                                                             <Box
//                                                                   sx={{
//                                                                         position: 'absolute',
//                                                                         top: 0,
//                                                                         right: 0,
//                                                                         bgcolor: color,
//                                                                         color: 'white',
//                                                                         px: 2,
//                                                                         py: 0.5,
//                                                                         fontSize: '0.75rem',
//                                                                         fontWeight: 700
//                                                                   }}
//                                                             >
//                                                                   CURRENT
//                                                             </Box>
//                                                       )}

//                                                       <CardContent sx={{ textAlign: 'center', p: 3 }}>
//                                                             <Typography
//                                                                   variant="h5"
//                                                                   sx={{
//                                                                         fontWeight: 600,
//                                                                         mb: 1,
//                                                                         fontSize: { xs: '1.2rem', sm: '1.5rem', md: '1.8rem' },
//                                                                         color
//                                                                   }}
//                                                             >
//                                                                   {plan.name}
//                                                             </Typography>

//                                                             <Typography
//                                                                   variant="body2"
//                                                                   sx={{ mb: 2, color: '#666', minHeight: '40px' }}
//                                                             >
//                                                                   {plan.description}
//                                                             </Typography>

//                                                             <Box sx={{ mb: 2 }}>
//                                                                   <Typography variant="h3" sx={{ fontWeight: 700, mb: 0 }}>
//                                                                         KWD{price}
//                                                                   </Typography>
//                                                                   <Typography variant="body2" sx={{ color: '#999' }}>
//                                                                         per {isYearly ? 'year' : 'month'}
//                                                                   </Typography>
//                                                             </Box>

//                                                             <Box sx={{ my: 3, textAlign: 'left' }}>
//                                                                   <List dense>
//                                                                         {plan.features?.map((feature, idx) => (
//                                                                               <ListItem key={idx} sx={{ py: 0.5 }}>
//                                                                                     <ListItemIcon sx={{ minWidth: 32 }}>
//                                                                                           <CheckCircleIcon
//                                                                                                 sx={{ color, fontSize: '1.2rem' }}
//                                                                                           />
//                                                                                     </ListItemIcon>
//                                                                                     <Typography variant="body2">
//                                                                                           {feature}
//                                                                                     </Typography>
//                                                                               </ListItem>
//                                                                         ))}
//                                                                   </List>
//                                                             </Box>

//                                                             <Button
//                                                                   variant={isCurrentPlan ? 'outlined' : 'contained'}
//                                                                   fullWidth
//                                                                   // onClick={() => handlePlanClick(plan)}
//                                                                   onClick={() => navigate(`/payment-checkout?planId=${plan.id}&cycle=monthly`)}
//                                                                   disabled={processingPlan === plan.id || (isCurrentPlan && !currentSubscription)}
//                                                                   sx={{
//                                                                         backgroundColor: !isCurrentPlan ? color : 'transparent',
//                                                                         borderColor: color,
//                                                                         color: isCurrentPlan ? color : 'white',
//                                                                         '&:hover': {
//                                                                               backgroundColor: !isCurrentPlan ? color : 'transparent',
//                                                                               opacity: 0.85
//                                                                         }
//                                                                   }}
//                                                             >
//                                                                   {processingPlan === plan.id ? (
//                                                                         <CircularProgress size={20} />
//                                                                   ) : isCurrentPlan ? (
//                                                                         'Current Plan'
//                                                                   ) : (
//                                                                         'Subscribe Now'

//                                                                   )}
//                                                             </Button>



//                                                             {/* <Button
//                                                                   onClick={() => navigate(`/payment-checkout?planId=${plan.id}&cycle=monthly`)}
//                                                             >
//                                                                   Subscribe Now
//                                                             </Button> */}




//                                                             {plan.is_free && (
//                                                                   <Typography
//                                                                         variant="caption"
//                                                                         sx={{ display: 'block', mt: 1, color: '#4caf50', fontWeight: 600 }}
//                                                                   >
//                                                                         Free for new users
//                                                                   </Typography>
//                                                             )}
//                                                       </CardContent>
//                                                 </Card>
//                                           </Grid>
//                                     );
//                               })}
//                         </Grid>

//                         {/* Subscription Dialog */}
//                         <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
//                               <DialogTitle>
//                                     Subscribe to {selectedPlan?.name} Plan
//                               </DialogTitle>
//                               <DialogContent>
//                                     <Stack spacing={2} sx={{ mt: 2 }}>
//                                           <Box>
//                                                 <Typography variant="body2" sx={{ color: '#666' }}>
//                                                       Plan: <strong>{selectedPlan?.name}</strong>
//                                                 </Typography>
//                                                 <Typography variant="body2" sx={{ color: '#666' }}>
//                                                       Price: <strong>${isYearly ? selectedPlan?.price_yearly : selectedPlan?.price_monthly} {isYearly ? 'per year' : 'per month'}</strong>
//                                                 </Typography>
//                                           </Box>
//                                           <Typography variant="body2" sx={{ color: '#999' }}>
//                                                 Select your billing cycle:
//                                           </Typography>
//                                           <Stack direction="row" spacing={1}>
//                                                 <Button
//                                                       variant="outlined"
//                                                       fullWidth
//                                                       onClick={() => handleSubscribe('monthly')}
//                                                 >
//                                                       Monthly
//                                                 </Button>
//                                                 <Button
//                                                       variant="outlined"
//                                                       fullWidth
//                                                       onClick={() => handleSubscribe('yearly')}
//                                                 >
//                                                       Yearly
//                                                 </Button>
//                                           </Stack>
//                                     </Stack>
//                               </DialogContent>
//                               <DialogActions>
//                                     <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
//                               </DialogActions>
//                         </Dialog>
//                   </Box>
//             </>
//       );
// }

// src/pages/SubscriptionPlans.jsx
import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {Box,Container,Grid,Card,CardContent,CardActions,Typography,Button,Stack,Chip,CircularProgress,Alert,List,ListItem,ListItemIcon,ListItemText,
      Switch,FormControlLabel,Divider,Paper
} from '@mui/material';
import {Check as CheckIcon,Close as CloseIcon,Bolt as BoltIcon,Star as StarIcon,TrendingUp as TrendingUpIcon,ArrowBack as ArrowBackIcon,LocalOffer as OfferIcon
} from '@mui/icons-material';
// import subscriptionApi from '../../apiClaude/subscriptionApi';
import subscriptionApi from '../../apiClaude/subscriptionApi';
import authApi from '../../apiClaude/authApi';
import { useToast } from '../../components/Toast';

export default function SubscriptionPlans() {
      const navigate = useNavigate();
      const { showSuccess, showError, ToastComponent } = useToast();

      const user = useMemo(() => authApi.getStoredUser(), []);
      const [loading, setLoading] = useState(true);
      const [plans, setPlans] = useState([]);
      const [billingCycle, setBillingCycle] = useState('monthly');
      const [currentSubscription, setCurrentSubscription] = useState(null);

      useEffect(() => {
            if (!user) {
                  navigate('/login');
                  return;
            }

            fetchPlans();
            if (user.user_type === 'employer') {
                  fetchCurrentSubscription();
            }
      }, [navigate, user]);

      const fetchPlans = async () => {
            try {
                  setLoading(true);
                  const plansData = await subscriptionApi.getSubscriptionPlans();
                  setPlans(plansData || []);
            } catch (error) {
                  showError(error.message || 'Failed to fetch plans');
            } finally {
                  setLoading(false);
            }
      };

      const fetchCurrentSubscription = async () => {
            try {
                  const current = await subscriptionApi.getMySubscription();
                  setCurrentSubscription(current);
            } catch (error) {
                  console.error('No active subscription');
            }
      };

      const getPlanMonthlyPrice = (plan) => {
            return Number(plan.price_monthly ?? plan.price ?? 0);
      };

      const getPlanYearlyPrice = (plan) => {
            if (plan.price_yearly != null) {
                  return Number(plan.price_yearly);
            }
            const monthlyPrice = getPlanMonthlyPrice(plan);
            return monthlyPrice * 12;
      };

      const calculatePrice = (plan) => {
            const monthlyPrice = getPlanMonthlyPrice(plan);
            const yearlyPrice = getPlanYearlyPrice(plan);
            if (billingCycle === 'yearly') {
                  return yearlyPrice * 0.85; // 15% discount for yearly
            }
            return monthlyPrice;
      };

      const calculateMonthlyPrice = (plan) => {
            const monthlyPrice = getPlanMonthlyPrice(plan);
            const yearlyPrice = getPlanYearlyPrice(plan);
            if (billingCycle === 'yearly') {
                  const discountedYearly = yearlyPrice * 0.85;
                  return discountedYearly / 12;
            }
            return monthlyPrice;
      };

      const handleSubscribe = (plan) => {
            if (!user) {
                  showError('Please login first');
                  navigate('/login');
                  return;
            }

            if (user.user_type === 'jobseeker') {
                  showError('Only employers can subscribe to plans');
                  return;
            }

            // Navigate to payment checkout with MyFatoorah
            navigate(`/payment-checkout?planId=${plan.id}&cycle=${billingCycle}`);
      };

      const isCurrentPlan = (planId) => {
            return currentSubscription?.plan_id === planId;
      };

      const isUpgrade = (planId) => {
            if (!currentSubscription) return true;
            return planId > currentSubscription.plan_id;
      };

      const isDowngrade = (planId) => {
            if (!currentSubscription) return false;
            return planId < currentSubscription.plan_id;
      };

      if (loading) {
            return (
                  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
                        <CircularProgress size={60} />
                  </Box>
            );
      }

      return (
            <>
                  <ToastComponent />
                  <Box sx={{ backgroundColor: '#000000', minHeight: '100vh', py: { xs: 3, sm: 4, md: 6 } }}>
                        <Container maxWidth="lg">
                              {/* Header */}
                              <Box sx={{ mb: { xs: 3, sm: 4, md: 6 }, textAlign: 'center' }}>
                                    <Typography
                                          variant="h3"
                                          sx={{
                                                fontWeight: 700,
                                                fontSize: { xs: '1.8rem', sm: '2.2rem', md: '2.8rem' },
                                                mb: 2,
                                                background: 'linear-gradient(135deg, #ffffff 0%, #ffffff 100%)',
                                                backgroundClip: 'text',
                                                WebkitBackgroundClip: 'text',
                                                WebkitTextFillColor: 'transparent'
                                          }}
                                    >
                                          💎 Subscription Plans
                                    </Typography>
                                    <Typography
                                          variant="h6"
                                          sx={{
                                                color: '#666',
                                                fontSize: { xs: '0.95rem', sm: '1.1rem', md: '1.25rem' },
                                                mb: 3
                                          }}
                                    >
                                          Choose the perfect plan for your business
                                    </Typography>



                                    {/* Billing Cycle Toggle */}
                                    <Paper sx={{ display: 'inline-block', p: 1, bgcolor: '#03758c' }}>
                                          <FormControlLabel
                                                control={
                                                      <Switch
                                                            checked={billingCycle === 'yearly'}
                                                            onChange={(e) => setBillingCycle(e.target.checked ? 'yearly' : 'monthly')}
                                                            size="medium"
                                                      />
                                                }
                                                label={
                                                      <Stack direction="row" spacing={1} alignItems="center">
                                                            <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                                                  Monthly
                                                            </Typography>
                                                            <Chip
                                                                  icon={<OfferIcon />}
                                                                  label={billingCycle === 'yearly' ? 'Save 15%' : 'Monthly'}
                                                                  size="small"
                                                                  color={billingCycle === 'yearly' ? 'success' : 'default'}
                                                            />
                                                            <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                                                  Yearly
                                                            </Typography>
                                                      </Stack>
                                                }
                                          />
                                    </Paper>
                              </Box>






                              {/* Current Subscription Alert */}
                              {currentSubscription && (
                                    <Alert
                                          severity="info"
                                          sx={{ mb: 4 }}
                                          icon={<CheckIcon />}
                                    >
                                          You are currently subscribed to <strong>{currentSubscription.plan_name}</strong> plan
                                          {currentSubscription.subscription_end_date && (
                                                <>
                                                      {' '}until{' '}
                                                      <strong>
                                                            {new Date(currentSubscription.subscription_end_date).toLocaleDateString()}
                                                      </strong>
                                                </>
                                          )}
                                    </Alert>
                              )}

                              {/* Plans Grid */}
                              <Grid container spacing={{ xs: 2, sm: 3, md: 4 }}>
                                    {plans.map((plan, index) => (
                                          <Grid size={{xs:12,sm:6, md:4}}  key={plan.id}>
                                                <Card
                                                      sx={{
                                                            height: '100%',
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                            position: 'relative',
                                                            p: 3,
                                                            border: isCurrentPlan(plan.id) ? '3px solid #1976d2' : '1px solid #e0e0e0',
                                                            transition: 'all 0.3s ease',
                                                            transform: isCurrentPlan(plan.id) ? 'scale(1.02)' : 'scale(1)',
                                                            '&:hover': {
                                                                  boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
                                                                  transform: isCurrentPlan(plan.id) ? 'scale(1.02)' : 'scale(1.01)'
                                                            }
                                                      }}
                                                >
                                                      {/* Featured Badge */}
                                                      {index === plans.length - 1 && !isCurrentPlan(plan.id) && (
                                                            <Box
                                                                  sx={{
                                                                        position: 'absolute',
                                                                        top: -15,
                                                                        right: 20,
                                                                        bgcolor: '#ffd700',
                                                                        color: '#000',
                                                                        px: 2,
                                                                        py: 1.5,
                                                                        borderRadius: '20px',
                                                                        fontWeight: 700,
                                                                        fontSize: '0.85rem',
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        gap: 0.5
                                                                  }}
                                                            >
                                                                  <StarIcon fontSize="small" /> POPULAR
                                                            </Box>
                                                      )}

                                                      {/* Current Plan Badge */}
                                                      {isCurrentPlan(plan.id) && (
                                                            <Box
                                                                  sx={{
                                                                        position: 'absolute',
                                                                        top: -15,
                                                                        right: 20,
                                                                        bgcolor: '#4caf50',
                                                                        color: 'white',
                                                                        px: 2,
                                                                        py: 1.5,
                                                                        borderRadius: '20px',
                                                                        fontWeight: 700,
                                                                        fontSize: '0.85rem',
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        gap: 0.5
                                                                  }}
                                                            >
                                                                  <CheckIcon fontSize="small" /> CURRENT
                                                            </Box>
                                                      )}

                                                      <CardContent sx={{ pb: 0, flex: 1 }}>
                                                            {/* Plan Name */}
                                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                                                  {plan.name === 'Premium' && <BoltIcon sx={{ color: '#ff9800' }} />}
                                                                  <Typography
                                                                        variant="h5"
                                                                        sx={{
                                                                              fontWeight: 700,
                                                                              fontSize: { xs: '1.3rem', sm: '1.5rem', md: '1.7rem' }
                                                                        }}
                                                                  >
                                                                        {plan.name}
                                                                  </Typography>
                                                            </Box>

                                                            {/* Description */}
                                                            <Typography
                                                                  variant="body2"
                                                                  sx={{ color: '#999', mb: 2, minHeight: '40px' }}
                                                            >
                                                                  {plan.description || 'Professional features for your business'}
                                                            </Typography>



                                                            {/* Pricing */}
                                                            <Box sx={{ mb: 3, p: 0.5, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                                                                  <Stack direction="row" spacing={1} alignItems="baseline">
                                                                        <Typography
                                                                              variant="h6"
                                                                              sx={{
                                                                                    fontWeight: 600,
                                                                                    fontSize: { xs: '1.0rem', sm: '1.5rem', md: '2.0rem' },
                                                                                    color: '#1976d2'
                                                                              }}
                                                                        >
                                                                              KWD {calculatePrice(plan).toFixed(3)}
                                                                        </Typography>

                                                                        <Typography
                                                                              variant="body1"
                                                                              sx={{
                                                                                    color: '#999',
                                                                                    fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' }
                                                                              }}
                                                                        >
                                                                              per {billingCycle === 'yearly' ? 'year' : 'month'}
                                                                        </Typography>
                                                                  </Stack>

                                                                  {billingCycle === 'yearly' && (
                                                                        <Typography
                                                                              variant="caption"
                                                                              sx={{
                                                                                    color: '#4caf50',
                                                                                    display: 'block',
                                                                                    mt: 1,
                                                                                    fontWeight: 600,
                                                                                    fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.9rem' }
                                                                              }}
                                                                        >
                                                                              ✓ 15% discount (Save KWD{(getPlanMonthlyPrice(plan) * 12 * 0.15).toFixed(3)})
                                                                        </Typography>
                                                                  )}

                                                                  {billingCycle === 'yearly' && (
                                                                        <Typography
                                                                              variant="caption"
                                                                              sx={{
                                                                                    color: '#666',
                                                                                    display: 'block',
                                                                                    mt: 0.5,
                                                                                    fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.85rem' }
                                                                              }}
                                                                        >
                                                                              KWD {calculateMonthlyPrice(plan).toFixed(3)}/month billed yearly
                                                                        </Typography>
                                                                  )}
                                                            </Box>


                                                            <Divider sx={{ my: 2 }} />




                                                            {/* Features List */}
                                                            <List dense sx={{ mb: 2 }}>
                                                                  <ListItem disablePadding sx={{ mb: 1 }}>
                                                                        <ListItemIcon sx={{ minWidth: 32 }}>
                                                                              <CheckIcon fontSize="small" sx={{ color: '#4caf50', fontWeight: 700 }} />
                                                                        </ListItemIcon>
                                                                        <ListItemText
                                                                              primary={
                                                                                    <Typography variant="body2" sx={{ fontSize: { xs: '0.85rem', sm: '0.9rem', md: '0.95rem' } }}>
                                                                                          <strong>{plan.job_posts_limit}</strong> Job Posts {plan.job_posts_limit === -1 ? '(Unlimited)' : 'per Month'}
                                                                                    </Typography>
                                                                              }
                                                                        />
                                                                  </ListItem>

                                                                  <ListItem disablePadding sx={{ mb: 1 }}>
                                                                        <ListItemIcon sx={{ minWidth: 32 }}>
                                                                              <CheckIcon fontSize="small" sx={{ color: '#4caf50', fontWeight: 700 }} />
                                                                        </ListItemIcon>
                                                                        <ListItemText
                                                                              primary={
                                                                                    <Typography variant="body2" sx={{ fontSize: { xs: '0.85rem', sm: '0.9rem', md: '0.95rem' } }}>
                                                                                          <strong>{plan.featured_jobs_limit}</strong> Featured Jobs
                                                                                    </Typography>
                                                                              }
                                                                        />
                                                                  </ListItem>

                                                                  <ListItem disablePadding sx={{ mb: 1 }}>
                                                                        <ListItemIcon sx={{ minWidth: 32 }}>
                                                                              {plan.priority_support ? <CheckIcon fontSize="small" sx={{ color: '#4caf50', fontWeight: 700 }} /> : <CloseIcon fontSize="small" sx={{ color: '#ccc' }} />}
                                                                        </ListItemIcon>
                                                                        <ListItemText
                                                                              primary={
                                                                                    <Typography variant="body2" sx={{ fontSize: { xs: '0.85rem', sm: '0.9rem', md: '0.95rem' }, color: plan.priority_support ? '#333' : '#999' }}>
                                                                                          {plan.priority_support ? '24/7 Priority Support' : 'Email Support'}
                                                                                    </Typography>
                                                                              }
                                                                        />
                                                                  </ListItem>

                                                                  <ListItem disablePadding sx={{ mb: 1 }}>
                                                                        <ListItemIcon sx={{ minWidth: 32 }}>
                                                                              {plan.analytics ? <CheckIcon fontSize="small" sx={{ color: '#4caf50', fontWeight: 700 }} /> : <CloseIcon fontSize="small" sx={{ color: '#ccc' }} />}
                                                                        </ListItemIcon>
                                                                        <ListItemText
                                                                              primary={
                                                                                    <Typography variant="body2" sx={{ fontSize: { xs: '0.85rem', sm: '0.9rem', md: '0.95rem' }, color: plan.analytics ? '#333' : '#999' }}>
                                                                                          Advanced Analytics
                                                                                    </Typography>
                                                                              }
                                                                        />
                                                                  </ListItem>

                                                                  <ListItem disablePadding>
                                                                        <ListItemIcon sx={{ minWidth: 32 }}>
                                                                              <CheckIcon fontSize="small" sx={{ color: '#4caf50', fontWeight: 700 }} />
                                                                        </ListItemIcon>
                                                                        <ListItemText
                                                                              primary={
                                                                                    <Typography variant="body2" sx={{ fontSize: { xs: '0.85rem', sm: '0.9rem', md: '0.95rem' } }}>
                                                                                          Company Profile
                                                                                    </Typography>
                                                                              }
                                                                        />
                                                                  </ListItem>
                                                            </List>

                                                      </CardContent>

                                                      <Divider />




                                                      {/* Action Buttons */}
                                                      <CardActions sx={{ p: 2, gap: 1, flexDirection: 'column' }}>
                                                            {isCurrentPlan(plan.id) ? (
                                                                  <Button fullWidth variant="outlined" disabled sx={{ py: { xs: 1, sm: 1.2 }, fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1rem' } }}>
                                                                        ✓ Current Plan
                                                                  </Button>
                                                            ) : (
                                                                  <>
                                                                        <Button
                                                                              fullWidth
                                                                              variant="contained"
                                                                              color={isUpgrade(plan.id) ? 'success' : 'primary'}
                                                                              onClick={() => handleSubscribe(plan)}
                                                                              startIcon={isUpgrade(plan.id) ? <TrendingUpIcon /> : isDowngrade(plan.id) ? <ArrowBackIcon /> : null}
                                                                              sx={{ py: { xs: 1, sm: 1.2 }, fontSize: { xs: '0.85rem', sm: '0.95rem', md: '1rem' }, fontWeight: 600 }}
                                                                        >
                                                                              {isUpgrade(plan.id) ? 'Upgrade Now' : isDowngrade(plan.id) ? 'Switch Plan' : 'Subscribe Now'}
                                                                        </Button>

                                                                        {isDowngrade(plan.id) && (
                                                                              <Typography variant="caption" sx={{ color: '#ff9800', fontSize: { xs: '0.7rem', sm: '0.75rem', md: '0.8rem' }, textAlign: 'center' }}>
                                                                                    Downgrading may affect your current features
                                                                              </Typography>
                                                                        )}
                                                                  </>
                                                            )}

                                                            {user?.user_type === 'jobseeker' && (
                                                                  <Alert severity="info" sx={{ width: '100%', py: 1 }}>
                                                                        <Typography variant="caption" sx={{ fontSize: { xs: '0.7rem', sm: '0.75rem', md: '0.8rem' } }}>
                                                                              Only employers can subscribe to plans
                                                                        </Typography>
                                                                  </Alert>
                                                            )}
                                                      </CardActions>
                                                </Card>
                                          </Grid>
                                    ))}
                              </Grid>

                              {/* FAQ Section */}
                              <Box sx={{ mt: { xs: 4, sm: 6, md: 8 } }}>
                                    <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, fontSize: { xs: '1.3rem', sm: '1.5rem', md: '1.7rem' } }}>
                                          ❓ Frequently Asked Questions
                                    </Typography>

                                    <Grid container spacing={3}>
                                          <Grid item xs={12} sm={6}>
                                                <Card>
                                                      <CardContent>
                                                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: '0.95rem', sm: '1.05rem', md: '1.15rem' } }}>
                                                                  Can I change plans anytime?
                                                            </Typography>
                                                            <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.85rem', sm: '0.9rem', md: '0.95rem' } }}>
                                                                  Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.
                                                            </Typography>
                                                      </CardContent>
                                                </Card>
                                          </Grid>

                                          <Grid item xs={12} sm={6}>
                                                <Card>
                                                      <CardContent>
                                                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: '0.95rem', sm: '1.05rem', md: '1.15rem' } }}>
                                                                  Do you offer refunds?
                                                            </Typography>
                                                            <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.85rem', sm: '0.9rem', md: '0.95rem' } }}>
                                                                  Yes, we offer full refunds within 7 days of purchase if you're not satisfied.
                                                            </Typography>
                                                      </CardContent>
                                                </Card>
                                          </Grid>
                                    </Grid>
                              </Box>

                              {/* Call to Action */}
                              <Box sx={{ mt: { xs: 4, sm: 6, md: 8 }, textAlign: 'center' }}>
                                    <Card sx={{ p: { xs: 2, sm: 3, md: 4 }, bgcolor: '#f5f5f5' }}>
                                          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.2rem', sm: '1.4rem', md: '1.6rem' } }}>
                                                🚀 Ready to grow your business?
                                          </Typography>
                                          <Typography variant="body1" sx={{ color: '#666', mb: 3, fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' } }}>
                                                Choose a plan above and start posting jobs today via MyFatoorah secure payments
                                          </Typography>
                                    </Card>
                              </Box>
                        </Container>
                  </Box>
            </>
      );
}


