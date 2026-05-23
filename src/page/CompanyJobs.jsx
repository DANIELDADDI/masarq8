// src/pages/CompanyJobs.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Grid, Card, CardContent, Typography, Chip, Button, Box } from "@mui/material";

function CompanyJobs() {
      const { companyId } = useParams();
      const [jobs, setJobs] = useState([]);
      const [loading, setLoading] = useState(true);

      useEffect(() => {
            const fetchJobs = async () => {
                  try {
                        const response = await axios.get(`http://localhost:5000/api/v1/jobs/${companyId}`);
                        console.log("the response for id: ");
                        console.log(response);
                        const jobsListTopCompany = response?.data?.data;
                        console.log('List of company job offers',jobsListTopCompany);
                        setJobs(jobsListTopCompany)
                        // if(Array.isArray(jobsListTopCompany)){
                        //       setJobs(jobsListTopCompany);
                        // }else{
                        //       setJobs([]);
                        // }
                  } catch (error) {
                        console.error("Error fetching jobs:", error);
                  }
            };
            fetchJobs();
      }, [companyId]);

      console.log("job list:");
      console.log(jobs);

      if (loading) {
            return <Typography>Loading Featured jobs Posted By {jobs.company_name}...</Typography>;
      }

      if (jobs.length === 0) {
            return <Typography>No jobs available for this company.</Typography>;
      }

      return (
            <Box sx={{ p: { xs: 2, md: 4 } }}>
                  <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
                        Company Job Offers
                  </Typography>
                  <Grid container spacing={3}>
                        {jobs.map((job) => (
                              <Grid size={{xs: 12, sm: 6, md:4}}  key={job.id}>
                                    <Card>
                                          <CardContent>
                                                <Typography variant="h6">{job.title}</Typography>
                                                <Typography variant="body2" color="text.secondary">{job.description}</Typography>
                                                <Box sx={{ mt: 2 }}>
                                                      <Chip label={job.job_type} size="small" sx={{ mr: 1 }} />
                                                      <Chip label={job.experience_level} size="small" />
                                                </Box>
                                                <Typography sx={{ mt: 1, color: "primary.main", fontWeight: 500 }}>
                                                      {`${Number(job.salary_min).toLocaleString()} – ${Number(job.salary_max).toLocaleString()} ${job.currency}`}
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">{job.location}</Typography>
                                                <Button variant="outlined" fullWidth sx={{ mt: 2 }}>
                                                      Job Details
                                                </Button>
                                          </CardContent>
                                    </Card>
                              </Grid>
                        ))}
                  </Grid>
            </Box>
      );
}

export default CompanyJobs;
