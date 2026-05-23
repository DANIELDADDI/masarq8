// import { useEffect, useState } from "react";
// import {Box,Grid,Card,CardContent,Typography,Button,Switch,FormControlLabel,List,ListItem,} from "@mui/material";
// import { getSubscriptionPlans } from "../api/subscriptionApi.js";
// import { useNavigate } from 'react-router-dom';


// export default function SubscriptionPlans() {
//       const navigate = useNavigate()
//       const [plans, setPlans] = useState([]);
//       const [isYearly, setIsYearly] = useState(false);

//       useEffect(() => {
//             const fetchPlans = async () => {
//                   try {
//                         const plansData = await getSubscriptionPlans();
//                         setPlans(plansData);
//                   } catch (error) {
//                         console.error("Error fetching subscription plans:", error);
//                   }
//             };
//             fetchPlans();
//       }, []);

//       return (
//             <Box sx={{ p: { xs: 2, md: 4 } }}>
//                   <Box sx={{ textAlign: "center", mb: 4 }}>
//                         <Typography
//                               variant="h4"
//                               sx={{
//                                     fontWeight: 700,
//                                     fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
//                               }}
//                         >
//                               Choose Your Plan
//                         </Typography>
//                         <FormControlLabel
//                               control={
//                                     <Switch
//                                           checked={isYearly}
//                                           onChange={() => setIsYearly(!isYearly)}
//                                           color="primary"
//                                     />
//                               }
//                               label={isYearly ? "Yearly Billing" : "Monthly Billing"}
//                               sx={{ mt: 2 }}
//                         />
//                   </Box>

//                   <Grid container spacing={3}>
//                         {plans.map((plan) => (
//                               <Grid size={{xs:12, sm:6, md:4}}  key={plan.id}>
//                                     <Card
//                                           sx={{
//                                                 height: "100%",
//                                                 border: "2px solid",
//                                                 borderColor:
//                                                       plan.name === "Premium"
//                                                             ? "dodgerblue"
//                                                             : plan.name === "Standard"
//                                                                   ? "deeppink"
//                                                                   : "orange",
//                                                 transition: "0.3s",
//                                                 "&:hover": {
//                                                       boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
//                                                       transform: "translateY(-4px)",
//                                                 },
//                                           }}
//                                     >
//                                           <CardContent sx={{ textAlign: "center" }}>
//                                                 <Typography
//                                                       variant="h5"
//                                                       sx={{
//                                                             fontWeight: 600,
//                                                             mb: 1,
//                                                             fontSize: { xs: "1.2rem", sm: "1.5rem", md: "1.8rem" },
//                                                       }}
//                                                 >
//                                                       {plan.name}
//                                                 </Typography>
//                                                 <Typography
//                                                       variant="h4"
//                                                       sx={{
//                                                             fontWeight: 700,
//                                                             mb: 2,
//                                                             fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
//                                                       }}
//                                                 >
//                                                       ${isYearly ? plan.price_yearly : plan.price_monthly}
//                                                 </Typography>

//                                                 <List dense>
//                                                       {plan.features?.map((feature, idx) => (
//                                                             <ListItem
//                                                                   key={idx}
//                                                                   sx={{
//                                                                         justifyContent: "center",
//                                                                         fontSize: { xs: "0.8rem", sm: "0.9rem", md: "1rem" },
//                                                                   }}
//                                                             >
//                                                                   {feature}
//                                                             </ListItem>
//                                                       ))}
//                                                 </List>
//                                                 <Button
//                                                       variant="contained"
//                                                       fullWidth
//                                                       onClick={() => navigate(`/payment-checkout?planId=${plan.id}&cycle=monthly`)}
//                                                       sx={{
//                                                             mt: 2,
//                                                             backgroundColor:
//                                                                   plan.name === "Premium"
//                                                                         ? "dodgerblue"
//                                                                         : plan.name === "Standard"
//                                                                               ? "deeppink"
//                                                                               : "orange",
//                                                             "&:hover": {
//                                                                   opacity: 0.85,
//                                                             },
//                                                       }}
//                                                 >
//                                                       BUY
//                                                 </Button>
//                                           </CardContent>
//                                     </Card>
//                               </Grid>
//                         ))}
//                   </Grid>
//             </Box>
//       );
// }



import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Container, Grid, Card, CardContent, CardActions, Typography, Button, Stack, Chip, CircularProgress, Alert, List, ListItem, ListItemIcon, ListItemText, Switch, FormControlLabel, Divider, Paper } from '@mui/material';
import { Check as CheckIcon, Close as CloseIcon, Bolt as BoltIcon, Star as StarIcon, TrendingUp as TrendingUpIcon, ArrowBack as ArrowBackIcon, LocalOffer as OfferIcon } from '@mui/icons-material';

import subscriptionApi from '../apiClaude/subscriptionApi';
import authApi from '../apiClaude/authApi';
import useToast from '../components/Toast.jsx';

export default function SubscriptionPlans() {
      const navigate = useNavigate();
      const { showSuccess, showError, ToastComponent } = useToast();

      const user = authApi.getStoredUser();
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
      }, [user, navigate]);

      const fetchPlans = async () => {
            try {
                  setLoading(true);
                  const data = await subscriptionApi.getSubscriptionPlans();
                  setPlans(data.data || []);
            } catch (error) {
                  showError(error.message || 'Failed to fetch plans');
            } finally {
                  setLoading(false);
            }
      };

      const fetchCurrentSubscription = async () => {
            try {
                  const data = await subscriptionApi.getMySubscription();
                  setCurrentSubscription(data.data);
            } catch (error) {
                  console.error('No active subscription');
            }
      };

      const calculatePrice = (plan) => {
            if (billingCycle === 'yearly') {
                  return plan.price * 12 * 0.85; // 15% discount for yearly
            }
            return plan.price;
      };

      const calculateMonthlyPrice = (plan) => {
            if (billingCycle === 'yearly') {
                  const yearlyPrice = plan.price * 12 * 0.85;
                  return yearlyPrice / 12;
            }
            return plan.price;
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
            <Box>
                  <ToastComponent />
                  <Box sx={{ backgroundColor: '#f5f5f5', minHeight: '100vh', py: { xs: 3, sm: 4, md: 6 } }}>
                        <Container maxWidth="lg">
                              {/* Header */}
                              <Box sx={{ mb: { xs: 3, sm: 4, md: 6 }, textAlign: 'center' }}>
                                    <Typography
                                          variant="h3"
                                          sx={{
                                                fontWeight: 700,
                                                fontSize: { xs: '1.8rem', sm: '2.2rem', md: '2.8rem' },
                                                mb: 2,
                                                background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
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
                                    <Paper sx={{ display: 'inline-block', p: 1, bgcolor: 'white' }}>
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
                                          <Grid item xs={12} sm={6} md={4} key={plan.id}>
                                                <Card
                                                      sx={{
                                                            height: '100%',
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                            position: 'relative',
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
                                                                        py: 0.5,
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
                                                                        py: 0.5,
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
                                                            <Box sx={{ mb: 3, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                                                                  <Stack direction="row" spacing={1} alignItems="baseline">
                                                                        <Typography
                                                                              variant="h4"
                                                                              sx={{
                                                                                    fontWeight: 700,
                                                                                    fontSize: { xs: '1.8rem', sm: '2.2rem', md: '2.5rem' },
                                                                                    color: '#1976d2'
                                                                              }}
                                                                        >
                                                                              KWD {calculatePrice(plan).toFixed(3)}
                                                                        </Typography>
                                                                        <Typography
                                                                              variant="body2"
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
                                                                              ✓ 15% discount (Save KWD{(plan.price * 12 * 0.15).toFixed(3)})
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
            </Box>
      );
}