import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
} from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";
import EmailIcon from "@mui/icons-material/Email";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#fafafa",
        pt: 6,
        pb: 3,
        mt: 6,
        position: "relative",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          {/* Left Section */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              {/* Logo */}
              <Box
                component="img"
                
                alt="Haven Ark Logo"
                sx={{ width: 40, height: 40, mr: 1 }}
              />
              <Typography variant="h6" fontWeight="bold">
                Haven Ark
              </Typography>
            </Box>

            <Typography variant="body2" color="text.secondary" maxWidth={420}>
              Premier trading education academy empowering traders with
              comprehensive training and mentorship.
            </Typography>
          </Grid>

          {/* Right Section */}
          <Grid item xs={12} md={6}>
            <Typography
              variant="body2"
              color="text.secondary"
              align="right"
              sx={{ mb: 1 }}
            >
              Follow us
            </Typography>

            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
              <IconButton
                href="https://instagram.com"
                target="_blank"
                sx={{
                  backgroundColor: "#e8f0ff",
                }}
              >
                <InstagramIcon color="primary" />
              </IconButton>

              <IconButton
                href="mailto:support@havenark.in"
                sx={{
                  backgroundColor: "#e8f0ff",
                }}
              >
                <EmailIcon color="primary" />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        {/* Links */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 3,
            mt: 5,
          }}
        >
          {[
            "Terms & Conditions",
            "Privacy Policy",
            "Shipping Policy",
            "Cancellation & Refund",
            "Contact Us",
          ].map((text) => (
            <Link
              key={text}
              href="#"
              underline="none"
              color="text.secondary"
              sx={{ fontSize: 14 }}
            >
              {text}
            </Link>
          ))}
        </Box>

        {/* Copyright */}
        <Typography
          variant="body2"
          color="text.secondary"
          align="center"
          sx={{ mt: 3 }}
        >
          © 2025 Haven Ark. All rights reserved.
        </Typography>
      </Container>

      {/* WhatsApp Floating Button */}
      <IconButton
        href="https://wa.me/91XXXXXXXXXX" // replace with your number
        target="_blank"
        sx={{
          position: "fixed",
          bottom: 24,
          right: 24,
          backgroundColor: "#25D366",
          color: "#fff",
          width: 56,
          height: 56,
          boxShadow: 4,
          "&:hover": {
            backgroundColor: "#1ebe5d",
          },
        }}
      >
        <WhatsAppIcon />
      </IconButton>
    </Box>
  );
}
