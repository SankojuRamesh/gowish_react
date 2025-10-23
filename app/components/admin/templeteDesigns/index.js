"use client";
import React, { useEffect, useState } from "react";

import {
  Container,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import Button from "@mui/material/Button";
import TableRowsIcon from "@mui/icons-material/TableRows";

import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid2";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from "next/link";
import AppsIcon from "@mui/icons-material/Apps";
import PhotoSizeSelectActualIcon from "@mui/icons-material/PhotoSizeSelectActual";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import CropFreeIcon from "@mui/icons-material/CropFree";
import EditIcon from "@mui/icons-material/Edit";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import AddIcon from "@mui/icons-material/Add";
import Switch from "@mui/material/Switch";
import TitleIcon from "@mui/icons-material/Title";
import InfoIcon from "@mui/icons-material/Info";
import Modal from "@mui/material/Modal";
import Typography from "@mui/material/Typography";
import Badge from "@mui/material/Badge";
import LayersIcon from "@mui/icons-material/Layers";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import AppsRoundedIcon from "@mui/icons-material/AppsRounded";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import ViewListRoundedIcon from "@mui/icons-material/ViewListRounded";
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

import LockIcon from "@mui/icons-material/Lock";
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

const EditPage = (props) => {
  const [opencard, setOpenCard] = React.useState(false);

  const toggleDrawercard = (newcardOpen) => () => {
    setOpenCard(newcardOpen);
  };

  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  // review status
  const [openreview, setOpenReview] = React.useState(false);

  const togglereviewDrawer = (newreviewOpen) => () => {
    setOpenReview(newreviewOpen);
  };
  // modal box

  const [openlayer, setOpenLayer] = React.useState(false);

  const toggleLayerDrawer = (newlayerOpen) => () => {
    setOpenLayer(newlayerOpen);
  };

  const [openreplace, setOpenReplace] = React.useState(false);

  const togglereplaceDrawer = (replaceOpen) => () => {
    setOpenReplace(replaceOpen);
  };

  const [openmodal, setOpenmodal] = React.useState(false);
  const handlemodalOpen = () => setOpenmodal(true);
  const handlemodalClose = () => setOpenmodal(false);

  const [open, setOpen] = React.useState(false);
  const [opend, setOpend] = React.useState(false);
  const [card, setCard] = React.useState(false);

  const [cardpreviewopen, setcardpreviewopen] = React.useState(false);

  const cardinfo = (cardOpen) => () => {
    setCard(cardOpen);
  };

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };
  const toggleDrawerd = (newOpend) => () => {
    setOpend(newOpend);
  };

  const togglecardpreview = (cardnewopen) => () => {
    setcardpreviewopen(cardnewopen);
  };

  var settings = {
    dots: false,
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

  const filterareaviews = [
    { id: "28", text: "Text" },
    { id: "294", text: "Images" },
    { id: "78", text: "Videos" },
    { id: "01", text: "Audio" },
  ];

  const label = { inputProps: { "aria-label": "Switch demo" } };

  const [tabvalue, setTabValue] = React.useState("1");

  const tabhandleChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <>
      <Container style={{ marginTop: "100px" }}>
        <div className="mt-7 container">
          <Grid container spacing={3} className="mt-5 ">
            <Grid size={{ xs: 6, md: 6 }}>
              <div>
                <h2 className="fs-6 text-black">Templetes Design 000001</h2>
                <p className="fs-9">Editiable Cards.</p>
              </div>
              <div></div>
            </Grid>
            <Grid
              size={{ xs: 6, md: 6 }}
              className="d-flex justify-content-end"
            >
              <div>
                <Button
                  variant="contained"
                  disableElevation
                  size="small"
                  onClick={togglereviewDrawer(true)}
                  className="m-0 dashed-button"
                >
                  Review Status
                </Button>
              </div>
              {/* review status */}
              <Drawer
                open={openreview}
                onClose={togglereviewDrawer(false)}
                anchor="right"
              >
                <Box
                  sx={{ width: 100, padding: 4 }}
                  className="modal-box w-xs-100"
                >
                  <div className="d-flex justify-content-between modal-header">
                    <p className="mb-0">Feed back Templete Review Status</p>
                    <div onClick={toggleDrawer(false)}>X</div>
                  </div>
                  <div className="mt-3 modal-body">
                    {/*  */}
                    <h6 className="fs-8">Thumbile Remnder</h6>
                    <div className="select-cards d-flex justify-content-evenly gap-5 ">
                      <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                        <Link className="p-0 m-0 fs-9" href="">
                          Video Render
                        </Link>
                      </div>

                      <div className="select-cards-info d-flex flex-column text-center mu-4">
                        <Link className="p-0 m-0 fs-9" href="">
                          Image Render
                        </Link>
                      </div>
                    </div>
                    <h6 className="fs-8 mt-3">Templetes Design 000001</h6>
                    <div className="preview-player"></div>
                    <div class="mb-3">
                      <label class="form-label fs-9 mt-2">
                        Select Templete Review Status
                      </label>
                      <select
                        class="form-select  fs-9"
                        aria-label="Default select example"
                      >
                        <option selected>Select a Status ...</option>
                        <option value="1">Rejected</option>
                        <option value="2">Hold</option>
                        <option value="3">Publish</option>
                      </select>
                    </div>

                    <div class="mb-3">
                      <label class="form-label fs-9">
                        Select Templete Review Status
                      </label>
                      <select
                        class="form-select fs-9"
                        aria-label="Default select example"
                      >
                        <option selected>Select a Rejected Stauts ...</option>
                        <option value="1"> Unwanted Layers Removed</option>
                        <option value="2">Look Not Good</option>
                        <option value="3">Animation Check</option>
                      </select>
                    </div>

                    <div class="mb-3">
                      <label class="form-label fs-9">Rejected Note</label>
                      <textarea
                        class="form-control fs-9"
                        id="exampleFormControlTextarea1"
                        rows="3"
                        placeholder="Rejected Note"
                      ></textarea>
                      <label className="fs-8 light-text">
                        Write Rejected Comments
                      </label>
                      <Button
                        variant="contained"
                        size="small"
                        className="w-100 mt-3"
                      >
                        Large
                      </Button>
                    </div>
                  </div>
                </Box>
              </Drawer>
            </Grid>
          </Grid>
          {/**/}

          {/* videos header */}
          <div className="editiable-cards-header mt-3">
            <Grid container spacing={3}>
              <Grid size={{ xs: 6, md: 6 }}>
                <div>
                  <p className="p-0 m-0 fs-9 text-black f-bold">Cards Groups</p>
                  <p className="text-light fs-9">Editiable Cards.</p>
                </div>
                <div></div>
              </Grid>
              <Grid size={{ xs: 6 }} className="d-flex justify-content-end">
                <h2 className="mb-0 ">
                  <Link href="" onClick={toggleDrawerd(true)}>
                    <FilterAltIcon />
                  </Link>
                </h2>
                <Drawer
                  open={opend}
                  onClose={toggleDrawerd(false)}
                  anchor="right"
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
                      {/*  */}
                      <div className="select-cards d-flex justify-content-evenly gap-5 ">
                        {/* All Cards */}
                        <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                          <p className="p-0 m-0 fs-9"> All Group Card</p>
                          <p className="p-0 m-0 fs-10 light-text">
                            {" "}
                            Select View Fliters
                          </p>
                        </div>
                        {/* Indival Card */}
                        <div className="select-cards-info d-flex flex-column text-center mu-4">
                          <p className="p-0 m-0 fs-9">All Group Requied </p>
                          <p className="p-0 m-0 fs-10 light-text ">
                            Mandetery Layers Updates
                          </p>
                        </div>
                      </div>
                      {/* looping */}
                      {/* filter and modal */}
                      <div className="filter-info-slider mt-4">
                        <Slider {...settings}>
                          {filterareaviews.map((card, index) => (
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
              </Grid>
            </Grid>
          </div>

          <div
            className="bg-white p-4 mb-1"
            sx={{
              padding: {
                xs: 2, // Padding for small screens (mobile)
                sm: 4, // Padding for tablets
                md: 6, // Padding for desktops
                lg: 8, // Large screens
                xl: 10, // Extra large screens
              },
            }}
          >
            <div className="editiable-cards">
              {/*  */}
              {/* cards start */}

              <Grid container spacing={2}>
                {/* card 1 */}
                <Grid size={{ xs: 12, md: 4, lg: 4 }} className="card-view ">
                  <div className="card-view-inner rounded">
                    <img
                      src="../../images/Wallpapers.png"
                      alt="user"
                      style={{
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                        width: "100%",
                        height: "100%",
                      }}
                    />
                    {/* top left */}
                    <div className="card-view-inner-top-left">
                      <div className="danger-card p-1 fs-9 text-white rounded d-flex align-items-center">
                        <span className="mx-2">Card 1</span>
                      </div>
                      <p className="p-0 m-0 fs-8 mt-1">05 SEC</p>
                    </div>
                    {/* top right */}
                    <div className="card-view-inner-top-right">
                      <ul className="card-view-ul gap-2 ">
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
                    {/* left bottom */}
                    <div className="card-view-inner-bottom-left">
                      <ul className="card-view-ul gap-2 ">
                        <li sx={{}} className="bg-info text-white fs-8 px-2">
                          01 - 120
                        </li>
                        <li className="bg-secondary">
                          <Link href="">
                            <LockOpenIcon className="text-white fs-5" />
                          </Link>
                        </li>
                        <li className="bg-secondary">
                          <Link href="">
                            <VisibilityOffIcon className="text-white fs-5" />
                          </Link>
                        </li>

                        <li>
                          <Switch {...label} />
                        </li>
                      </ul>
                    </div>
                    {/* right bottom */}
                    <div className="card-view-inner-bottom-right">
                      <ul className="card-view-ul gap-2 ">
                        <li className="bg-secondary">
                          <Button variant="contained" className="p-1">
                            Edit
                          </Button>
                        </li>
                      </ul>
                    </div>
                  </div>
                </Grid>

                {/* card 1 */}
                <Grid size={{ xs: 12, md: 4, lg: 4 }} className="card-view ">
                  <div className="card-view-inner rounded">
                    <img
                      src="../../images/LoginWallpaper.png"
                      alt="user"
                      style={{
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                        width: "100%",
                        height: "100%",
                      }}
                    />
                    {/* top left */}
                    <div className="card-view-inner-top-left">
                      <div className="danger-card p-1 fs-9 text-white rounded d-flex align-items-center">
                        <span className="mx-2">Card 2</span>
                      </div>
                      <p className="p-0 m-0 fs-8 mt-1">05 SEC</p>
                    </div>
                    {/* top right */}
                    <div className="card-view-inner-top-right">
                      <ul className="card-view-ul gap-2 ">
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
                    {/* left bottom */}
                    <div className="card-view-inner-bottom-left">
                      <ul className="card-view-ul gap-2 ">
                        <li sx={{}} className="bg-info text-white fs-8 px-2">
                          120 - 240
                        </li>
                        <li className="bg-secondary">
                          <Link href="">
                            <LockOpenIcon className="text-white fs-5" />
                          </Link>
                        </li>
                        <li className="bg-secondary">
                          <Link href="">
                            <VisibilityOffIcon className="text-white fs-5" />
                          </Link>
                        </li>
                        <li>
                          <Switch {...label} />
                        </li>
                      </ul>
                    </div>
                    {/* right bottom */}
                    <div className="card-view-inner-bottom-right">
                      <ul className="card-view-ul gap-2 ">
                        {/* <li className="bg-secondary">
                          <Link href="">
                            <AddIcon
                              className="text-white fs-5"
                              onClick={cardinfo(true)}
                            />
                          </Link>

                          <Drawer
                            open={card}
                            onClose={cardinfo(false)}
                            anchor="right"
                          >
                            <Box
                              sx={{ width: 100, padding: 4 }}
                              className="modal-box w-xs-100"
                            >
                              <div className="d-flex justify-content-between modal-header">
                                <p className="mb-0">Card Inofrrmation</p>
                                <div onClick={cardinfo(false)}>X</div>
                              </div>
                              <div className="mt-3 modal-body">
                                <p className="fs-8">Preview Player</p>
                                <div className="player-preview mb-3 rounded"></div>

                                <h6 className="fs-8">Card Details</h6>
                                <ul className="card-details-list fs-8">
                                  <li>
                                    <span className="text-light">
                                      Card Type
                                    </span>
                                    <span className="black-500">Group</span>
                                  </li>
                                  <li>
                                    <span className="text-light">
                                      Group Card Name
                                    </span>
                                    <span className="black-500">
                                      Tempelte Design 0001
                                    </span>
                                  </li>
                                  <li>
                                    <span className="text-light">
                                      Card Name
                                    </span>
                                    <span className="black-500">Layers 01</span>
                                  </li>
                                </ul>

                                <h6 className="fs-8">Card Size</h6>
                                <ul className="card-details-list fs-8 ">
                                  <li>
                                    <span className="text-light">
                                      Card View
                                    </span>
                                    <span className="black-500">
                                      Landscape [ 16:9 ]
                                    </span>
                                  </li>
                                  <li>
                                    <span className="text-light">
                                      Card Name
                                    </span>
                                    <span className="black-500">Full hd</span>
                                  </li>
                                  <li>
                                    <span className="text-light">Width</span>
                                    <span className="black-500">1920</span>
                                  </li>
                                  <li>
                                    <span className="text-light">Heifht</span>
                                    <span className="black-500">1080</span>
                                  </li>
                                </ul>

                                <h6 className="fs-8">Card Frame Rate</h6>

                                <ul className="card-details-list fs-8 text-light">
                                  <li>
                                    <span className="text-light">
                                      Frame Per sec
                                    </span>
                                    <span className="black-500">24</span>
                                  </li>
                                </ul>
                                <h6 className="fs-8">
                                  Card Workarea Timline Status
                                </h6>
                                <ul className="card-details-list fs-8">
                                  <li>
                                    <span className="text-light">
                                      Start Time
                                    </span>
                                    <span className="black-500">1</span>
                                  </li>
                                  <li>
                                    <span className="text-light">End Time</span>
                                    <span className="black-500">120</span>
                                  </li>
                                </ul>
                                <h6 className="fs-8">Card Duratation</h6>
                                <ul className="card-details-list fs-8 ">
                                  <li>
                                    <span className="text-light">Frames</span>
                                    <span className="black-500">1</span>
                                  </li>
                                  <li>
                                    <span className="text-light">Sec</span>
                                    <span className="black-500">5</span>
                                  </li>
                                  <li>
                                    <span className="text-light">Min</span>
                                    <span className="black-500">0.083</span>
                                  </li>
                                </ul>

                                <h6 className="fs-8">Layer Mode</h6>
                                <ul className="card-details-list fs-8 ">
                                  <li>
                                    <span className="text-light">Mode</span>
                                    <span className="black-500">Normal</span>
                                  </li>
                                  <li>
                                    <span className="text-light">
                                      Layer Opticity
                                    </span>
                                    <span className="black-500"> 100%</span>
                                  </li>
                                </ul>
                              </div>
                            </Box>
                          </Drawer>
                        </li> */}
                        <li className="bg-secondary">
                          <Button variant="contained" className="p-1">
                            Edit
                          </Button>
                        </li>
                      </ul>
                    </div>
                  </div>
                </Grid>
              </Grid>
            </div>
          </div>

          {/*  */}

          {/*  */}

          {/*  */}

          <div className="bg-white p-4 rounded">
            {/*  */}
            <Grid container spacing={3}>
              <Grid size={{ xs: 8, md: 6 }}>
                <div>
                  <p className="p-0 m-0">Card 01</p>
                  <p className="text-light fs-7">Card In side layers list.</p>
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
                  <Grid
                    container
                    spacing={{ xs: 2, md: 3 }}
                    className="mb-3 w-100"
                  >
                    {/* card 1 */}
                    <Grid
                      size={{ xs: 12, md: 4, lg: 4 }}
                      className="card-view "
                    >
                      <div className="card-view-inner rounded">
                        <img
                          src="../../images/Wallpapers.png"
                          alt="user"
                          style={{
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat",
                            width: "100%",
                            height: "100%",
                          }}
                        />
                        {/* top left */}
                        <div className="card-view-inner-top-left">
                          <div className="danger-card p-1 fs-9 text-white rounded d-flex align-items-center">
                            <span>
                              <PhotoSizeSelectActualIcon className="fs-8 p-0 m-0" />
                            </span>
                            <span className="mx-2">Layer 54</span>
                          </div>
                        </div>
                        {/* top right */}
                        <div className="card-view-inner-top-right">
                          <ul className="card-view-ul gap-2 ">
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
                        {/* left bottom */}
                        <div className="card-view-inner-bottom-left">
                          <ul className="card-view-ul gap-2 ">
                            <li sx={{}} className="bg-info">
                              <Link href="">
                                <LockOpenIcon className="text-white fs-5" />
                              </Link>
                            </li>
                            <li sx={{}} className="bg-info">
                              <Link href="">
                                <VisibilityOffIcon className="text-white fs-5" />
                              </Link>
                            </li>
                            <li>
                              <Switch {...label} />
                            </li>
                          </ul>
                        </div>
                        {/* right bottom */}
                        <div className="card-view-inner-bottom-right">
                          <ul className="card-view-ul gap-2 ">
                            <li className="bg-info">
                              <Link href="">
                                <TaskAltIcon className="text-white fs-5" />
                              </Link>
                            </li>
                            <li className="bg-secondary">
                              <Link href="" onClick={togglereplaceDrawer(true)}>
                                <EditIcon className="text-white fs-5" />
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
                                    <div onClick={toggleDrawer(false)}>X</div>
                                  </div>
                                  <div className="mt-2 modal-body">
                                    {/*  */}
                                    <h6 className="fs-9 text-light">
                                      Choose File From
                                    </h6>
                                    <div className="select-cards d-flex justify-content-evenly gap-3 ">
                                      {/* All Cards */}
                                      <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                                        <p className="p-0 m-0 fs-9">
                                          My Upload
                                        </p>
                                      </div>
                                      {/* Indival Card */}
                                      <div className="select-cards-info d-flex flex-column text-center mu-4 cursor-pointer">
                                        <p className="p-0 m-0 fs-9 ">Gallery</p>
                                      </div>

                                      {/* Indival Card */}
                                      <div className="select-cards-info d-flex flex-column text-center mu-4 cursor-pointer">
                                        <p className="p-0 m-0 fs-9">Stock</p>
                                      </div>
                                    </div>

                                    <h6 className="fs-8 mt-2 text-light">
                                      Preview Player
                                    </h6>
                                    {/* preview area */}
                                    <div className="preview-player">
                                      <div></div>
                                    </div>
                                    {/* buttons */}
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
                    </Grid>
                    {/* card 2 */}
                    <Grid
                      size={{ xs: 12, md: 4, lg: 4 }}
                      className="card-view "
                    >
                      <div className="card-view-inner rounded">
                        <img
                          src="../../images/Wallpapers.png"
                          alt="user"
                          style={{
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat",
                            width: "100%",
                            height: "100%",
                          }}
                        />
                        {/* top left */}
                        <div className="card-view-inner-top-left">
                          <div className="danger-card p-1 fs-9 text-white rounded d-flex align-items-center">
                            <span>
                              <PhotoSizeSelectActualIcon className="fs-8 p-0 m-0" />
                            </span>
                            <span className="mx-2">Layer 54</span>
                          </div>
                        </div>
                        {/* top right */}
                        <div className="card-view-inner-top-right">
                          <ul className="card-view-ul gap-2 ">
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
                        {/* left bottom */}
                        <div className="card-view-inner-bottom-left">
                          <ul className="card-view-ul gap-2 ">
                            <li sx={{}} className="bg-info">
                              <Link href="">
                                <LockOpenIcon className="text-white fs-5" />
                              </Link>
                            </li>
                            <li sx={{}} className="bg-info">
                              <Link href="">
                                <VisibilityOffIcon className="text-white fs-5" />
                              </Link>
                            </li>
                            <li>
                              <Switch {...label} />
                            </li>
                          </ul>
                        </div>
                        {/* right bottom */}
                        <div className="card-view-inner-bottom-right">
                          <ul className="card-view-ul gap-2 ">
                            <li className="bg-info">
                              <Link href="">
                                <TaskAltIcon className="text-white fs-5" />
                              </Link>
                            </li>
                            <li className="bg-secondary">
                              <Link href="" onClick={togglereplaceDrawer(true)}>
                                <Button
                                  variant="contained"
                                  disableElevation
                                  className="p-1"
                                >
                                  Edit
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
                                    <div onClick={toggleDrawer(false)}>X</div>
                                  </div>
                                  <div className="mt-2 modal-body">
                                    {/*  */}
                                    <h6 className="fs-9 text-light">
                                      Choose File From
                                    </h6>
                                    <div className="select-cards d-flex justify-content-evenly gap-3 ">
                                      {/* All Cards */}
                                      <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                                        <p className="p-0 m-0 fs-9">
                                          My Upload
                                        </p>
                                      </div>
                                      {/* Indival Card */}
                                      <div className="select-cards-info d-flex flex-column text-center mu-4 cursor-pointer">
                                        <p className="p-0 m-0 fs-9 ">Gallery</p>
                                      </div>

                                      {/* Indival Card */}
                                      <div className="select-cards-info d-flex flex-column text-center mu-4 cursor-pointer">
                                        <p className="p-0 m-0 fs-9">Stock</p>
                                      </div>
                                    </div>

                                    <h6 className="fs-8 mt-2 text-light">
                                      Preview Player
                                    </h6>
                                    {/* preview area */}
                                    <div className="preview-player">
                                      <div></div>
                                    </div>
                                    {/* buttons */}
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
                    </Grid>
                  </Grid>
                </Grid>
              </CustomTabPanel>
              <CustomTabPanel value={value} index={1}>
                <div className="table-responsive">
                  <table className="table fs-8">
                    <thead>
                      <tr className="light-text fs-8">
                        <th scope="col " className="light-text">
                          Layers
                        </th>
                        <th scope="col " className="light-text fs-8">
                          File Path / Size
                        </th>
                        <th scope="col " className="light-text  fs-8">
                          Upload Status
                        </th>
                        <th scope="col " className="light-text fs-8">
                          Edit
                        </th>
                        <th scope="col " className="light-text fs-8">
                          AE Controls
                        </th>
                        <th scope="col" className="light-text fs-8">
                          Info
                        </th>
                        <th scope="col " className="light-text fs-8">
                          Web Publish
                        </th>
                        <th scope="col " className="light-text fs-8">
                          Requied
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row" className="light-text">
                          <div className="d-flex flex-start ">
                            <div className="layer-pic d-flex justify-center align-items-center">
                              <TitleIcon />
                            </div>
                            {/*  */}
                            <div className="d-flex flex-column mx-2">
                              <div className="">Layer Name 001</div>
                              <p className="text-danger font-weight-normal">
                                Requied
                              </p>
                            </div>
                          </div>
                        </th>
                        <td className="light-text">
                          <div className="d-flex flex-column ">
                            <div className="">Gallery Images</div>
                            <div>38 Mb</div>
                          </div>
                        </td>
                        <td className="light-text">
                          <div className="d-flex flex-column ">
                            <div
                              color="secondary"
                              className=" badge-light-dark "
                            >
                              Sucess
                            </div>
                            <div>21 June 2024,07:35 PM</div>
                          </div>
                        </td>
                        <td className="light-text">
                          <div className="d-flex flex-start align-items-center">
                            <div className="layer-pic d-flex justify-center align-items-center">
                              <TitleIcon />
                            </div>
                            {/*  */}
                            <div className="d-flex flex-column mx-2">
                              <Button
                                variant="contained"
                                size="small"
                                className="fs-9"
                                onClick={handlemodalOpen}
                              >
                                Upload Image
                              </Button>

                              <Modal
                                open={openmodal}
                                onClose={handlemodalClose}
                                aria-labelledby="modal-modal-title"
                                aria-describedby="modal-modal-description"
                              >
                                <Box sx={style} className="text-center">
                                  <div className="modal-header-area">
                                    <p className="font-weight-bold">
                                      Upload image
                                    </p>
                                  </div>
                                  <div>
                                    <Button variant="contained">
                                      Choose File
                                    </Button>
                                  </div>
                                  {/* preview here */}
                                  <div className=" mt-2  rounded modal-body-area">
                                    <div className="preview-area d-flex justify-content-center align`-items-center">
                                      Preview will appear here.
                                    </div>
                                    {/* edit text start*/}
                                    <div></div>
                                    {/* edit text end*/}
                                  </div>
                                  <div className="modal-footer"></div>
                                  <Button
                                    variant="contained"
                                    className="w-100 mt-2"
                                  >
                                    Submit
                                  </Button>
                                </Box>
                              </Modal>
                            </div>
                          </div>
                        </td>
                        <th className="light-text ">
                          <div className="d-flex align-items-center">
                            <ul className="control-ul">
                              <li>
                                <Link href="">
                                  <LockOpenIcon className="text-dark-500 fs-5 text-light" />
                                </Link>
                              </li>
                              <li>
                                <Link href="">
                                  <VisibilityOffIcon className="text-dark fs-5 text-light" />
                                </Link>
                              </li>
                              <li>
                                <Link href="">
                                  <DeleteOutlineIcon className="text-dark fs-5 text-light" />
                                </Link>
                              </li>
                            </ul>
                          </div>
                        </th>
                        <td className="light-text">
                          <div className="d-flex justify-content-center align-items-center">
                            <InfoIcon className="fs-3" />
                          </div>
                        </td>
                        <td className="light-text">
                          <Switch {...label} />
                        </td>
                        <td className="light-text">
                          <Switch {...label} />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CustomTabPanel>
            </Box>
            {/*  */}
          </div>

          {/* table view */}
          <div className="bg-white p-4 rounded mt-2">
            <Grid container spacing={3}>
              <Grid size={{ xs: 6, md: 6 }}>
                <div className="d-flex justify-content-conter flex-column">
                  <p className="p-0 m-0 fs-9 text-black f-bold">Cards Groups</p>
                  <p className="text-light fs-9">Editiable Cards.</p>
                </div>
                <div></div>
              </Grid>
              <Grid
                size={{ xs: 6 }}
                className="d-flex justify-content-end align-items-center"
              >
                <Link href="" onClick={toggleDrawerd(true)}>
                  <AppsIcon
                    onClick={toggleDrawer(true)}
                    className="cursor-pointer text-light"
                  />
                </Link>

                <div>
                  <Button
                    variant="contained"
                    size="small"
                    onClick={toggleDrawercard(true)}
                  >
                    Card Preview
                  </Button>

                  <Drawer
                    open={opencard}
                    onClose={toggleDrawercard(false)}
                    anchor="right"
                  >
                    <Box
                      sx={{ width: 100, padding: 4 }}
                      className="modal-box w-xs-100"
                    >
                      <div className="d-flex justify-content-between modal-header">
                        <p className="mb-0">Feed back Templete Review Status</p>
                        <div onClick={toggleDrawer(false)}>X</div>
                      </div>
                      <div className="mt-3 modal-body">
                        {/*  */}
                        <h6 className="fs-8">Preview Player</h6>
                        <div className="select-cards d-flex justify-content-evenly gap-5 ">
                          <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                            <Link className="p-0 m-0 fs-9" href="">
                              Video Preview
                            </Link>
                          </div>

                          <div className="select-cards-info d-flex flex-column text-center mu-4">
                            <Link className="p-0 m-0 fs-9" href="">
                              Card 01
                            </Link>
                          </div>
                        </div>
                        <div className="d-flex justify-content-between align-items-center">
                          <h6 className="fs-8 mt-3">Templetes Design 000001</h6>
                          <span className="fs-8">00 / 05</span>
                        </div>

                        <div className="preview-player"></div>
                      </div>
                    </Box>
                  </Drawer>
                </div>
                <Drawer
                  open={opend}
                  onClose={toggleDrawerd(false)}
                  anchor="right"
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
                      {/*  */}
                      <div className="select-cards d-flex justify-content-evenly gap-5 ">
                        {/* All Cards */}
                        <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                          <p className="p-0 m-0 fs-9"> All Group Card</p>
                          <p className="p-0 m-0 fs-10 light-text">
                            {" "}
                            Select View Fliters
                          </p>
                        </div>
                        {/* Indival Card */}
                        <div className="select-cards-info d-flex flex-column text-center mu-4">
                          <p className="p-0 m-0 fs-9">All Group Requied </p>
                          <p className="p-0 m-0 fs-10 light-text">
                            Mandetery Layers Updates
                          </p>
                        </div>
                      </div>
                      {/* looping */}
                      {/* filter and modal */}
                      <div className="filter-info-slider mt-4">
                        <Slider {...settings}>
                          {filterareaviews.map((card, index) => (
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
              </Grid>
            </Grid>
          </div>
        </div>
      </Container>
    </>
  );
};
export default EditPage;
