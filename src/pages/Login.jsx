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

export default function Login() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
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
  setLoading(true);

  try {
    const res = await axios.post(
      "https://civiccenterbackend.onrender.com/user/login",
      formData
    );

    const { name, email, token } = res.data.data;

    localStorage.setItem(
      "userDetails",
      JSON.stringify({ name, email, token })
    );

    alert("Login successful");
    navigate("/profile")
  } catch (err) {
    alert(err.response?.data?.message || "Login failed");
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
        Sign in to continue.
      </Typography>

      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
        <TextField
          margin="normal"
          required
          fullWidth
          label="Email Address"
          name="email"
          autoComplete="email"
          autoFocus
          onChange={handleChange}
        />

        <TextField
          margin="normal"
          required
          fullWidth
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          onChange={handleChange}
        />

        <Button
          type="submit"
          fullWidth
          variant="contained"
          disabled={loading}
          sx={{ mt: 1, mb: 2 }}
        >
          {loading ? "Signing In..." : "Sign In"}
        </Button>
      </Box>
    </Container>
  );
}
