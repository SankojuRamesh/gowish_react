import React, { useState, useRef } from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
  Box,
  Button,
  Drawer,
  Select,
  MenuItem,
  Modal,
} from "@mui/material";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShareIcon from "@mui/icons-material/Share";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import Grid from "@mui/material/Grid2";
import AddBoxIcon from "@mui/icons-material/AddBox";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Link from "next/link";
import InsertLinkIcon from "@mui/icons-material/InsertLink";
import YouTubeIcon from "@mui/icons-material/YouTube";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";
import FavoriteIcon from "@mui/icons-material/Favorite";
import LogoutIcon from "@mui/icons-material/Logout";

const subCategory = ({ template }) => {
  // local variants state - initialized from the incoming template
  const [variantsState, setVariantsState] = React.useState(
    Array.isArray(template?.variants) && template.variants.length > 0
      ? template.variants
      : []
  );

  const [opencat, setOpenCat] = useState(false);
  const [openshare, setOpenshare] = useState(false);
  const [open, setOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [duration, setDuration] = useState("00:00");
  const [currentTime, setCurrentTime] = useState("00:00");

  // selectedVariant will store the selected variant id/value
  const [selectedVariant, setSelectedVariant] = useState(
    variantsState?.[0]?.id || variantsState?.[0]?.value || null
  );

  // Keep variantsState in sync when template prop changes
  React.useEffect(() => {
    if (Array.isArray(template?.variants)) {
      setVariantsState(template.variants);
      // set default selected variant when template changes
      const defaultVariant = template.variants[0];
      setSelectedVariant(defaultVariant?.id || defaultVariant?.value || null);
    }
  }, [template]);

  const [templateId, setTemplateid] = useState(template?.id);
  const videoRef = useRef(null);

  // compute currently selected variant object
  const currentVariant = React.useMemo(() => {
    if (!variantsState || variantsState.length === 0) return null;
    return (
      variantsState.find((v) => v.id === selectedVariant || v.value === selectedVariant) ||
      variantsState[0]
    );
  }, [variantsState, selectedVariant]);

  // derive price and optional MRP from currentVariant (fallback to template)
  const variantPrice = React.useMemo(() => {
    const raw = currentVariant?.price ?? template?.price ?? null;
    if (raw == null) return null;
    const num = typeof raw === "string" ? parseFloat(raw) : Number(raw);
    return Number.isFinite(num) ? num : null;
  }, [currentVariant, template]);

  const variantMrp = React.useMemo(() => {
    const raw = currentVariant?.mrp ?? template?.mrp ?? null;
    if (raw == null) return null;
    const num = typeof raw === "string" ? parseFloat(raw) : Number(raw);
    return Number.isFinite(num) ? num : null;
  }, [currentVariant, template]);

  const formatCurrency = (v) => (v == null ? "-" : `Rs ${v.toFixed(2)}`);

  const cattoggleDrawer = (newOpencat) => () => {
    setOpenCat(newOpencat);
  };

  const sharetoggleDrawer = (newshareOpen) => () => {
    setOpenshare(newshareOpen);
  };

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(formatTime(videoRef.current.duration));
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(formatTime(videoRef.current.currentTime));
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
      videoRef.current.play();
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      setCurrentTime(duration);
    }
  };

  // Responsive modal style
  const modalStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: { xs: "90%", sm: "80%", md: 800 }, // Responsive width
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    pt: 2,
    px: { xs: 2, sm: 4 }, // Responsive padding
    pb: 3,
  };

  return (
    <>
      <Grid size={{ xs: 12, sm: 10, md: 10, lg: 10 }} padding={1}>
        <Card
          sx={{
            position: "relative",
            overflow: "visible",
            cursor: "pointer",
            width: "100%",
            aspectRatio: "16/9", // Maintain aspect ratio
            height: { xs: "auto", sm: 200, md: 200 }, // Responsive height
          }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="shadow-none"
        >
          <CardMedia
            component="img"
            image={template?.variants[0]?.thumbnail_image}
            alt="Card Video"
            sx={{
              borderRadius: "4px",
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              top: 10,
              left: 10,
              backgroundColor: "rgba(0, 0, 0, 0.6)",
              color: "#fff",
              padding: { xs: "2px 4px", sm: "4px 8px" },
              borderRadius: "4px",
              fontSize: { xs: "8px", sm: "10px" },
            }}
          >
            {template.name}
          </Box>
          <Box
            sx={{
              position: "absolute",
              top: 40,
              left: 10,
              backgroundColor: "rgba(0, 0, 0, 0.6)",
              color: "#fff",
              padding: { xs: "2px 4px", sm: "4px 8px" },
              borderRadius: "4px",
              fontSize: { xs: "8px", sm: "10px" },
            }}
          >
            {template.tags.join(", ")}
          </Box>
          <Box
            sx={{
              position: "absolute",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: { xs: "4px 8px", sm: "8px 16px" },
              width: "100%",
              bottom: "0",
              zIndex: "2",
            }}
          >
            <Box
              className="p-1 rounded-2 bg-opacity-50 d-flex gap-2"
              sx={{ fontSize: { xs: "8px", sm: "10px" } }}
            >
              {/* <IconButton
                onClick={() => setIsMuted(!isMuted)}
                className="p-0 text-white"
                sx={{ fontSize: { xs: "16px", sm: "20px" } }}
              >
                {isMuted ? <VolumeOffIcon /> : <VolumeUpIcon />}
              </IconButton>
              <Typography className="p-0 text-white mb-0">
                {isHovered ? currentTime : duration}
              </Typography> */}
            </Box>
            <Box className="d-flex gap-2">
              <a
                className="p-1 text-white bg-dark rounded-2 bg-opacity-50"
                onClick={cattoggleDrawer(true)}
              >
                <ShareIcon sx={{ fontSize: { xs: "16px", sm: "20px" } }} />
              </a>
              <Drawer
                open={opencat}
                onClose={cattoggleDrawer(false)}
                anchor="right"
              >
                <Box
                  sx={{
                    width: { xs: "100%", sm: 250, md: 300 },
                    padding: { xs: 2, sm: 4 },
                  }}
                  className="modal-box"
                >
                  <div className="d-flex justify-content-between modal-header">
                    <p className="mb-0">Select Share Options</p>
                    <a className="cursor-pointer" onClick={cattoggleDrawer(false)}>
                      X
                    </a>
                  </div>
                  <div className="mt-3 modal-body">
                    <p className="fs-7">Share Link View</p>
                    <div className="select-cards d-flex justify-content-evenly gap-4 flex-wrap">
                      <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                        <p className="p-0 m-0 fs-5">
                          <InsertLinkIcon />
                        </p>
                        <p className="p-0 m-0 fs-10 light-text">Link</p>
                      </div>
                      <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                        <p className="p-0 m-0 fs-5">
                          <YouTubeIcon />
                        </p>
                        <p className="p-0 m-0 fs-10 light-text">YouTube</p>
                      </div>
                      <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                        <p className="p-0 m-0 fs-5">
                          <TwitterIcon />
                        </p>
                        <p className="p-0 m-0 fs-10 light-text">Twitter</p>
                      </div>
                      <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                        <p className="p-0 m-0 fs-5">
                          <FacebookIcon />
                        </p>
                        <p className="p-0 m-0 fs-10 light-text">Facebook</p>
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
                <AddBoxIcon sx={{ fontSize: { xs: "16px", sm: "20px" } }} />
              </Link>
              <Link
                className="p-1 text-white bg-dark rounded-2 bg-opacity-50"
                href={{
                  pathname: "/template-view",
                  query: { templateId },
                }}
              >
                <LogoutIcon sx={{ fontSize: { xs: "16px", sm: "20px" } }} />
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
          <Box sx={modalStyle} className="modal-box custom-modal-box">
            <div className="w-100 d-flex justify-content-end">
              <Button onClick={handleClose} className="float-right">
                X
              </Button>
            </div>
            <h2 id="child-modal-title" className="fs-4 text-center">
              Quick Media Player
            </h2>
            <div>
              <Card
                sx={{
                  position: "relative",
                  overflow: "visible",
                  cursor: "pointer",
                  width: "100%",
                  height: { xs: "auto", sm: 280, md: 280 },
                  aspectRatio: "16/9",
                }}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="shadow-none"
              >
                {isHovered ? (
                  <video
                    ref={videoRef}
                    muted={isMuted}
                    loop
                    controls
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: "4px",
                      display: "block",
                      background: "#000",
                    }}
                    poster={template?.variants[0]?.thumbnail_image}
                    onLoadedMetadata={handleLoadedMetadata}
                    onTimeUpdate={handleTimeUpdate}
                  >
                    <source src={template.thumbnail_video} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <CardMedia
                    component="img"
                    image={template?.variants[0]?.thumbnail_image}
                    alt="Card Video"
                    sx={{
                      borderRadius: "4px",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                )}
              </Card>
            </div>
            <p id="child-modal-description" className="my-2">
              {template.description}
            </p>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }} className="d-flex flex-column">
                <label>Select Variant</label>
                <Select
                  value={selectedVariant}
                  onChange={(e) => setSelectedVariant(e.target.value)}
                  size="small"
                  sx={{ mt: 1, width: { xs: "100%", sm: "150px" } }}
                >
                  {variantsState.length > 0 ? (
                    variantsState.map((variant) => (
                      <MenuItem key={variant.id || variant.value} value={variant.id || variant.value}>
                        {variant.name || variant.label || variant.value}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem value="default">Default</MenuItem>
                  )}
                </Select>
                {/* <p className="fs-7 m-0 p-0">Design Template 0001</p>
                <p className="fs-8 m-0 p-0 light-text">WDI000000001</p> */}
              </Grid>
              <Grid
                size={{ xs: 12, sm: 6 }}
                className="d-flex justify-content-end align-items-end flex-column mb-2"
              >
                <p className="fs-7 m-0 p-0">{formatCurrency(variantPrice)}</p>
                <p className="fs-8 m-0 p-0">
                  {variantMrp ? (
                    <>
                      WMRP {formatCurrency(variantMrp)} <span>[{Math.round(((variantMrp - variantPrice) / variantMrp) * 100)}% Off]</span>
                    </>
                  ) : (
                    <span />
                  )}
                </p>
              </Grid>
              <Grid
                size={{ xs: 12, sm: 6 }}
                className="d-flex flex-row gap-2"
              >
                <Link href="/edit-page">
                  <FavoriteIcon className="light-text" />
                </Link>
                <Link href="/confirm-order">
                  <ShoppingCartIcon className="light-text" />
                </Link>
              </Grid>
              <Grid
                size={{ xs: 12, sm: 6 }}
                className="d-flex justify-content-end align-items-center"
              >
                <Button
                  variant="contained"
                  className="d-flex flex-row align-items-center gap-2 text-white"
                  LinkComponent={Link}
                  href={{
                    pathname: "/template-view",
                    query: { templateId },
                  }}
                >
                  <p className="p-0 m-0">View Variant</p>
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