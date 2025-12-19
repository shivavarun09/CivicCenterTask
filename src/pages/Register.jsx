import React, { useState } from "react";
import axios from "axios";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  CssBaseline,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      alert("All fields are required");
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        "https://civiccenterbackend.onrender.com/user/register",
        formData
      );

      alert("Account created successfully, redirecting to login");
window.location.reload()

    } catch (err) {
        alert(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <CssBaseline />

      <Typography component="h1" variant="h5">
        Welcome!
      </Typography>

      <Typography variant="body2">
        Sign up to continue.
      </Typography>

      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
        <TextField
          margin="normal"
          required
          fullWidth
          label="Name"
          name="name"
          autoComplete="name"
          autoFocus
          onChange={handleChange}
        />

        <TextField
          margin="normal"
          required
          fullWidth
          label="Email Address"
          name="email"
          autoComplete="email"
          onChange={handleChange}
        />

        <TextField
          margin="normal"
          required
          fullWidth
          label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
          onChange={handleChange}
        />

        <Button
          type="submit"
          fullWidth
          variant="contained"
          disabled={loading}
          sx={{ mt: 1, mb: 2 }}
        >
          {loading ? "Creating Account..." : "Create Account"}
        </Button>
      </Box>
    </Container>
  );
}
