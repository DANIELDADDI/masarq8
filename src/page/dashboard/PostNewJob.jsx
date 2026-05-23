// src/page/PostNewJob.jsx
import { useState } from "react";
import {Box, Typography, TextField, Button, Grid, MenuItem, Stack} from "@mui/material";

export default function PostNewJob() {
      const [form, setForm] = useState({
            title: "",
            description: "",
            category: "",
            jobType: "",
            location: "",
            salaryMin: "",
            salaryMax: "",
            currency: "KWD",
      });

      const handleChange = (e) => {
            setForm({ ...form, [e.target.name]: e.target.value });
      };

      const handleSubmit = () => {
            console.log("Submitting job:", form);
            // Call jobsApi.createJob(form)
      };

      return (
            <Box sx={{ p: { xs: 2, md: 4 } }}>
                  <Typography
                        variant="h4"
                        sx={{ fontWeight: 700, mb: 3, fontSize: { xs: "1.5rem", md: "2rem" } }}
                  >
                        Post a New Job
                  </Typography>

                  <Grid container spacing={3}>
                        <Grid size={{xs:12, md:6}} >
                              <TextField label="Job Title" name="title" fullWidth onChange={handleChange} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                              <TextField label="Category" name="category" fullWidth onChange={handleChange} />
                        </Grid>
                        <Grid size={{xs:12, md:6}}>
                              <TextField label="Job Type" name="jobType" select fullWidth onChange={handleChange}>
                                    <MenuItem value="Full Time">Full Time</MenuItem>
                                    <MenuItem value="Part Time">Part Time</MenuItem>
                                    <MenuItem value="Contract">Contract</MenuItem>
                              </TextField>
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                              <TextField label="Location" name="location" fullWidth onChange={handleChange} />
                        </Grid>
                        <Grid size={{xs:12, md:6}}>
                              <TextField label="Salary Min" name="salaryMin" fullWidth onChange={handleChange} />
                        </Grid>
                        <Grid size={{xs:12, md:6}}>
                              <TextField label="Salary Max" name="salaryMax" fullWidth onChange={handleChange} />
                        </Grid>
                        <Grid size={{ xs: 12, }}>
                              <TextField
                                    label="Job Description"
                                    name="description"
                                    fullWidth
                                    multiline
                                    rows={4}
                                    onChange={handleChange}
                              />
                        </Grid>
                  </Grid>

                  <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                        <Button variant="contained" onClick={handleSubmit}>Submit</Button>
                        <Button variant="outlined">Cancel</Button>
                  </Stack>
            </Box>
      );
}
