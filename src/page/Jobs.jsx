// src/page/Jobs.jsx
import { useEffect, useState } from "react";
import { Box, Typography, Grid, Card, CardContent, Chip, Button, useTheme , useMediaQuery} from "@mui/material";
import { getPublishedJobs } from "../api/jobs.js";
import { useNavigate } from "react-router-dom";


const planOrder = ["Premium", "Standard", "Basic", "Free"];

export default function Jobs() {
      const [jobs, setJobs] = useState([]);
      const navigate = useNavigate();

      useEffect(() => {
            const fetchJobs = async () => {
                  try {
                        const jobsArray = await getPublishedJobs();
                        setJobs(jobsArray);
                  } catch (error) {
                        console.error("Error fetching jobs:", error);
                  }
            };
            fetchJobs();
      }, []);

      // Group jobs by subscription plan
      const groupedJobs = jobs.reduce((acc, job) => {
            const plan = job.plan_name || "Free";
            if (!acc[plan]) acc[plan] = [];
            acc[plan].push(job);
            return acc;
      }, {});

      const theme = useTheme();
      const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
      const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));
      const isLaptop = useMediaQuery(theme.breakpoints.up("md"));
      // const navigate = useNavigate();

      const getFontSize = (mobileSize, tabletSize, laptopSize) => {
            if (isMobile) return mobileSize;
            if (isTablet) return tabletSize;
            if (isLaptop) return laptopSize;
            return laptopSize;
      };






      return (
            <Box sx={{ p: { xs: 2, md: 4 } }}>
                  <Typography
                        variant="h4"
                        sx={{ mb: 3, fontWeight: 700, fontSize: getFontSize("1.5rem", "2rem", "2.5rem"), }}
                  >
                        Available Jobs
                  </Typography>

                  {planOrder.map((plan) =>
                        groupedJobs[plan] ? (
                              <Box key={plan} sx={{ mb: 5 }}>
                                    <Typography
                                          variant="h5"
                                          sx={{ mb: 2, fontWeight: 600, color: "primary.main", fontSize: getFontSize("1.5rem", "2rem", "2.5rem"), }}
                                    >
                                          {plan} Subscribers
                                    </Typography>
                                    <Grid container spacing={3}>
                                          {groupedJobs[plan].map((job) => (
                                                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={job.id}>
                                                      <Card
                                                            sx={{
                                                                  height: "100%",
                                                                  border: "1px solid #ddd",
                                                                  transition: "0.3s",
                                                                  "&:hover": {
                                                                        boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
                                                                        borderColor: "primary.main",
                                                                  },
                                                            }}
                                                      >
                                                            <CardContent>
                                                                  <Typography variant="h6" sx={{ fontWeight: 600, fontSize: getFontSize("1.2rem", "1.4rem", "1.4rem"), }}>
                                                                        {job.title}
                                                                  </Typography>
                                                                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontSize: getFontSize("0.8rem", "0.8rem", "0.8rem"), }}>
                                                                        {job.company_name}
                                                                  </Typography>
                                                                  <Box sx={{ mb: 2 }}>
                                                                        <Chip label={job.job_type} size="small" sx={{ mr: 1, fontSize: getFontSize("0.5rem", "0.6rem", "0.6rem"), }} />
                                                                        <Chip label={job.experience_level} size="small" sx={{ mr: 1, fontSize: getFontSize("0.5rem", "0.6rem", "0.6rem"), }} />
                                                                  </Box>
                                                                  <Typography
                                                                        variant="body2"
                                                                        sx={{ color: "primary.main", fontWeight: 500, fontSize: getFontSize("0.5rem", "0.8rem", "0.8rem"), }}
                                                                  >
                                                                        {`${Number(job.salary_min).toLocaleString()} – ${Number(job.salary_max).toLocaleString()} ${job.currency}`}
                                                                  </Typography>
                                                                  <Typography variant="body2" color="text.secondary">
                                                                        {job.location}
                                                                  </Typography>
                                                                  <Button
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        sx={{ mt: 2 }}
                                                                        onClick={() => navigate(`/jobDetails/${job.id}`)}
                                                                  >
                                                                        Job Details
                                                                  </Button>
                                                            </CardContent>
                                                      </Card>
                                                </Grid>
                                          ))}
                                    </Grid>
                              </Box>
                        ) : null
                  )}
            </Box>
      );
}
