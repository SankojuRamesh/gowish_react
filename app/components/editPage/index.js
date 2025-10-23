"use client";
import React, { useEffect, useState, useRef, useCallback } from "react";
import Switch from "@mui/material/Switch";
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import SubCategory from "../category/subCategory";
import InvitationCard from "./invitationCard";
import {
  Container,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  crop,
} from "@mui/material";
import CategoryCard from "../category/categoryCard";
import Modal from "@mui/material/Modal";
import ReactCrop from 'react-image-crop';
import Cropper from "react-easy-crop";
import { useDropzone } from "react-dropzone";
import { CircularProgress, Alert } from "@mui/material";

// import VideoEditor from "../videoEditor";
// import VideoHelights from "../videoHelights";
// import OurClients from "../ourClients";
// import ClientSays from "../clientsay";
// import Footer from "../footer";
// import StartLogin from "../stratLogin";
import Button from "@mui/material/Button";
import Link from "next/link";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid2";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import AppsIcon from "@mui/icons-material/Apps";
import TableRowsIcon from "@mui/icons-material/TableRows";
import PhotoSizeSelectActualIcon from "@mui/icons-material/PhotoSizeSelectActual";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import CropFreeIcon from "@mui/icons-material/CropFree";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import EditIcon from "@mui/icons-material/Edit";
import TitleIcon from "@mui/icons-material/Title";
import InfoIcon from "@mui/icons-material/Info";
import { useSearchParams } from "next/navigation";
import apiClient from "@/services/apiClient";

const label = { inputProps: { "aria-label": "Switch demo" } };
const FIXED_WIDTH = 340;
const FIXED_HEIGHT = 220;
const images = [
  {
    name: "card 1",
    pic: "https://images.pexels.com/photos/830829/pexels-photo-830829.jpeg",
  },
  {
    name: "card 2",
    pic: "https://cdn.pixabay.com/photo/2016/06/30/08/37/suitcase-1488516_1280.jpg",
  },
  {
    name: "card 3",
    pic: "https://images.pexels.com/photos/33109/fall-autumn-red-season.jpg",
  },
  {
    name: "card 4",
    pic: "https://images.pexels.com/photos/744912/pexels-photo-744912.jpeg",
  },
  {
    name: "card 5",
    pic: "https://images.pexels.com/photos/744912/pexels-photo-744912.jpeg",
  },
  {
    name: "card 6",
    pic: "https://images.pexels.com/photos/744912/pexels-photo-744912.jpeg",
  },
  {
    name: "card 7",
    pic: "https://images.pexels.com/photos/744912/pexels-photo-744912.jpeg",
  },
  {
    name: "card 8",
    pic: "https://images.pexels.com/photos/744912/pexels-photo-744912.jpeg",
  },
];

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const fullwidth = {
  backgroundColor: "blue",
  padding: 2,
};

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  bgcolor: "background.paper",
  borderRadius: "10px",
  boxShadow: 24,
  p: 4,
};
CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

import LinearProgress, {
  linearProgressClasses,
} from "@mui/material/LinearProgress";
const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(2),
  textAlign: "center",
  color: theme.palette.text.secondary,
  ...theme.applyStyles("dark", {
    backgroundColor: "#1A2027",
  }),
}));

const EditPage = () => {
  const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
    height: 10,
    borderRadius: 5,
    [`&.${linearProgressClasses.colorPrimary}`]: {
      backgroundColor: theme.palette.grey[200],
      ...theme.applyStyles("dark", {
        backgroundColor: theme.palette.grey[800],
      }),
    },
    [`& .${linearProgressClasses.bar}`]: {
      borderRadius: 5,
      backgroundColor: "#1a90ff",
      ...theme.applyStyles("dark", {
        backgroundColor: "#308fe8",
      }),
    },
  }));
  const handlemodalOpen = () => setOpenmodal(true);
  const handlemodalClose = () => setOpenmodal(false);
  const [openmodal, setOpenmodal] = React.useState(false);
  const searchParams = useSearchParams();
  const templateId = searchParams ? searchParams.get("templateId") : null;
  const [cards, setCards] = useState([]);
  const [isLoadingCards, setIsLoadingCards] = useState(false);
  const [cardsError, setCardsError] = useState(null);
  const [layers, setLayers] = useState([]);
  const [isLoadingLayers, setIsLoadingLayers] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState(null);
  const [layersError, setLayersError] = useState(null);
  const fileInputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [open, setOpen] = React.useState(false);
  const [opend, setOpend] = React.useState(false);
  const [openreplace, setOpenReplace] = React.useState(false);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  useEffect(() => {
    if (templateId) {
      const token = localStorage.getItem("access_token");
      if (token) {
        setIsLoadingCards(true);
        setCardsError(null);
        
        // Fetch cards first
        apiClient
          .get(`/cards/?template=${encodeURIComponent(templateId)}`, {
            headers: { Authorization: `Bearer ${token}` },
          })
          .then((response) => {
            const myCards = response.data;
            setCards(myCards);
            
            // If cards are fetched, fetch layers for the first card
            if (myCards.length > 0) {
              fetchLayersForCard(myCards[0].id);
            }
          })
          .catch((error) => {
            console.error('Error fetching cards:', error);
            setCardsError('Failed to fetch cards');
          })
          .finally(() => setIsLoadingCards(false));
      }
    } else {
      setCards([]);
      setLayers([]);
    }
  }, [templateId]);

  

  // Helper function to fetch layers for a specific card
  const fetchLayersForCard = useCallback(async (templateId) => {
    // if (!templateId) return;

    
    console.log(templateId);
    setIsLoadingLayers(true);
    setLayersError(null);
    
    try {
      const token = localStorage.getItem("access_token");
      const response = await apiClient.get(`/layers/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log(response.data);
      
      setLayers(response.data.results);
      // setSelectedCardId(cardId);
    } catch (error) {
      console.error('Error fetching layers:', error);
      setLayersError('Failed to fetch layers');
      setLayers([]);
    } finally {
      setIsLoadingLayers(false);
    }
  }, []);

  // Handle card selection
  const handleCardSelect = useCallback((cardId) => {
    console.log(cardId);
    
    setSelectedCardId(cardId);
    fetchLayersForCard(cardId);
  }, [fetchLayersForCard]);

  const handleCancelClick = () => {
    setImageSrc(null);
    setPreviewUrl(null);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setCroppedAreaPixels(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = null; // Clear the file input
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImageSrc(URL.createObjectURL(file));
    }
  };

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      setImageSrc(URL.createObjectURL(file));
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive, opened } = useDropzone({
    accept: { "image/*": [] },
    onDrop,
    multiple: false,
    noClick: true, // We'll handle browse with a button
    noKeyboard: true,
  });


  const togglereplaceDrawer = (replaceOpen) => () => {
    setOpenReplace(replaceOpen);
  };



  const toggleDrawer = (newOpen) => () => {
    setOpenReplace(newOpen);
  };
  const toggleDrawerd = (newOpend) => () => {
    setOpenReplace(newOpend);
  };
  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 8,
    slidesToScroll: 8,
    initialSlide: 0,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          arrows: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          arrows: true,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          arrows: true,
        },
      },
    ],
  };
  var sliderSettings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 4,
    initialSlide: 0,
    arrows: true,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          arrows: true,
        },
      },
      {
        breakpoint: 890,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          arrows: true,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: true,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: true,
        },
      },
    ],
  };
  const cardsData = [
    { id: "01", text: "card" },
    { id: "02", text: "card" },
    { id: "03", text: "card" },
    { id: "04", text: "card" },
    { id: "05", text: "card" },
    { id: "06", text: "card" },
    { id: "07", text: "card" },
    { id: "08", text: "card" },
  ];

  const filterarea = [
    { id: "01", text: "Text" },
    { id: "02", text: "Images" },
    { id: "03", text: "Videos" },
    { id: "04", text: "Audio" },
  ];

  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const hasMultipleImages = images.length > 2;
  //scroll
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -300 : 300, // Adjust scroll distance
        behavior: "smooth",
      });
    }
  };

  const handleSave = () => {
    // Example: alert or call your save/crop function
    alert("Image saved!");
  };
  // Capture crop area
  const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  return (
    <>
      <Container style={{ marginTop: "80px" }}>
        <div className="mt-7 container">
          <Grid container spacing={3} className="mt-5 ">
            <Grid size={{ xs: 6, md: 6 }}>
              <div>
                <h2 className="fs-6 text-black">Editor Page</h2>
                <p className="fs-9">Editor for layers all Tempetessss.</p>
              </div>
              <div></div>
            </Grid>
            <Grid size={{ xs: 6 }} className="d-flex justify-content-end">
              <h2 className="mb-0 ">
                <Button variant="contained" disableElevation size="small">
                  Save Template
                </Button>{" "}
              </h2>
            </Grid>
          </Grid>
          {/**/}
          <div
            className="bg-white p-4 mb-1 rep-p-0"
            sx={{
              padding: { xs: 2 }, // Padding: 2 on extra-small, 3 on small, 5 on medium+
            }}
          >
            <div className="editiable-cards">
              {/*  */}
              <div className="editiable-cards-header">
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <div>
                      <p className="p-0 m-0 fs-9 text-black f-bold">
                        Templetes Design 000001{" "}
                      </p>
                      <p className="text-light fs-9">Editiable Cards.</p>
                    </div>
                    <div></div>
                  </Grid>
                  <Grid size={{ xs: 6 }} className="d-flex justify-content-end">
                    <h2 className="mb-0 ">
                      {/* <Button
                        variant="outlined"
                        href="#outlined-buttons"
                        onClick={toggleDrawerd(true)}
                        size="small"
                      >
                        Full Preview
                      </Button> */}
                    </h2>
                    <Drawer
                      open={opend}
                      onClose={toggleDrawerd(false)}
                      anchor="right"
                    >
                      <Box sx={{ padding: 4 }} className="modal-box w-xs-100">
                        <div className="d-flex justify-content-between modal-header">
                          <p className="mb-0">Video Templete Preview</p>
                          <div onClick={toggleDrawer(false)}>X</div>
                        </div>
                        <div className="mt-3 modal-body">
                          {/*  */}
                          <div className="select-cards d-flex justify-content-evenly gap-5 ">
                            {/* All Cards */}
                            <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                              <p className="p-0 m-0 fs-9">Full Preview </p>
                              <p className="p-0 m-0 fs-10 light-text">
                                ALl Card Render
                              </p>
                            </div>
                            {/* Indival Card */}
                            <div className="select-cards-info d-flex flex-column text-center mu-4">
                              <p className="p-0 m-0 fs-9">
                                Indival Card Preview
                              </p>
                              <p className="p-0 m-0 fs-10 light-text">
                                Selected Card Video Privew
                              </p>
                            </div>
                          </div>
                          {/* looping */}
                          {/* filter and modal */}
                          <div className="filter-info-slider mt-4">
                            <div className="d-flex justify-content-between align-items-center">
                              <span className="fs-8">
                                Full cards Templete Preview
                              </span>
                              <span className="fs-8">00 / 05</span>
                            </div>
                            {/* video */}
                            <div className="my-2">
                              <iframe
                                width="100%"
                                height="220"
                                src="https://www.youtube.com/embed/HJ3RNhoI24A"
                                title="Themeforest Licenses and Support - Metronic Admin Theme"
                                frameborder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerpolicy="strict-origin-when-cross-origin"
                                allowfullscreen
                              ></iframe>
                            </div>
                            <div>
                              {/*  */}
                              <div className="d-flex flex-row justify-content-between fs-7">
                                <span>Processing Wait</span>
                                <span className="light-text">62%</span>
                              </div>

                              <BorderLinearProgress
                                variant="determinate"
                                value={62}
                                className="mt-2"
                              />
                            </div>
                            <Button
                              variant="contained"
                              className="mt-3 fs-8 text-white"
                              href="/confirm-order"
                            >
                              Purches Now Template
                            </Button>
                          </div>
                        </div>
                      </Box>
                    </Drawer>
                  </Grid>
                </Grid>
              </div>
              {/* cards start */}
              <div className="slider-container">
                <Slider {...sliderSettings}>
                  {images.map((picloop, index) => (
                    <div
                      style={{
                        width: "340px",
                        height: "220px",
                        display: "inline-block",
                        marginRight: "20px",
                      }}
                      className="card-view-inner rounded fullwidth"
                      onClick={() => handleCardSelect(picloop.id)}
                    >
                      <div
                        style={{
                          width: "100%",
                        }}
                      >
                        <img
                          key={index}
                          src={picloop.pic}
                          alt={`img-${index}`}
                          style={{
                            width: "-webkit-fill-available",
                            height: "220px",
                            marginRight: "10px",
                            borderRadius: "10px",
                          }}
                        />
                      </div>

                      <div className="card-view-inner-top-left">
                        <div className="danger-card p-1 fs-9 text-white rounded d-flex align-items-center">
                          <span>
                            <PhotoSizeSelectActualIcon className="fs-8 p-0 m-0" />
                          </span>
                          <span className="mx-2">{picloop.name}</span>
                        </div>
                      </div>

                      <div className="card-view-inner-top-right">
                        <ul className="card-view-ul gap-2 ">
                          {/* <li className="bg-secondary">
                            <Link href="">
                              <DeleteOutlineIcon className="text-white fs-5" />
                            </Link>
                          </li>
                          <li className="bg-secondary">
                            <Link href="">
                              <CropFreeIcon className="text-white fs-5" />
                            </Link>
                          </li> */}
                        </ul>
                      </div>

                      <div className="card-view-inner-bottom-left">
                        <ul className="card-view-ul gap-2 ">
                          {/* <li sx={{}} className="bg-info">
                            <Link href="">
                              <LockOpenIcon className="text-white fs-5" />
                            </Link>
                          </li> */}
                          {/* <li sx={{}} className="bg-info">
                            <Link href="">
                              <VisibilityOffIcon className="text-white fs-5" />
                            </Link>
                          </li>
                          <li>
                            <Switch {...label} />
                          </li> */}
                        </ul>
                      </div>

                      <div className="card-view-inner-bottom-right">
                        <ul className="card-view-ul gap-2 ">
                          <li className="bg-secondary">
                            <Link href="" onClick={togglereplaceDrawer(true)}>
                              <Button variant="contained" size="small">
                                View
                              </Button>
                            </Link>

                            <Drawer
                              open={openreplace}
                              onClose={togglereplaceDrawer(false)}
                              anchor="right"
                            >
                              <Box
                                sx={{ width: 100, padding: 4 }}
                                className="modal-box w-xs-100"
                              >
                                <div className="d-flex justify-content-between modal-header">
                                  <p className="mb-0">Image Replacment</p>
                                  <Button onClick={togglereplaceDrawer(false)}>X</Button>
                                </div>
                                <div className="mt-2 modal-body">
                                  {/*  */}
                                  <h6 className="fs-9 text-light">
                                    Choose File From
                                  </h6>
                                  <div className="select-cards d-flex justify-content-evenly gap-3 ">
                                    <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                                      <p className="p-0 m-0 fs-9">My Upload</p>
                                    </div>

                                    <div className="select-cards-info d-flex flex-column text-center mu-4 cursor-pointer">
                                      <p className="p-0 m-0 fs-9 ">Gallery</p>
                                    </div>

                                    <div className="select-cards-info d-flex flex-column text-center mu-4 cursor-pointer">
                                      <p className="p-0 m-0 fs-9">Stock</p>
                                    </div>
                                  </div>

                                  <h6 className="fs-8 mt-2 text-light">
                                    Preview Player
                                  </h6>

                                  <div className="preview-player">
                                    <div></div>
                                  </div>

                                  <div className="d-flex justify-content-between mt-2">
                                    <Button
                                      variant="contained"
                                      disableElevation
                                      className="fs-9 bg-danger"
                                      size="small"
                                    >
                                      Cancel
                                    </Button>
                                    <Button
                                      variant="contained"
                                      disableElevation
                                      className="fs-9"
                                      size="small"
                                    >
                                      Replace
                                    </Button>
                                  </div>
                                </div>
                              </Box>
                            </Drawer>
                          </li>
                        </ul>
                      </div>
                    </div>
                  ))}
                </Slider>
              </div>
              <div className="slider-container counter-slider">
                {/* <Slider {...settings}>
                  {cardsData.map((card, index) => (
                    <div key={index}>
                      <div className="m-2  editiable-cards-container-box">
                        <h5 className="mb-0 fs-4">{card.id}</h5>
                        <p className="mb-0 fs-7 text-light">{card.text}</p>
                      </div>
                    </div>
                  ))}
                </Slider> */}
              </div>
            </div>
          </div>

          {/*  */}
          <div className="bg-white p-4 rounded">
            {/*  */}
            <Grid container spacing={3}>
              <Grid size={{ xs: 8, md: 6 }}>
                <div>
                  <p className="p-0 m-0">Card 01</p>
                  {/* <p className="text-light fs-7">Card In side layers list.</p> */}
                </div>
                <div></div>
              </Grid>
              <Grid
                size={{ xs: 4, md: 6 }}
                className="d-flex justify-content-end align-items-center"
              >
                <div className="d-flex">
                  <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                    <Tabs
                      value={value}
                      onChange={handleChange}
                      aria-label="basic tabs example"
                    >
                      <Tab icon={<AppsIcon />} {...a11yProps(0)} />
                      <Tab icon={<TableRowsIcon />} {...a11yProps(1)} />
                    </Tabs>
                  </Box>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    open={open}
                    onClick={toggleDrawer(true)}
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-light cursor-pointer filter-gap-top"
                  >
                    <path
                      d="M19.0759 3H4.72777C3.95892 3 3.47768 3.83148 3.86067 4.49814L8.56967 12.6949C9.17923 13.7559 9.5 14.9582 9.5 16.1819V19.5072C9.5 20.2189 10.2223 20.7028 10.8805 20.432L13.8805 19.1977C14.2553 19.0435 14.5 18.6783 14.5 18.273V13.8372C14.5 12.8089 14.8171 11.8056 15.408 10.964L19.8943 4.57465C20.3596 3.912 19.8856 3 19.0759 3Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                  {/* Filter */}
                  <Drawer
                    open={open}
                    onClose={toggleDrawer(false)}
                    anchor="right"
                    className="modal-drawer"
                  >
                    <Box
                      sx={{ width: 100, padding: 4 }}
                      className="modal-box w-xs-100"
                    >
                      <div className="d-flex justify-content-between modal-header">
                        <p className="mb-0">Select Filters Options</p>
                        <div onClick={toggleDrawer(false)}>X</div>
                      </div>
                      <div className="mt-3 modal-body">
                        <p className="fs-5 m-0 fs-7 text-black">
                          Select Filters
                        </p>
                        <p className="fs-9 fs-9 light-text">
                          Select View Fliters
                        </p>
                        {/*  */}
                        <div className="select-cards d-flex justify-content-evenly gap-5 ">
                          {/* All Cards */}
                          <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                            <p className="p-0 m-0 fs-9">Select Filters</p>
                            <p className="p-0 m-0 fs-10 light-text">
                              {" "}
                              Select View Fliters
                            </p>
                          </div>
                          {/* Indival Card */}
                          <div className="select-cards-info d-flex flex-column text-center mu-4">
                            <p className="p-0 m-0 fs-9">Indival Card</p>
                            <p className="p-0 m-0 fs-10 light-text">
                              Indival Card Filter
                            </p>
                          </div>
                        </div>
                        {/* looping */}
                        {/* filter and modal */}
                        <div className="filter-info-slider mt-4">
                          <Slider {...settings}>
                            {filterarea.map((card, index) => (
                              <div key={index}>
                                <div className="m-2  editiable-cards-container-box">
                                  <h5 className="mb-0 fs-4 text-black-50">
                                    {card.id}
                                  </h5>
                                  <p className="mb-0 fs-7 light-text">
                                    {card.text}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </Slider>
                        </div>
                      </div>
                    </Box>
                  </Drawer>
                </div>
              </Grid>
            </Grid>
            <Box sx={{ width: "100%" }}>
              <CustomTabPanel value={value} index={0}>
                <Grid container spacing={2}>
                  {isLoadingLayers ? (
                    <Grid size={{ xs: 12 }}>
                      <div className="text-center py-4">
                        <CircularProgress />
                        <p>Loading layers...</p>
                      </div>
                    </Grid>
                  ) : layersError ? (
                    <Grid size={{ xs: 12 }}>
                      <Alert severity="error">{layersError}</Alert>
                    </Grid>
                  ) : layers.length > 0 ? (
                    layers.map((layer, index) => (
                      <Grid key={layer.id} size={{ xs: 12, md: 4, lg: 4 }} className="card-view">
                        <div className="card-view-inner rounded">
                          <img
                            src={layer.image || "../../images/Wallpapers.png"}
                            alt={`layer-${layer.id}`}
                            style={{
                              backgroundSize: "cover",
                              backgroundPosition: "center",
                              backgroundRepeat: "no-repeat",
                              width: "100%",
                              height: "auto",
                              objectFit: "cover",
                            }}
                          />
                          
                          {/* Top left - Layer info */}
                          <div className="card-view-inner-top-left">
                            <div className="danger-card p-1 fs-9 text-white rounded d-flex align-items-center">
                              <span>
                                <PhotoSizeSelectActualIcon className="fs-8 p-0 m-0" />
                              </span>
                              <span className="mx-2">{layer.name || `Layer ${layer.id}`}</span>
                            </div>
                          </div>

                          {/* Top right - Delete & Crop */}
                          <div className="card-view-inner-top-right">
                            <ul className="card-view-ul gap-2">
                              <li className="bg-secondary">
                                <Link href="">
                                  <DeleteOutlineIcon className="text-white fs-5" />
                                </Link>
                              </li>
                              <li className="bg-secondary">
                                <Link href="">
                                  <CropFreeIcon className="text-white fs-5" />
                                </Link>
                              </li>
                            </ul>
                          </div>

                          {/* Bottom left - Controls */}
                          <div className="card-view-inner-bottom-left">
                            <ul className="card-view-ul gap-2">
                              <li className="bg-info">
                                <Link href="">
                                  <LockOpenIcon className="text-white fs-5" />
                                </Link>
                              </li>
                              <li className="bg-info">
                                <Link href="">
                                  <VisibilityOffIcon className="text-white fs-5" />
                                </Link>
                              </li>
                              <li>
                                <Switch {...label} />
                              </li>
                            </ul>
                          </div>

                          {/* Bottom right - Edit & Status */}
                          <div className="card-view-inner-bottom-right">
                            <ul className="card-view-ul gap-2">
                              <li className="bg-info">
                                <Link href="">
                                  <TaskAltIcon className="text-white fs-5" />
                                </Link>
                              </li>
                              <li className="bg-secondary">
                                <Link href="" onClick={togglereplaceDrawer(true)}>
                                  <EditIcon className="text-white fs-5" />
                                </Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </Grid>
                    ))
                  ) : selectedCardId ? (
                    <Grid size={{ xs: 12 }}>
                      <Alert severity="info">No layers found for this card</Alert>
                    </Grid>
                  ) : (
                    <Grid size={{ xs: 12 }}>
                      <Alert severity="info">Please select a card to view its layers</Alert>
                    </Grid>
                  )}
                </Grid>
              </CustomTabPanel>
              <CustomTabPanel value={value} index={1}>
                <div className="table-responsive">
                  <table className="table fs-8">
                    <thead>
                      <tr className="light-text fs-8">
                        <th>Layers</th>
                        <th>File Path / Size</th>
                        <th>Upload Status</th>
                        <th>Edit</th>
                        <th>AE Controls</th>
                        <th>Info</th>
                        <th>Web Publish</th>
                        <th>Required</th>
                      </tr>
                    </thead>
                    <tbody>
                      {isLoadingLayers ? (
                        <tr>
                          <td colSpan="8" className="text-center py-4">
                            <CircularProgress />
                          </td>
                        </tr>
                      ) : layersError ? (
                        <tr>
                          <td colSpan="8" className="text-center text-danger py-4">
                            {layersError}
                          </td>
                        </tr>
                      ) : layers.length > 0 ? (
                        layers.map((layer) => (
                          <tr key={layer.id}>
                            <th scope="row" className="light-text">
                              <div className="d-flex flex-start">
                                <div className="layer-pic d-flex justify-center align-items-center">
                                  <TitleIcon />
                                </div>
                                <div className="d-flex flex-column mx-2">
                                  <div>{layer.name || `Layer ${layer.id}`}</div>
                                  {layer.required && (
                                    <p className="text-danger font-weight-normal">Required</p>
                                  )}
                                </div>
                              </div>
                            </th>
                            <td className="light-text">
                              <div className="d-flex flex-column">
                                <div>{layer.file_path || 'Gallery Images'}</div>
                                <div>{layer.file_size || '38 MB'}</div>
                              </div>
                            </td>
                            <td className="light-text">
                              <div className="d-flex flex-column">
                                <div className="badge badge-success">Success</div>
                                <div>{layer.uploaded_at || '21 June 2024, 07:35 PM'}</div>
                              </div>
                            </td>
                            <td className="light-text">
                              <Button
                                variant="contained"
                                size="small"
                                className="fs-9"
                                onClick={handlemodalOpen}
                              >
                                Upload Image
                              </Button>
                            </td>
                            <td className="light-text">
                              <ul className="control-ul">
                                <li><LockOpenIcon className="text-light fs-5" /></li>
                                <li><VisibilityOffIcon className="text-light fs-5" /></li>
                                <li><DeleteOutlineIcon className="text-light fs-5" /></li>
                              </ul>
                            </td>
                            <td className="light-text">
                              <InfoIcon className="fs-3" />
                            </td>
                            <td className="light-text">
                              <Switch {...label} />
                            </td>
                            <td className="light-text">
                              <Switch checked={layer.required} {...label} />
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="8" className="text-center py-4">
                            {selectedCardId 
                              ? "No layers found for this card" 
                              : "Please select a card to view its layers"
                            }
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </CustomTabPanel>
            </Box>
            {/*  */}
          </div>
        </div>
      </Container>
    </>
  );
};
export default EditPage;
