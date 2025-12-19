import React, { useState } from "react";
import { Container, Box, Typography, Link, CssBaseline } from "@mui/material";
import Login from "./Login";
import Register from "./Register";

export default function RegisterAndLogin() {
  const [isLogin, setIsLogin] = useState(true);

  const toggleForm = () => setIsLogin((prev) => !prev);

  return (
    <Container component="main" maxWidth="xs">
      <CssBaseline />

      <Box
        sx={{
          mt: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          p: 3,
          boxShadow: 3,
          borderRadius: 2,
        }}
      >
        {isLogin ? <Login /> : <Register setIsLogin={setIsLogin}/>}

        <Typography variant="body2" sx={{ mt: 1 }}>
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <Link
            component="button"
            variant="body2"
            onClick={toggleForm}
            sx={{ ml: 0.5 }}
          >
            {isLogin ? "Create Account" : "Sign In"}
          </Link>
        </Typography>
      </Box>
    </Container>
  );
}
