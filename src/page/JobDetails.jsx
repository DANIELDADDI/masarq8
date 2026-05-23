// src/page/JobDetails.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Box, Typography, Grid, Card, CardContent, Button, Chip, TextField, Stack, Divider, } from "@mui/material";
import { getJobById } from "../api/jobs.js";
// import ApplyJobModal from './components/ApplyJobModal';
import ApplyJobModal from '../components/ApplyJobModal'

export default function JobDetails() {
      const { id } = useParams();
      const [job, setJob] = useState(null);
      const [applyOpen, setApplyOpen] = useState(false)

      useEffect(() => {
            const fetchJob = async () => {
                  try {
                        const jobData = await getJobById(id);
                        setJob(jobData);
                  } catch (error) {
                        console.error("Error fetching job:", error);
                  }
            };
            fetchJob();
      }, [id]);

      if (!job) return <Typography>Loading job details...</Typography>;

      return (
            <Box>
                  {/* <ApplyJobModal
                        open={applyOpen}
                        job={jobDetails}
                        onClose={() => setApplyOpen(false)}
                        onSuccess={() => {
                              showSuccess('Application submitted!');
                        }}
                  /> */}

                  <Box sx={{ p: { xs: 2, md: 4 } }}>
                        {/* Header */}
                        <Grid container spacing={3}>
                              <Grid size={{ xs: 12, md: 6 }} >
                                    <Typography
                                          variant="h4"
                                          sx={{
                                                fontWeight: 700,
                                                fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
                                          }}
                                    >
                                          {job.title}
                                    </Typography>
                                    <Typography
                                          variant="subtitle1"
                                          sx={{ color: "text.secondary", mb: 2 }}
                                    >
                                          {job.company_name}
                                    </Typography>
                              </Grid>


                              <Grid size={{ xs: 12, md: 6 }} sx={{ textAlign: { xs: "left", md: "right" } }}>
                                    {/* <Button variant="contained" color="success" sx={{ mt: { xs: 2, md: 0 } }}>
                                    Apply Job
                              </Button> */}
                                    <Button onClick={() => setApplyOpen(true)}>Apply Now</Button>
                              </Grid>


                        </Grid>

                        <Divider sx={{ my: 3 }} />

                        {/* Main Content */}
                        <Grid container spacing={4}>
                              {/* Left Column */}
                              <Grid size={{ xs: 12, md: 8 }}>
                                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                                          Job Description
                                    </Typography>
                                    <Typography variant="body1" sx={{ mb: 3 }}>
                                          {job.description}
                                    </Typography>

                                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                                          Key Responsibilities
                                    </Typography>
                                    <ul>
                                          {job.requirements?.split("\n").map((req, idx) => (
                                                <li key={idx}>
                                                      <Typography variant="body2">{req}</Typography>
                                                </li>
                                          ))}
                                    </ul>

                                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                                          Professional Skills
                                    </Typography>
                                    <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 3 }}>
                                          {job.skills_required?.map((skill, idx) => (
                                                <Chip key={idx} label={skill} variant="outlined" />
                                          ))}
                                    </Stack>

                                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                                          Tags
                                    </Typography>
                                    <Stack direction="row" spacing={1} flexWrap="wrap">
                                          <Chip label={job.job_type} />
                                          <Chip label={job.category_name} />
                                          <Chip label={job.location} />
                                    </Stack>
                              </Grid>

                              {/* Right Column (Overview + Contact Form) */}
                              <Grid size={{ xs: 12, md: 4 }} >
                                    <Card sx={{ mb: 3 }}>
                                          <CardContent>
                                                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                                                      Job Overview
                                                </Typography>
                                                <Typography variant="body2">Category: {job.category_name}</Typography>
                                                <Typography variant="body2">Type: {job.job_type}</Typography>
                                                <Typography variant="body2">
                                                      Salary: {job.salary_min} – {job.salary_max} {job.currency}
                                                </Typography>
                                                <Typography variant="body2">Location: {job.location}</Typography>
                                                <Typography variant="body2">Experience: {job.experience_level}</Typography>
                                          </CardContent>
                                    </Card>

                                    <Card>
                                          <CardContent>
                                                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                                                      Send Us Message
                                                </Typography>
                                                <Stack spacing={2}>
                                                      <TextField label="Name" fullWidth />
                                                      <TextField label="Email Address" fullWidth />
                                                      <TextField label="Phone Number" fullWidth />
                                                      <TextField label="Message" fullWidth multiline rows={3} />
                                                      <Button variant="contained" color="primary">
                                                            Send Message
                                                      </Button>
                                                </Stack>
                                          </CardContent>
                                    </Card>
                              </Grid>
                        </Grid>
                  </Box>
            </Box>
      );
}
