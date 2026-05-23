
// const plans = [
//       {
//             name: "Basic",
//             monthly: 14,
//             yearly: 140,
//             color: "orange",
//             features: [
//                   "Dashboard",
//                   "Job Posting",
//                   "Applicant Tracking System (ATS)",
//                   "Candidate Sourcing",
//                   "Communication",
//                   "UI Style"
//             ],
//       },
//       {
//             name: "Standard",
//             monthly: 49,
//             yearly: 490,
//             color: "deeppink",
//             features: [
//                   "Dashboard",
//                   "Job Posting",
//                   "Advanced ATS",
//                   "Collaboration ",
//                   "UI Style",
//             ],
//       },
//       {
//             name: "Premium",
//             monthly: 98,
//             yearly: 980,
//             color: "dodgerblue",
//             features: [
//                   "Dashboard",
//                   "Employer Branding",
//                   "AI-Powered Matching",
//                   "System Integrations ",
//                   "Candidate Sourcing",
//                   "UI Style",
//             ],
//       },
// ];

// src/page/SubscriptionPlans.jsx
import { useEffect, useState } from "react";
import {Box,Grid,Card,CardContent,Typography,Button,Switch,FormControlLabel,List,ListItem,} from "@mui/material";
import { getSubscriptionPlans } from "../api/subscriptionApi.js";

export default function SubscriptionPlans() {
      const [plans, setPlans] = useState([]);
      const [isYearly, setIsYearly] = useState(false);

      useEffect(() => {
            const fetchPlans = async () => {
                  try {
                        const plansData = await getSubscriptionPlans();
                        setPlans(plansData);
                  } catch (error) {
                        console.error("Error fetching subscription plans:", error);
                  }
            };
            fetchPlans();
      }, []);

      return (
            <Box sx={{ p: { xs: 2, md: 4 } }}>
                  <Box sx={{ textAlign: "center", mb: 4 }}>
                        <Typography
                              variant="h4"
                              sx={{
                                    fontWeight: 700,
                                    fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
                              }}
                        >
                              Choose Your Plan
                        </Typography>
                        <FormControlLabel
                              control={
                                    <Switch
                                          checked={isYearly}
                                          onChange={() => setIsYearly(!isYearly)}
                                          color="primary"
                                    />
                              }
                              label={isYearly ? "Yearly Billing" : "Monthly Billing"}
                              sx={{ mt: 2 }}
                        />
                  </Box>

                  <Grid container spacing={3}>
                        {plans.map((plan) => (
                              <Grid size={{xs:12, sm:6, md:4}}  key={plan.id}>
                                    <Card
                                          sx={{
                                                height: "100%",
                                                border: "2px solid",
                                                borderColor:
                                                      plan.name === "Premium"
                                                            ? "dodgerblue"
                                                            : plan.name === "Standard"
                                                                  ? "deeppink"
                                                                  : "orange",
                                                transition: "0.3s",
                                                "&:hover": {
                                                      boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
                                                      transform: "translateY(-4px)",
                                                },
                                          }}
                                    >
                                          <CardContent sx={{ textAlign: "center" }}>
                                                <Typography
                                                      variant="h5"
                                                      sx={{
                                                            fontWeight: 600,
                                                            mb: 1,
                                                            fontSize: { xs: "1.2rem", sm: "1.5rem", md: "1.8rem" },
                                                      }}
                                                >
                                                      {plan.name}
                                                </Typography>
                                                <Typography
                                                      variant="h4"
                                                      sx={{
                                                            fontWeight: 700,
                                                            mb: 2,
                                                            fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
                                                      }}
                                                >
                                                      ${isYearly ? plan.price_yearly : plan.price_monthly}
                                                </Typography>

                                                <List dense>
                                                      {plan.features?.map((feature, idx) => (
                                                            <ListItem
                                                                  key={idx}
                                                                  sx={{
                                                                        justifyContent: "center",
                                                                        fontSize: { xs: "0.8rem", sm: "0.9rem", md: "1rem" },
                                                                  }}
                                                            >
                                                                  {feature}
                                                            </ListItem>
                                                      ))}
                                                </List>

                                                <Button
                                                      variant="contained"
                                                      fullWidth
                                                      sx={{
                                                            mt: 2,
                                                            backgroundColor:
                                                                  plan.name === "Premium"
                                                                        ? "dodgerblue"
                                                                        : plan.name === "Standard"
                                                                              ? "deeppink"
                                                                              : "orange",
                                                            "&:hover": {
                                                                  opacity: 0.85,
                                                            },
                                                      }}
                                                >
                                                      BUY
                                                </Button>
                                          </CardContent>
                                    </Card>
                              </Grid>
                        ))}
                  </Grid>
            </Box>
      );
}
