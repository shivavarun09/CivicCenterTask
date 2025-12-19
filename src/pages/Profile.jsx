import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Avatar,
  Box,
  Card,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

const Profile = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("userDetails")) || null;

  const [open, setOpen] = useState(false);

  // Open modal
  const handleLogoutModal = () => {
    setOpen(true);
  };

  // Close modal
  const handleClose = () => {
    setOpen(false);
  };

  // Confirm logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userDetails");

    setOpen(false);
    navigate("/login");
  };

  return (
    <>
      <Card
        sx={{
          maxWidth: 350,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          p: 3,
          m: 10,
          gap: 1.5,
        }}
      >
        <Avatar
          sx={{
            bgcolor: "#fb923c",
            fontWeight: "bold",
            width: 56,
            height: 56,
          }}
        >
          {user?.name?.[0]?.toUpperCase()}
        </Avatar>

        <Typography variant="h6">{user?.name}</Typography>
        <Typography variant="body2" color="text.secondary">
          {user?.email}
        </Typography>

        <Button
          variant="contained"
          color="error"
          onClick={handleLogoutModal}
          sx={{ mt: 2 }}
        >
          Logout
        </Button>
      </Card>

      {/* 🔴 Logout Confirmation Modal */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Confirm Logout</DialogTitle>

        <DialogContent>
          <Typography>
            Are you sure you want to logout?
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button color="error" variant="contained" onClick={handleLogout}>
            Logout
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Profile;
