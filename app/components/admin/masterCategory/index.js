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

import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid2";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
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
import TocSharpIcon from "@mui/icons-material/TocSharp";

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

const masterCategory = (props) => {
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

  return (
    <>
      <Container style={{ marginTop: "100px" }}>
        <div className="mt-7 container">
          <Grid container spacing={3} className="mt-5 ">
            <Grid size={{ xs: 6, md: 6 }}>
              <div>
                <h2 className="fs-6 text-black">Master Media Category</h2>
                <p className="fs-9">Home Master Category</p>
              </div>
              <div></div>
            </Grid>
            <Grid size={{ xs: 6 }} className="d-flex justify-content-end">
              <div>
                <Button
                  variant="contained"
                  disableElevation
                  size="small"
                  onClick={toggleLayerDrawer(true)}
                  className="m-0"
                >
                  Create Master Category
                </Button>
              </div>
              {/* review status */}
              <Drawer
                open={openlayer}
                onClose={toggleLayerDrawer(false)}
                anchor="right"
                className="w-100"
              >
                <Box
                  sx={{ width: 100, padding: 4 }}
                  className="modal-box w-xs-100"
                >
                  <div className="d-flex justify-content-between modal-header">
                    <div>
                      <p className="m-0 p-0">Create Master Category</p>
                      <p className="m-0 p-0 light-text fs-9">Master Category</p>
                    </div>
                    <div onClick={toggleLayerDrawer(false)}>X</div>
                  </div>
                  <Box
                    sx={{
                      borderBottom: 1,
                      borderColor: "divider",
                    }}
                  >
                    <Tabs
                      value={value}
                      onChange={handleChange}
                      aria-label="basic tabs example"
                      className="fs-8 mt-2"
                    >
                      <Tab
                        label="category"
                        {...a11yProps(0)}
                        className="tbamenu fs-8"
                      />
                      <Tab
                        label="Media Thumbnail"
                        {...a11yProps(1)}
                        className="tbamenu fs-8"
                      />
                      <Tab label="Meta" {...a11yProps(2)} className="tbamenu" />
                    </Tabs>
                  </Box>
                  <div className="mt-3 modal-body">
                    {/* tabs */}

                    <Box sx={{ width: "100%" }}>
                      {/* tab1 */}
                      <CustomTabPanel value={value} index={0}>
                        <div className="mb-3">
                          <label
                            for="exampleFormControlInput1"
                            class="form-label  fs-8"
                          >
                            Category Name
                          </label>
                          <input
                            type="email"
                            class="form-control  fs-8"
                            placeholder="Enter Category Name"
                          />
                          <span className="fs-9 light-text">
                            A category name is required and recommended to be
                            unique.
                          </span>
                        </div>

                        <div className="mb-3">
                          <label
                            for="exampleFormControlInput1"
                            class="form-label  fs-8"
                          >
                            Category Code
                          </label>
                          <input
                            type="email"
                            class="form-control  fs-8"
                            placeholder="Cat"
                          />
                          <span className="fs-9 light-text">
                            A Small Caption name is required unique.
                          </span>
                        </div>

                        <div className="mb-3">
                          <label
                            for="exampleFormControlInput1"
                            class="form-label  fs-8"
                          >
                            Category Caption
                          </label>
                          <input
                            type="email"
                            class="form-control fs-8"
                            placeholder="Enter Category Name"
                          />
                          <span className="fs-9 light-text">
                            Category Pexfix Starting 3 Leeters code.
                          </span>
                        </div>
                        {/* buttons */}
                        <div className="d-flex justify-content-between align-items-center">
                          <Button variant="contained" size="small">
                            Cancel
                          </Button>
                          <Button variant="contained" size="small">
                            Save
                          </Button>
                        </div>
                      </CustomTabPanel>
                      {/* tab2 */}
                      <CustomTabPanel value={value} index={1}>
                        <Box>
                          <Grid container>
                            <Grid size={{ xs: 6, lg: 6, md: 6 }}>
                              <div>
                                <p className=" fs-8 m-0 p-0">Image</p>
                                <p className="fs-10 light-text">
                                  Image Thumbnail
                                </p>
                              </div>
                            </Grid>
                            <Grid size={{ size: 6, lg: 6, md: 6 }}>
                              <div className="d-flex justify-content-end">
                                <Button
                                  variant="contained"
                                  size="small"
                                  className="fs-8"
                                >
                                  Upload Image
                                </Button>
                              </div>
                            </Grid>
                          </Grid>
                          <Grid container>
                            <Grid size={{ xs: 12, md: 12, lg: 12 }}>
                              <div className="preview-player"></div>
                            </Grid>
                          </Grid>
                        </Box>

                        <Box>
                          <Grid container className="mt-2">
                            <Grid size={{ xs: 6, lg: 6, md: 6 }}>
                              <div>
                                <p className=" fs-8 m-0 p-0">Video</p>
                                <p className="fs-10 light-text">
                                  Video Thumbnail
                                </p>
                              </div>
                            </Grid>
                            <Grid size={{ size: 6, lg: 6, md: 6 }}>
                              <div className="d-flex justify-content-end">
                                <Button
                                  variant="contained"
                                  size="small"
                                  className="fs-8"
                                >
                                  Upload Image
                                </Button>
                              </div>
                            </Grid>
                          </Grid>
                          <Grid container>
                            <Grid size={{ xs: 12, md: 12, lg: 12 }}>
                              <div className="preview-player"></div>
                            </Grid>
                          </Grid>
                        </Box>
                      </CustomTabPanel>
                      {/* tab3 */}
                      <CustomTabPanel value={value} index={2}>
                        <div className="mb-3">
                          <label
                            for="exampleFormControlInput1"
                            class="form-label  fs-8"
                          >
                            Meta Tag
                          </label>
                          <input
                            type="email"
                            class="form-control  fs-8"
                            placeholder="Cat"
                          />
                          <span className="fs-9 light-text">
                            Category Pexfix Starting 3 Leeters code.
                          </span>
                        </div>

                        <div className="mb-3">
                          <label class="form-label  fs-8">Meta Tag Title</label>
                          <input
                            type="email"
                            class="form-control  fs-8"
                            placeholder="Meta Tag Title"
                          />
                          <span className="fs-9 light-text">
                            Set a meta tag title. Recommended to be simple and
                            precise keywords.
                          </span>
                        </div>

                        <div className="mb-3">
                          <label
                            for="exampleFormControlInput1"
                            class="form-label  fs-8"
                          >
                            Meta Tag Description
                          </label>
                          <input
                            type="email"
                            class="form-control fs-8"
                            placeholder="Virtual Connectivity"
                          />
                          <span className="fs-9 light-text">
                            Set a meta tag description to the product for
                            increased SEO ranking..
                          </span>
                        </div>

                        <div className="mb-3">
                          <label
                            for="exampleFormControlInput1"
                            class="form-label  fs-8"
                          >
                            Meta Tag Keywords
                          </label>
                          <input
                            type="email"
                            class="form-control fs-8"
                            placeholder="Meta Tag Title"
                          />
                          <span className="fs-9 light-text">
                            Set a list of keywords that the product is related
                            to. Separate the keywords by adding a comma ,between
                            each keyword.
                          </span>
                        </div>
                        {/* buttons */}
                        <div className="d-flex justify-content-between align-items-center">
                          <Button variant="contained" size="small">
                            Cancel
                          </Button>
                          <Button variant="contained" size="small">
                            Updated
                          </Button>
                        </div>
                      </CustomTabPanel>
                    </Box>
                  </div>
                </Box>
              </Drawer>
            </Grid>
          </Grid>
          {/**/}
          <Grid container className="d-flex justify-content-between my-2">
            <Grid size={{ xs: 6, md: 6, lg: 6 }}>
              <div className="text-black">Master Category (04)</div>
              <div></div>
            </Grid>
            <Grid size={{ xs: 6 }} className="d-flex justify-content-end">
              <Link href="">
                <AppsIcon />
              </Link>
              <Link href="">
                <TocSharpIcon />
              </Link>
            </Grid>
          </Grid>
          {/* master category */}
          <Grid container spacing={3} className="mt-2 ">
            {/*  */}
            <Grid size={{ md: 4, sm: 6, xs: 12 }}>
              <div className="bg-white p-2 cat-box">
                <div className="d-flex justify-content-between p-2 border-bottom-dashed">
                  {/* header */}
                  <div className="d-flex justify-content-start">
                    <div className="user-box justify-content-center d-flex align-items-center text-white">
                      R
                    </div>
                    <div>
                      <div>
                        <h4 className="fs-6 p-0 m-0">Digital Inivations</h4>
                        <span className="fs-9 me-2 text-light ">
                          Unstoppable Memories
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* body */}
                  <div className="d-flex justify-content-center align-items-center">
                    <Link href="" onClick={toggleLayerDrawer(true)}>
                      <EditIcon className="text-light fs-7" />
                    </Link>
                  </div>
                </div>

                <div className="d-flex justify-content-start p-2 border-bottom-dashed">
                  {/* header */}
                  <div className="d-flex justify-content-start gap-4 ">
                    <div className="">
                      <h4 className="fs-9 p-0 m-0 light-text">
                        Prefix Id Code
                      </h4>
                      <span className="fs-8 me-2 bold">MPTP</span>{" "}
                    </div>
                    {/*  */}
                    <div className="d-flex flex-column ">
                      <span className="fs-9 light-text">Status</span>
                      <span className="fs-9 green-active-span p-1">Active</span>
                    </div>
                    <div className="d-flex justify-content-center align-items-center">
                      <a href="#">
                        <Switch {...label} />
                      </a>
                    </div>
                  </div>

                  {/* body */}
                </div>
                <div className="p-2">
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 4, md: 4, lg: 4 }}>
                      <h4 className=" fs-10 p-0 m-0 text-light">
                        No Of Sub Category
                      </h4>
                      <span className="fs-8 me-2">02</span>
                    </Grid>
                    <Grid size={{ xs: 4, md: 4, lg: 4 }}>
                      <h4 className=" fs-10 p-0 m-0 text-light">
                        Publsih Media
                      </h4>
                      <span className="fs-8 me-2">40</span>{" "}
                    </Grid>
                    <Grid size={{ xs: 4, md: 4, lg: 4 }}>
                      <h4 className=" fs-10 p-0 m-0 text-light">un Publsih</h4>
                      <span className="fs-8 me-2 bold">40</span>
                    </Grid>
                  </Grid>
                  <Grid>
                    <ul className="sub-category text-white gap-2 d-flex ">
                      <li className="all ">
                        <div className="fs-9">150</div>
                        <div className="fs-10">All</div>
                      </li>
                      <li className="all ">
                        <div className="fs-9">25</div>
                        <div className="fs-10">YTS</div>
                      </li>
                      <li className="wip ">
                        <div className="fs-9">40</div>
                        <div className="fs-10">WIP</div>
                      </li>
                      <li className="review ">
                        <div className="fs-9">45</div>
                        <div className="fs-10 bold">Review</div>
                      </li>
                      <li className="rejected ">
                        <div className="fs-9">20</div>
                        <div className="fs-10">Rejected</div>
                      </li>
                      <li className="hold ">
                        <div className="fs-9">5</div>
                        <div className="fs-10">Hold</div>
                      </li>
                      <li className="publish ">
                        <div className="fs-9">5</div>
                        <div className="fs-10">Publish</div>
                      </li>
                    </ul>
                  </Grid>
                </div>
              </div>
            </Grid>
            {/*  */}

            {/*  */}
            <Grid size={{ md: 4, sm: 6, xs: 12 }}>
              <div className="bg-white p-2 cat-box">
                <div className="d-flex justify-content-between p-2 border-bottom-dashed">
                  {/* header */}
                  <div className="d-flex justify-content-start">
                    <div className="user-box justify-content-center d-flex align-items-center text-white">
                      R
                    </div>
                    <div>
                      <div>
                        <h4 className="fs-6 p-0 m-0">Digital Inivations</h4>
                        <span className="fs-9 me-2 text-light ">
                          Unstoppable Memories
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* body */}
                  <div className="d-flex justify-content-center align-items-center">
                    <Link href="" onClick={toggleLayerDrawer(true)}>
                      <EditIcon className="text-light fs-7" />
                    </Link>
                  </div>
                </div>

                <div className="d-flex justify-content-start p-2 border-bottom-dashed">
                  {/* header */}
                  <div className="d-flex justify-content-start gap-4 ">
                    <div className="">
                      <h4 className="fs-9 p-0 m-0 light-text">
                        Prefix Id Code
                      </h4>
                      <span className="fs-8 me-2 bold">MPTP</span>{" "}
                    </div>
                    {/*  */}
                    <div className="d-flex flex-column ">
                      <span className="fs-9 light-text">Status</span>
                      <span className="fs-9 green-active-span p-1">Active</span>
                    </div>
                    <div className="d-flex justify-content-center align-items-center">
                      <a href="#">
                        <Switch {...label} />
                      </a>
                    </div>
                  </div>

                  {/* body */}
                </div>
                <div className="p-2">
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 4, md: 4, lg: 4 }}>
                      <h4 className=" fs-10 p-0 m-0 text-light">
                        No Of Sub Category
                      </h4>
                      <span className="fs-8 me-2">02</span>
                    </Grid>
                    <Grid size={{ xs: 4, md: 4, lg: 4 }}>
                      <h4 className=" fs-10 p-0 m-0 text-light">
                        Publsih Media
                      </h4>
                      <span className="fs-8 me-2">40</span>{" "}
                    </Grid>
                    <Grid size={{ xs: 4, md: 4, lg: 4 }}>
                      <h4 className=" fs-10 p-0 m-0 text-light">un Publsih</h4>
                      <span className="fs-8 me-2 bold">40</span>
                    </Grid>
                  </Grid>
                </div>
              </div>
            </Grid>
            {/*  */}
          </Grid>
        </div>
      </Container>
    </>
  );
};
export default masterCategory;
