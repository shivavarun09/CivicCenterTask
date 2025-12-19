import React from "react";
import { AppBar, Toolbar, Box, Button, Typography, Stack } from "@mui/material";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <AppBar elevation={0} color="transparent">
      <Toolbar sx={{ justifyContent: "space-between", px: { xs: 2, md: 8 } }}>
        <Typography
          fontWeight={800}
          fontSize={18}
          component={Link}
          to="/"
          sx={{ textDecoration: "none", color: "inherit" }}
        >
          HAVEN ARK
        </Typography>

        <Stack direction="row" spacing={2}>
          <Button color="inherit" component={Link} to="/profile">
            Profile
          </Button>
          <Button color="inherit" component={Link} to="/login">
            Login
          </Button>
          <Button
            variant="contained"
            component={Link}
            to="/login"
            sx={{ borderRadius: 2 }}
          >
            Get Started
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
