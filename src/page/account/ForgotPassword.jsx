// src/page/ForgotPassword.jsx
import { useState } from "react";
import {
      Box, Typography, TextField, Button, Grid, Link, Stack
} from "@mui/material";

export default function ForgotPassword() {
      const [email, setEmail] = useState("");

      return (
            <Grid container sx={{ minHeight: "100vh" }}>
                  <Grid size={{ xs: 12, md: 6 }} sx={{ p: { xs: 3, md: 6 } }}>
                        <Link href="/login">Back to login</Link>
                        <Typography
                              variant="h4"
                              sx={{ fontWeight: 700, mb: 2, fontSize: { xs: "1.5rem", md: "2rem" } }}
                        >
                              Forgot your password?
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 3 }}>
                              Don’t worry, happens to all of us. Enter your email below to recover your password.
                        </Typography>

                        <Stack spacing={2}>
                              <TextField label="Email" fullWidth />
                              <Button variant="contained" fullWidth>Submit</Button>
                        </Stack>
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }} sx={{ bgcolor: "#f5f5f5" }}>
                        {/* Illustration */}
                  </Grid>
            </Grid>
      );
}
