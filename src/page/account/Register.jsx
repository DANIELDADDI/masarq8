// src/page/Register.jsx
import { useState } from "react";
import {
      Box, Typography, TextField, Button, Checkbox, FormControlLabel,
      Grid, Link, Stack
} from "@mui/material";

export default function Register() {
      const [form, setForm] = useState({});

      return (
            <Grid container sx={{ minHeight: "100vh" }}>
                  <Grid size={{xs:12, md: 6}}  sx={{ bgcolor: "#f5f5f5" }}>
                        {/* Illustration */}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }} sx={{ p: { xs: 3, md: 6 } }}>
                        <Typography
                              variant="h4"
                              sx={{ fontWeight: 700, mb: 2, fontSize: { xs: "1.5rem", md: "2rem" } }}
                        >
                              Sign up
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 3 }}>
                              Let’s get you all set up so you can access your account.
                        </Typography>

                        <Stack spacing={2}>
                              <TextField label="First Name" fullWidth />
                              <TextField label="Last Name" fullWidth />
                              <TextField label="Email" fullWidth />
                              <TextField label="Phone Number" fullWidth />
                              <TextField label="Password" type="password" fullWidth />
                              <TextField label="Confirm Password" type="password" fullWidth />
                              <FormControlLabel
                                    control={<Checkbox />}
                                    label="I agree to all the Terms and Privacy Policies"
                              />
                              <Button variant="contained" fullWidth>Create account</Button>
                              <Typography variant="body2" sx={{ mt: 2 }}>
                                    Already have an account? <Link href="/login">Login</Link>
                              </Typography>
                        </Stack>
                  </Grid>
            </Grid>
      );
}
