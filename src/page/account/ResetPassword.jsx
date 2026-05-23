// src/page/ResetPassword.jsx
import { useState } from "react";
import {
      Box, Typography, TextField, Button, Grid, Stack
} from "@mui/material";

export default function ResetPassword() {
      const [form, setForm] = useState({ password: "", confirm: "" });

      return (
            <Grid container sx={{ minHeight: "100vh" }}>
                  <Grid size={{ xs: 12, md: 6 }} sx={{ p: { xs: 3, md: 6 } }}>
                        <Typography
                              variant="h4"
                              sx={{ fontWeight: 700, mb: 2, fontSize: { xs: "1.5rem", md: "2rem" } }}
                        >
                              Set a password
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 3 }}>
                              Your previous password has been reset. Please set a new password for your account.
                        </Typography>

                        <Stack spacing={2}>
                              <TextField label="Create Password" type="password" fullWidth />
                              <TextField label="Re-enter Password" type="password" fullWidth />
                              <Button variant="contained" fullWidth>Set password</Button>
                        </Stack>
                  </Grid>

                  <Grid size={{xs:12, md:6}}  sx={{ bgcolor: "#f5f5f5" }}>
                        {/* Illustration */}
                  </Grid>
            </Grid>
      );
}
