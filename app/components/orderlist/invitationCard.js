import React, { useState, useRef } from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
  Box,
} from "@mui/material";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShareIcon from "@mui/icons-material/Share";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import Grid from "@mui/material/Grid2";
import ModeEditIcon from "@mui/icons-material/ModeEdit";
import InfoIcon from "@mui/icons-material/Info";
import Drawer from "@mui/material/Drawer";
import Link from "next/link";
const InvitationCard = () => {
  const [openorderlist, setOpenorderlist] = React.useState(false);

  const orderlisttoggleDrawer = (neworderOpen) => () => {
    setOpenorderlist(neworderOpen);
  };

  const [isHovered, setIsHovered] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [duration, setDuration] = useState("00:00"); // Total duration of the video
  const [currentTime, setCurrentTime] = useState("00:00"); // Current playtime of the video
  const videoRef = useRef(null);

  // Format time into "mm:ss"
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  // Handle video metadata loading
  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(formatTime(videoRef.current.duration));
    }
  };

  // Handle time updates during video play
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(formatTime(videoRef.current.currentTime));
    }
  };

  // Play video on hover
  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.muted = isMuted; // Ensure the video is muted
      videoRef.current.play();
    }
  };

  // Pause video on hover out
  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      setCurrentTime(duration); // Reset to total duration
    }
  };

  return (
    <>
      <Grid size={{ md: 4, sm: 6, xs: 12 }}>
        <Card
          sx={{
            position: "relative",
            overflow: "visible",
            cursor: "pointer",
            height: "200px",
          }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="shadow-none"
        >
          {/* Media Section - Image or Video based on hover */}
          {isHovered ? (
            <video
              ref={videoRef}
              muted={isMuted}
              loop
              onLoadedMetadata={handleLoadedMetadata}
              onTimeUpdate={handleTimeUpdate}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "4px",
              }}
            >
              <source src="./videos/Video_02.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <CardMedia
              component="img"
              image="./images/grapes.jpg" // Replace with the actual image URL
              alt="Card Video"
              sx={{
                borderRadius: "4px",
                height: "200px",
                objectFit: "cover",
              }}
            />
          )}

          {/* Title Overlay */}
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
            CARD VIDEO TITLE NAME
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
            $500.00 MRP $1000.00 [50% OFF]
          </Box>
          <Box
            sx={{
              position: "absolute",
              top: 10,
              right: 10,
              backgroundColor: "rgba(0, 0, 0, 0.6)",
              color: "#fff",
              padding: "4px 8px",
              borderRadius: "4px",
              fontSize: "10px",
            }}
          >
            landscape [16:9]
          </Box>

          <Box
            sx={{
              position: "absolute",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "8px 16px",
              width: "100%",
              bottom: "0",
              zIndex: "2",
            }}
          >
            <Box className="p-1 text-white bg-dark rounded-2 bg-opacity-50 d-flex flex-column">
              <span className="fs-10">7:25 AM</span>
              <span className="fs-9">Nov 26, 2024</span>
            </Box>
            <Box className="p-1 text-white bg-dark rounded-2 bg-opacity-50 d-flex  flex-column">
              <span className="fs-10">PC-500021</span>
              <span className="fs-9">Shared</span>
            </Box>
            <Box className="d-flex gap-2">
              <Link
                className="p-1 text-white bg-dark rounded-2 bg-opacity-50"
                href="/edit-page"
              >
                <ModeEditIcon className="fs-5" />
              </Link>
              <IconButton
                className="p-1 text-white bg-dark rounded-2 bg-opacity-50"
                onClick={orderlisttoggleDrawer(true)}
              >
                <InfoIcon className="fs-5" />
              </IconButton>
              <Drawer
                open={openorderlist}
                onClose={orderlisttoggleDrawer(false)}
                anchor="right"
              >
                <Box
                  sx={{ width: 100, padding: 4 }}
                  className="modal-box w-xs-100"
                >
                  <div className="d-flex justify-content-between modal-header">
                    <p className="mb-0">Templete Order Details</p>
                    <div onClick={orderlisttoggleDrawer(false)}>X</div>
                  </div>

                  <div className="mt-3 modal-body">
                    <form>
                      <div className="bg-white rounded">
                        <div className="text-black fs-7 mt-2">
                          Generated Details
                        </div>
                        <ul className="video-content-ul p-0 m-0 rounded">
                          <li>
                            <span className="light-text">Generated By</span>
                            <span>Generated Name</span>
                          </li>
                          <li>
                            <span className="light-text">Email</span>
                            <span>reseller@gmail.com</span>
                          </li>
                          <li>
                            <span className="light-text">Phone</span>
                            <span>+91 123456789</span>
                          </li>
                        </ul>
                        <div className="text-black fs-7 mt-2">
                          Customer Details
                        </div>
                        <ul className="video-content-ul p-0 m-0 rounded">
                          <li>
                            <span className="light-text">Generated By</span>
                            <span>Generated Name</span>
                          </li>
                          <li>
                            <span className="light-text">Email</span>
                            <span>reseller@gmail.com</span>
                          </li>
                          <li>
                            <span className="light-text">Phone</span>
                            <span>+91 123456789</span>
                          </li>
                        </ul>

                        <div className="text-black fs-7 mt-2">
                          Templete Status
                        </div>
                        <ul className="video-content-ul p-0 m-0 rounded">
                          <li>
                            <span className="light-text">Staus</span>
                            <span>Processing</span>
                          </li>
                          <li>
                            <span className="light-text">Render By</span>
                            <span></span>
                          </li>
                          <li>
                            <span className="light-text">Date</span>
                            <span>HH/MM/SS-DD/MM/YYYY</span>
                          </li>
                        </ul>

                        <div className="text-black fs-7 mt-2">
                          Order Details
                        </div>
                        <ul className="video-content-ul p-0 m-0 rounded">
                          <li>
                            <span className="light-text">Order id</span>
                            <span>#OIDU 000001</span>
                          </li>
                          <li>
                            <span className="light-text">Render By</span>
                            <span></span>
                          </li>
                          <li>
                            <span className="light-text">Invoice</span>
                            <span>#INV-000001</span>
                          </li>
                        </ul>
                      </div>
                    </form>
                  </div>
                </Box>
              </Drawer>
            </Box>
          </Box>
        </Card>
      </Grid>
    </>
  );
};

export default InvitationCard;
