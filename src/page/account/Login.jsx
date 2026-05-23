// src/page/Login.jsx
import { useState } from "react";
import {Box, Typography, TextField, Button, Checkbox, FormControlLabel, Grid, Link, Stack} from "@mui/material";

export default function Login() {
      const [form, setForm] = useState({ email: "", password: "", remember: false });

      return (
            <Grid container sx={{ minHeight: "100vh" }}>
                  {/* Left side form */}
                  <Grid size={{xs:12, md:6}}  sx={{ p: { xs: 3, md: 6 } }}>
                        <Typography
                              variant="h4"
                              sx={{ fontWeight: 700, mb: 2, fontSize: { xs: "1.5rem", md: "2rem" } }}
                        >
                              Login
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 3 }}>
                              Login to access your account.
                        </Typography>

                        <Stack spacing={2}>
                              <TextField label="Email" fullWidth />
                              <TextField label="Password" type="password" fullWidth />
                              <FormControlLabel
                                    control={<Checkbox />}
                                    label="Remember me"
                              />
                              <Link href="/forgot-password" underline="hover">Forgot Password?</Link>
                              <Button variant="contained" fullWidth sx={{ mt: 2 }}>Login</Button>
                              <Typography variant="body2" sx={{ mt: 2 }}>
                                    Don’t have an account? <Link href="/register">Sign up</Link>
                              </Typography>
                        </Stack>
                  </Grid>

                  {/* Right side illustration */}
                  <Grid size={{xs:12, md:6}}  sx={{ bgcolor: "#f5f5f5" }}>
                        {/* Place illustration here */}
                  </Grid>
            </Grid>
      );
}
