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
import Modal from "@mui/material/Modal";
import Button from "@mui/material/Button";
import AddBoxIcon from "@mui/icons-material/AddBox";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Link from "next/link";
import { Collapse } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import Drawer from "@mui/material/Drawer";
import InsertLinkIcon from "@mui/icons-material/InsertLink";
import YouTubeIcon from "@mui/icons-material/YouTube";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";
const subCategory = () => {
  const [opencat, setOpenCat] = React.useState(false);

  const cattoggleDrawer = (newOpencat) => () => {
    setOpenCat(newOpencat);
  };

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    pt: 2,
    px: 4,
    pb: 3,
  };

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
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
              image="./images/005_Square.jpeg" // Replace with the actual image URL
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
            <Box className="p-1 text-white bg-dark rounded-2 bg-opacity-50 d-flex gap-2">
              <IconButton
                onClick={() => setIsMuted(!isMuted)}
                className="p-0 text-white"
              >
                {isMuted ? <VolumeOffIcon /> : <VolumeUpIcon />}
              </IconButton>
              <Typography className="p-0 text-white mb-0">
                {isHovered ? currentTime : duration}
              </Typography>
            </Box>
            <Box className="d-flex gap-2">
              <a
                className="p-1 text-white bg-dark rounded-2 bg-opacity-50"
                onClick={cattoggleDrawer(true)}
              >
                <ShareIcon className="fs-5" />
              </a>
              <Drawer
                open={opencat}
                onClose={cattoggleDrawer(false)}
                anchor="right"
              >
                <Box
                  sx={{ width: 100, padding: 4 }}
                  className="modal-box w-xs-100"
                >
                  <div className="d-flex justify-content-between modal-header">
                    <p className="mb-0">Select Share Options</p>
                    <a
                      className="cursor-pointer"
                      onClick={() => setOpen(false)}
                    >
                      X
                    </a>
                  </div>
                  <div className="mt-3 modal-body">
                    <p className="fs-7">Share Link VIew</p>

                    <div className="select-cards d-flex justify-content-evenly gap-4 ">
                      {/* All Cards */}
                      <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                        <p className="p-0 m-0 fs-5">
                          <InsertLinkIcon />
                        </p>
                        <p className="p-0 m-0 fs-10 light-text"> Link</p>
                      </div>
                      {/* Indival Card */}
                      <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                        <p className="p-0 m-0 fs-5">
                          <YouTubeIcon />
                        </p>
                        <p className="p-0 m-0 fs-10 light-text"> YouTube</p>
                      </div>
                      {/* Indival Card */}
                      <div className="select-cards-info d-flex flex-column text-center mu-4 cursor-pointer">
                        <p className="p-0 m-0 fs-5">
                          <TwitterIcon />
                        </p>
                        <p className="p-0 m-0 fs-10 light-text"> Facebook</p>
                      </div>
                      <div className="select-cards-info d-flex flex-column text-center mu-4 cursor-pointer">
                        <p className="p-0 m-0 fs-5">
                          <FacebookIcon />
                        </p>
                        <p className="p-0 m-0 fs-10 light-text"> Twitter</p>
                      </div>
                    </div>
                  </div>
                </Box>
              </Drawer>
              <Link
                className="p-1 text-white bg-dark rounded-2 bg-opacity-50"
                href=""
                onClick={handleOpen}
              >
                <AddBoxIcon />
              </Link>
              <Link
                className="p-1 text-white bg-dark rounded-2 bg-opacity-50"
                href="/confirm-order"
              >
                <ShoppingCartIcon />
              </Link>
            </Box>
          </Box>
        </Card>

        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="child-modal-title"
          aria-describedby="child-modal-description"
        >
          <Box
            sx={{ ...style, width: "800px; !important" }}
            className="modal-box custom-modal-box"
          >
            <div class="w-100 d-flex justify-content-end">
              <Button onClick={handleClose} className="float-right">
                X
              </Button>
            </div>
            <h2 id="child-modal-title" className="fs-4 text-center">
              Quick Media Player
            </h2>
            <div>
              <iframe
                class="embed-responsive-item modal-box-height card-rounded h-350px w-100"
                src="https://www.youtube.com/embed/TWdDZYNqlg4"
                allowfullscreen="allowfullscreen"
              ></iframe>
            </div>
            <p id="child-modal-description my-2">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
            </p>
            <Grid container>
              <Grid
                size={{ xs: 6, md: 6, lg: 6 }}
                className="d-flex flex-column"
              >
                <p className="fs-7 m-0 p-0">Design Templete 0001</p>
                <p className="fs-8 m-0 p-0 light-text">WDI000000001</p>
              </Grid>

              <Grid
                size={{ xs: 6, md: 6, lg: 6 }}
                className="d-flex justify-content-end align-items-end flex-column mb-2"
              >
                <p className="fs-7 m-0 p-0">Rs 200.00</p>
                <p className="fs-8 m-0 p-0">
                  WMRP Rs 1000.00 <span className="text-danger">[80% Off]</span>
                </p>
              </Grid>
            </Grid>

            <Grid container>
              <Grid
                size={{ xs: 6, md: 6, lg: 6 }}
                className="d-flex flex-row gap-2"
              >
                <Link href="/edit-page">
                  <EditIcon className="light-text" />
                </Link>
                <Link href="/confirm-order">
                  <ShoppingCartIcon className="light-text" />
                </Link>
              </Grid>

              <Grid
                size={{ xs: 6, md: 6, lg: 6 }}
                className="d-flex justify-content-end align-items-center"
              >
                <Button
                  variant="contained"
                  className="d-flex flex-row align-items-center gap-2 text-white"
                  href="/edit-page"
                >
                  <span>
                    <EditIcon className="fs-8" />
                  </span>
                  <p className="p-0  m-0">Edit Templete</p>
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Modal>
      </Grid>
    </>
  );
};

export default subCategory;
