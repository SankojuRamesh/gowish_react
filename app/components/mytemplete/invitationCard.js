"use client";
import React, { useState, useRef } from "react";
import {
  Card,
  CardMedia,
  Typography,
  IconButton,
  Box,
  Snackbar,
  Alert,
} from "@mui/material";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import ModeEditIcon from "@mui/icons-material/ModeEdit";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import DeleteIcon from "@mui/icons-material/Delete";
import Grid from "@mui/material/Grid2";
import Link from "next/link";
import apiClient from "@/services/apiClient";

const InvitationCard = ({ thumbnailVideo, title, editedDate, thumbnailImage, templateId }) => {
  const [isMuted, setIsMuted] = useState(true);
  const [duration, setDuration] = useState("00:00");
  const [currentTime, setCurrentTime] = useState("00:00");
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const videoRef = useRef(null);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(formatTime(videoRef.current.duration));
      videoRef.current.play().catch((error) => {
        console.error("Auto-play failed:", error);
      });
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(formatTime(videoRef.current.currentTime));
    }
  };

  const handleDelete = (templateId) => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      setSnackbarMessage("Please log in to delete the template.");
      setSnackbarSeverity("error");
      setOpenSnackbar(true);
      return;
    }

    console.log("Deleting template with ID:", templateId);

    if (!templateId) {
      setSnackbarMessage("Template ID is missing.");
      setSnackbarSeverity("error");
      setOpenSnackbar(true);
      return;
    }
    if (confirm("Are you sure you want to delete this template?")) {
      apiClient
        .delete(`/user-favorite-templates/${templateId}/`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then(() => {
          setSnackbarMessage("Template deleted successfully!");
          setSnackbarSeverity("success");
          setOpenSnackbar(true);
          // Optionally, you can trigger a refresh or update the parent component state here
        })
        .catch((error) => {
          setSnackbarMessage("Failed to delete template: " + (error.response?.data?.detail || error.message));
          setSnackbarSeverity("error");
          setOpenSnackbar(true);
        });
    }
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  return (
    <Grid size={{ md: 4, sm: 6, xs: 12 }} spacing={4}>
      <Card
        sx={{
          position: "relative",
          overflow: "visible",
          cursor: "pointer",
          height: "200px",
        }}
        className="shadow-none"
      >
        {thumbnailVideo ? (
          <video
            ref={videoRef}
            muted={isMuted}
            loop
            autoPlay
            onLoadedMetadata={handleLoadedMetadata}
            onTimeUpdate={handleTimeUpdate}
            style={{
              width: "100%",
              height: "200px",
              objectFit: "cover",
              borderRadius: "4px",
            }}
          >
            <source src={thumbnailVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <CardMedia
            component="img"
            image={thumbnailImage}
            alt={title}
            sx={{
              borderRadius: "4px",
              height: "200px",
              objectFit: "cover",
            }}
          />
        )}

        <Box
          sx={{
            position: "absolute",
            top: 10,
            left: 10,
            backgroundColor: "rgba(0, 0, 0, 0.6)",
            color: "#fff",
            padding: "4px 8px",
            borderRadius: "4px",
            fontSize: "10px",
          }}
        >
          {title}
        </Box>
        <Box
          sx={{
            position: "absolute",
            top: 40,
            left: 10,
            backgroundColor: "rgba(0, 0, 0, 0.6)",
            color: "#fff",
            padding: "4px 8px",
            borderRadius: "4px",
            fontSize: "10px",
          }}
        >
          Edited
          <div>{editedDate}</div>
        </Box>

        <Box
          sx={{
            position: "absolute",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            bottom: "0",
            zIndex: "2",
          }}
        >
          <Box className="p-1 text-white bg-dark rounded-2 bg-opacity-50 d-flex gap-2">
            <IconButton
              onClick={() => setIsMuted(!isMuted)}
              className="p-0 text-white fs-5"
            >
              {isMuted ? <VolumeOffIcon /> : <VolumeUpIcon />}
            </IconButton>
            <Typography className="p-0 text-white mb-0 fs-7">
              {currentTime}
            </Typography>
          </Box>
          <Box className="d-flex gap-2">
            <Link
              // href="/edit-page"
              href={{ pathname: '/edit-page', query: { templateId } }}
              
              className="p-1 text-white bg-dark rounded-2 bg-opacity-50"
            >
              <ModeEditIcon className="fs-5" />
            </Link>
            <Link
              className="p-1 text-white bg-dark rounded-2 bg-opacity-50"
              href="/confirm-order"
            >
              <ShoppingCartOutlinedIcon className="fs-5" />
            </Link>
            <IconButton
              onClick={() => handleDelete(templateId)} // <-- Correct usage
              className="p-1 text-white bg-dark rounded-2 bg-opacity-50"
            >
              <DeleteIcon className="fs-5" />
            </IconButton>

          </Box>
        </Box>
      </Card>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        message={snackbarMessage}
        action={<IconButton
          size="small"
          aria-label="close"
          color="inherit"
          onClick={handleCloseSnackbar}
        />
        }
      />

    </Grid>
  );
};

export default InvitationCard;