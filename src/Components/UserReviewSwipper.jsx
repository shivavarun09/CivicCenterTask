import React from "react";
import {
  Box,
  Avatar,
  Typography,
  Rating,
  Card,
  Divider,
  Grid,
} from "@mui/material";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";

/* ===============================
   Reusable Review Card Component
================================ */
const ReviewCard = ({ name, rating, review, designation }) => {
  return (
    <Card
      sx={{
        height: "100%",
        maxWidth: 360,
        mx: "auto",
        p: 2.5,
        borderRadius: 4,
        border: "2px solid #dbe4ff",
        backgroundColor: "#fff6f0",
        boxShadow: "none",
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-6px)",
        },
      }}
    >
      {/* Quote + Rating */}
      <Box>
        <FormatQuoteIcon sx={{ color: "#c7d2fe", fontSize: 36 }} />

        <Rating
          value={rating}
          readOnly
          sx={{
            mt: 0.5,
            "& .MuiRating-iconFilled": {
              color: "#facc15",
            },
          }}
        />
      </Box>

      {/* Review */}
      <Typography
        variant="body2"
        sx={{ color: "#4b5563", my: 2 }}
      >
        {review}
      </Typography>

      {/* Achievement Tag */}
      <Box
        sx={{
          display: "inline-block",
          px: 2,
          py: 0.6,
          mb: 2,
          borderRadius: 5,
          backgroundColor: "#f97316",
          color: "#fff",
          fontSize: 12,
          fontWeight: 500,
        }}
      >
        Achieved 90% win rate
      </Box>

      <Divider sx={{ my: 2 }} />

      {/* User Info */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <Avatar
          sx={{
            bgcolor: "#fb923c",
            fontWeight: "bold",
          }}
        >
          {name?.[0]}
        </Avatar>

        <Box>
          <Typography fontWeight={600}>{name}</Typography>
          <Typography variant="caption" color="text.secondary">
            {designation}
          </Typography>
        </Box>
      </Box>
    </Card>
  );
};

/* ===============================
   Main Grid Component (3 × 3)
================================ */
const UserReviewGrid = () => {
  const reviews = [
    {
      name: "Varun",
      designation: "Financial Analyst · India",
      rating: 5,
      review:
        "The masterclass completely changed my approach to trading. The mentors' real-time insights and personalized guidance helped me understand market dynamics like never before.",
    },
    {
      name: "Aditi",
      designation: "Financial Analyst · India",
      rating: 4.5,
      review:
        "As someone with zero trading experience, I was nervous at first. But the structured curriculum and patient mentors made learning enjoyable.",
    },
    {
      name: "Rahul",
      designation: "Trader · India",
      rating: 5,
      review:
        "The structured curriculum and patient mentors made learning enjoyable. Now I'm confidently managing my own portfolio!",
    },
    {
      name: "Nehal",
      designation: "Options Trader · India",
      rating: 5,
      review:
        "The advanced strategies taught here are game-changing. Worth every penny!",
    },
    {
      name: "Kiran",
      designation: "Swing Trader · India",
      rating: 4.5,
      review:
        "Practical examples and real-time analysis helped me grow fast.",
    },
    {
      name: "Sneha",
      designation: "Investor · India",
      rating: 5,
      review:
        "Clear explanations and strong risk management strategies.",
    },

  ];

  return (
    <Box sx={{ py: 6 }}>
      <Typography
        variant="h5"
        textAlign="center"
        fontWeight="bold"
        mb={1}
      >
        What Our Students Say
      </Typography>

      <Typography
        variant="subtitle1"
        textAlign="center"
        mb={4}
      >
        Real feedback from traders who transformed their journey with Haven Ark
      </Typography>

      {/* ✅ 3 × 3 Responsive Grid */}
      <Grid container spacing={4} justifyContent="center">
        {reviews.map((review, index) => (
          <Grid
            item
            key={index}
            xs={12}   // Mobile → 1 column
            sm={6}    // Tablet → 2 columns
            md={4}    // Desktop → 3 columns
          >
            <ReviewCard {...review} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default UserReviewGrid;
