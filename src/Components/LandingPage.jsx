import React from "react";
import {
  Box,
  Button,
  Typography,
  Chip,
  Stack,
  CssBaseline,
} from "@mui/material";
import UserReviewSwipper from "./UserReviewSwipper";
import CompanyLogoCarousel from "./CompanyLogoCarousel";

export default function LandingPage() {
  return (
    <>
      <CssBaseline />

      {/* ================= HERO SECTION ================= */}
      <Box
        sx={{
          height: "80vh",
          px: { xs: 2, md: 8 },
          display: "flex",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            width: "100%",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* ========= LEFT CONTENT ========= */}
          <Box sx={{ maxWidth: 600 }}>
            <Chip
              label="India's #1 Trading Education Platform"
              sx={{
                mb: 3,
                bgcolor: "#eef3ff",
                color: "#2563eb",
                fontWeight: 600,
              }}
            />

            <Typography variant="h3" fontWeight={900} lineHeight={1.2}>
              Master the Art of{" "}
              <Box component="span" color="primary.main">
                Trading
              </Box>
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mt: 2, fontSize: 16 }}
            >
              Join 30,000+ traders who’ve transformed their trading journey.
              Learn from mentors with 9+ years of market expertise.
            </Typography>

            <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
              <Button size="large" variant="contained">
                Start Learning Today →
              </Button>
              <Button size="large" variant="outlined">
                ▶ View Programs
              </Button>
            </Stack>

            {/* ===== STATS ===== */}
            <Stack
              direction="row"
              spacing={6}
              sx={{ mt: 6, flexWrap: "wrap" }}
            >
              {[
                { value: "30,000+", label: "Active Students" },
                { value: "9+", label: "Years Experience" },
                { value: "500+", label: "Live Sessions" },
              ].map((item, index) => (
                <Box key={index}>
                  <Typography fontWeight={800} fontSize={22}>
                    {item.value}
                  </Typography>
                  <Typography color="text.secondary" fontSize={14}>
                    {item.label}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>

          {/* ========= RIGHT IMAGE ========= */}
          <Box
            sx={{
              mt: { xs: 6, md: 0 },
              width: { xs: "100%", md: "45%" },
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Box
              component="img"
              src="data:image/jpeg;base64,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"              alt="Trading illustration"
              sx={{
                maxWidth: "100%",
                height: "auto",
              }}
            />
          </Box>
        </Box>
      </Box>

      {/* ================= OTHER SECTIONS ================= */}
      <CompanyLogoCarousel />
      <UserReviewSwipper />
    </>
  );
}
