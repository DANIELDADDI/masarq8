// src/page/CompanyProfile.jsx
import { useState } from "react";
import {Box, Typography, TextField, Button, Grid, Stack} from "@mui/material";

export default function CompanyProfile() {
      const [profile, setProfile] = useState({
            companyName: "",
            logoUrl: "",
            description: "",
            website: "",
            location: "",
      });

      const handleChange = (e) => {
            setProfile({ ...profile, [e.target.name]: e.target.value });
      };

      const handleSave = () => {
            console.log("Saving company profile:", profile);
            // Call companyApi.updateProfile(profile)
      };

      return (
            <Box sx={{ p: { xs: 2, md: 4 } }}>
                  <Typography
                        variant="h4"
                        sx={{ fontWeight: 700, mb: 3, fontSize: { xs: "1.5rem", md: "2rem" } }}
                  >
                        Edit Company Profile
                  </Typography>

                  <Grid container spacing={3}>
                        <Grid size={{xs:12, md:6}} >
                              <TextField label="Company Name" name="companyName" fullWidth onChange={handleChange} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                              <TextField label="Logo URL" name="logoUrl" fullWidth onChange={handleChange} />
                        </Grid>
                        <Grid size={{ xs: 12, }}>
                              <TextField
                                    label="Company Description"
                                    name="description"
                                    fullWidth
                                    multiline
                                    rows={4}
                                    onChange={handleChange}
                              />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                              <TextField label="Website" name="website" fullWidth onChange={handleChange} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                              <TextField label="Location" name="location" fullWidth onChange={handleChange} />
                        </Grid>
                  </Grid>

                  <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                        <Button variant="contained" onClick={handleSave}>Save</Button>
                        <Button variant="outlined">Cancel</Button>
                  </Stack>
            </Box>
      );
}
