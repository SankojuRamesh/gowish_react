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
import Badge from "@mui/material/Badge";
import LayersIcon from "@mui/icons-material/Layers";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import TocSharpIcon from "@mui/icons-material/TocSharp";
import MuiAccordion from "@mui/material/Accordion";
import ArrowForwardIosSharpIcon from "@mui/icons-material/ArrowForwardIosSharp";
import { Button, TextField } from "@mui/material";
import MuiAccordionSummary, {
  accordionSummaryClasses,
} from "@mui/material/AccordionSummary";
import MuiAccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";

const Accordion = styled((props) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  border: `1px solid ${theme.palette.divider}`,
  "&:not(:last-child)": {
    borderBottom: 0,
  },
  "&::before": {
    display: "none",
  },
}));

const AccordionSummary = styled((props) => (
  <MuiAccordionSummary
    expandIcon={<ArrowForwardIosSharpIcon sx={{ fontSize: "0.9rem" }} />}
    {...props}
  />
))(({ theme }) => ({
  backgroundColor: "rgba(0, 0, 0, .03)",
  flexDirection: "row-reverse",
  [`& .${accordionSummaryClasses.expandIconWrapper}.${accordionSummaryClasses.expanded}`]:
    {
      transform: "rotate(90deg)",
    },
  [`& .${accordionSummaryClasses.content}`]: {
    marginLeft: theme.spacing(1),
  },
  ...theme.applyStyles("dark", {
    backgroundColor: "rgba(255, 255, 255, .05)",
  }),
}));

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  padding: theme.spacing(2),
  borderTop: "1px solid rgba(0, 0, 0, .125)",
}));

const discountCategory = (props) => {
  const [expanded, setExpanded] = React.useState("panel1");

  const handleChange = (panel) => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };
  const label = { inputProps: { "aria-label": "Switch demo" } };
  return (
    <>
      <Container style={{ marginTop: "100px" }}>
        <div className="mt-7 container">
          <Grid container spacing={3} className="mt-5 ">
            <Grid size={{ xs: 6, md: 6 }}>
              <div>
                <h2 className="fs-6 text-black">05.Create Text Category</h2>
                <p className="fs-9">Home Add Text Category.</p>
              </div>
              <div></div>
            </Grid>
            <Grid size={{ xs: 6 }} className="d-flex justify-content-end">
              <div>
                <Button
                  variant="contained"
                  disableElevation
                  size="small"
                  className="m-0"
                >
                  Add Text Category
                </Button>
              </div>
            </Grid>
          </Grid>
          <Grid container className="w-100">
            <Grid className="w-100">
              {/* 1 */}
              <Accordion
                expanded={expanded === "panel1"}
                onChange={handleChange("panel1")}
              >
                <AccordionSummary
                  aria-controls="panel1d-content"
                  id="panel1d-header"
                >
                  <Typography component="span" className="fs-8">
                    Templete Media Type
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid className="bg-white d-flex">
                    <Grid size={{ xs: 6, md: 6, lg: 6 }}></Grid>
                    <Grid
                      size={{ xs: 6, md: 6, lg: 6 }}
                      className="d-flex justify-content-end"
                    >
                      <Button variant="contained" size="small">
                        + Add Item List
                      </Button>
                    </Grid>
                  </Grid>

                  <Grid className="bg-white ">
                    <Grid>
                      <Grid
                        container
                        className="w-100 d-flex align-items-center justfy-content-center"
                      >
                        <Grid size={{ xs: 6, md: 6, lg: 6 }} className="fs-7">
                          Text Filed ID
                        </Grid>
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="d-flex justify-content-end mt-2 align-items-center"
                        >
                          <Link href="" className="fs-7 light-text">
                            <EditIcon />
                          </Link>
                          <Switch {...label} />
                          <span className="fs-10 badge-light-primary p-1">
                            Active
                          </span>
                        </Grid>
                      </Grid>
                      <Grid container>
                        <Grid size={{ xs: 12, md: 12, lg: 12 }}>
                          <TextField
                            className="p-10 m-0 w-100 fs-9"
                            placeholder="Video"
                            size="small"
                          />
                        </Grid>
                      </Grid>
                    </Grid>
                    <Grid>
                      <Grid
                        container
                        className="w-100 d-flex align-items-center justfy-content-center"
                      >
                        <Grid size={{ xs: 6, md: 6, lg: 6 }} className="fs-7">
                          Text Filed ID
                        </Grid>
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="d-flex justify-content-end mt-2 align-items-center"
                        >
                          <Link href="" className="fs-7 light-text">
                            <EditIcon />
                          </Link>
                          <Switch {...label} />
                          <span className="fs-10 badge-light-primary p-1">
                            Active
                          </span>
                        </Grid>
                      </Grid>
                      <Grid container>
                        <Grid
                          size={{ xs: 12, md: 12, lg: 12 }}
                          className="fs-7"
                        >
                          <TextField
                            className="p-10 m-0 w-100 fs-9"
                            placeholder="Image"
                            size="small"
                          />
                        </Grid>
                      </Grid>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
              {/* 2 */}
              <Accordion
                expanded={expanded === "panel2"}
                onChange={handleChange("panel2")}
              >
                <AccordionSummary
                  aria-controls="panel1d-content"
                  id="panel1d-header"
                >
                  <Typography component="span" className="fs-8">
                    Meida Source
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid className="bg-white d-flex">
                    <Grid size={{ xs: 6, md: 6, lg: 6 }}></Grid>
                    <Grid
                      size={{ xs: 6, md: 6, lg: 6 }}
                      className="d-flex justify-content-end"
                    >
                      <Button variant="contained" size="small">
                        + Add Item List
                      </Button>
                    </Grid>
                  </Grid>

                  <Grid className="bg-white ">
                    <Grid>
                      <Grid
                        container
                        className="w-100 d-flex align-items-center justfy-content-center"
                      >
                        <Grid size={{ xs: 6, md: 6, lg: 6 }} className="fs-7">
                          Text ID
                        </Grid>
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="d-flex justify-content-end mt-2 align-items-center"
                        >
                          <Link href="" className="fs-7 light-text">
                            <EditIcon />
                          </Link>
                          <Switch {...label} />
                          <span className="fs-10 badge-light-primary p-1">
                            Active
                          </span>
                        </Grid>
                      </Grid>
                      <Grid container>
                        <Grid size={{ xs: 12, md: 12, lg: 12 }}>
                          <TextField
                            className="p-10 m-0 w-100 fs-9"
                            placeholder="AEAP"
                            size="small"
                          />
                          <span className="fs-9 light-text">
                            Motion Frames Video Visual
                          </span>
                        </Grid>
                      </Grid>
                    </Grid>
                    <Grid>
                      <Grid
                        container
                        className="w-100 d-flex align-items-center justfy-content-center"
                      >
                        <Grid size={{ xs: 6, md: 6, lg: 6 }} className="fs-7">
                          Text ID
                        </Grid>
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="d-flex justify-content-end mt-2 align-items-center"
                        >
                          <Link href="" className="fs-7 light-text">
                            <EditIcon />
                          </Link>
                          <Switch {...label} />
                          <span className="fs-10 badge-light-primary p-1">
                            Active
                          </span>
                        </Grid>
                      </Grid>
                      <Grid container>
                        <Grid
                          size={{ xs: 12, md: 12, lg: 12 }}
                          className="fs-7"
                        >
                          <TextField
                            className="p-10 m-0 w-100 fs-9"
                            placeholder="PSAP"
                            size="small"
                          />
                          <span className="fs-9 light-text">
                            Poster Frame Visual
                          </span>
                        </Grid>
                      </Grid>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
              {/* 3 */}
              <Accordion
                expanded={expanded === "panel3"}
                onChange={handleChange("panel3")}
              >
                <AccordionSummary
                  aria-controls="panel1d-content"
                  id="panel1d-header"
                >
                  <Typography component="span" className="fs-8">
                    Media Templete Type
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid className="bg-white d-flex">
                    <Grid size={{ xs: 6, md: 6, lg: 6 }}></Grid>
                    <Grid
                      size={{ xs: 6, md: 6, lg: 6 }}
                      className="d-flex justify-content-end"
                    >
                      <Button variant="contained" size="small">
                        + Add Item List
                      </Button>
                    </Grid>
                  </Grid>

                  <Grid className="bg-white ">
                    <Grid>
                      <Grid
                        container
                        className="w-100 d-flex align-items-center justfy-content-center"
                      >
                        <Grid size={{ xs: 6, md: 6, lg: 6 }} className="fs-7">
                          Text Filed ID
                        </Grid>
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="d-flex justify-content-end mt-2 align-items-center"
                        >
                          <Link href="" className="fs-7 light-text">
                            <EditIcon />
                          </Link>
                          <Switch {...label} />
                          <span className="fs-10 badge-light-primary p-1">
                            Active
                          </span>
                        </Grid>
                      </Grid>
                      <Grid container>
                        <Grid size={{ xs: 12, md: 12, lg: 12 }}>
                          <TextField
                            className="p-10 m-0 w-100 fs-9"
                            placeholder="Group"
                            size="small"
                          />
                        </Grid>
                      </Grid>
                    </Grid>
                    <Grid>
                      <Grid
                        container
                        className="w-100 d-flex align-items-center justfy-content-center"
                      >
                        <Grid size={{ xs: 6, md: 6, lg: 6 }} className="fs-7">
                          Text Filed ID
                        </Grid>
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="d-flex justify-content-end mt-2 align-items-center"
                        >
                          <Link href="" className="fs-7 light-text">
                            <EditIcon />
                          </Link>
                          <Switch {...label} />
                          <span className="fs-10 badge-light-primary p-1">
                            Active
                          </span>
                        </Grid>
                      </Grid>
                      <Grid container>
                        <Grid
                          size={{ xs: 12, md: 12, lg: 12 }}
                          className="fs-7"
                        >
                          <TextField
                            className="p-10 m-0 w-100 fs-9"
                            placeholder="Card"
                            size="small"
                          />
                        </Grid>
                      </Grid>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>

              {/* 4*/}
              <Accordion
                expanded={expanded === "panel4"}
                onChange={handleChange("panel4")}
              >
                <AccordionSummary
                  aria-controls="panel1d-content"
                  id="panel1d-header"
                >
                  <Typography component="span" className="fs-8">
                    Media Templete VIew Ratio Type
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid className="bg-white d-flex">
                    <Grid size={{ xs: 6, md: 6, lg: 6 }}></Grid>
                    <Grid
                      size={{ xs: 6, md: 6, lg: 6 }}
                      className="d-flex justify-content-end"
                    >
                      <Button variant="contained" size="small">
                        + Add Item List
                      </Button>
                    </Grid>
                  </Grid>

                  <Grid className="bg-white ">
                    <Grid>
                      <Grid
                        container
                        className="w-100 d-flex align-items-center justfy-content-center"
                      >
                        <Grid size={{ xs: 6, md: 6, lg: 6 }} className="fs-7">
                          Text Filed ID
                        </Grid>
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="d-flex justify-content-end mt-2 align-items-center"
                        >
                          <Link href="" className="fs-7 light-text">
                            <EditIcon />
                          </Link>
                          <Switch {...label} />
                          <span className="fs-10 badge-light-primary p-1">
                            Active
                          </span>
                        </Grid>
                      </Grid>
                      <Grid container>
                        <Grid size={{ xs: 12, md: 12, lg: 12 }}>
                          <TextField
                            className="p-10 m-0 w-100 fs-9"
                            placeholder=" Landcape  [16:9]"
                            size="small"
                          />
                          <span className="fs-9 light-text">
                            Landcape View
                            Bilboards,Mobile,Tv's,Laptop,Youtube,Facebook,Twitter,Linkedin,Whatapp,
                          </span>
                        </Grid>
                      </Grid>
                    </Grid>
                    <Grid>
                      <Grid
                        container
                        className="w-100 d-flex align-items-center justfy-content-center"
                      >
                        <Grid size={{ xs: 6, md: 6, lg: 6 }} className="fs-7">
                          Text Filed ID
                        </Grid>
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="d-flex justify-content-end mt-2 align-items-center"
                        >
                          <Link href="" className="fs-7 light-text">
                            <EditIcon />
                          </Link>
                          <Switch {...label} />
                          <span className="fs-10 badge-light-primary p-1">
                            Active
                          </span>
                        </Grid>
                      </Grid>
                      <Grid container>
                        <Grid
                          size={{ xs: 12, md: 12, lg: 12 }}
                          className="fs-7"
                        >
                          <TextField
                            className="p-10 m-0 w-100 fs-9"
                            placeholder="Portrait[ 9:16]"
                            size="small"
                          />
                        </Grid>
                        <span className="fs-9 light-text">
                          portrait View,
                          Billboards,Mobile,Tiktok,Reels,Shorts,Twitter,Linkedin,Whatapp,
                        </span>
                      </Grid>
                    </Grid>
                    <Grid>
                      <Grid
                        container
                        className="w-100 d-flex align-items-center justfy-content-center"
                      >
                        <Grid size={{ xs: 6, md: 6, lg: 6 }} className="fs-7">
                          Text Filed ID
                        </Grid>
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="d-flex justify-content-end mt-2 align-items-center"
                        >
                          <Link href="" className="fs-7 light-text">
                            <EditIcon />
                          </Link>
                          <Switch {...label} />
                          <span className="fs-10 badge-light-primary p-1">
                            Active
                          </span>
                        </Grid>
                      </Grid>
                      <Grid container>
                        <Grid
                          size={{ xs: 12, md: 12, lg: 12 }}
                          className="fs-7"
                        >
                          <TextField
                            className="p-10 m-0 w-100 fs-9"
                            placeholder="Square [ 1:1]"
                            size="small"
                          />
                        </Grid>
                        <span className="fs-9 light-text">
                          Square - Facebook,Twitter,
                        </span>
                      </Grid>
                    </Grid>
                    <Grid>
                      <Grid
                        container
                        className="w-100 d-flex align-items-center justfy-content-center"
                      >
                        <Grid size={{ xs: 6, md: 6, lg: 6 }} className="fs-7">
                          Text Filed ID
                        </Grid>
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="d-flex justify-content-end mt-2 align-items-center"
                        >
                          <Link href="" className="fs-7 light-text">
                            <EditIcon />
                          </Link>
                          <Switch {...label} />
                          <span className="fs-10 badge-light-primary p-1">
                            Active
                          </span>
                        </Grid>
                      </Grid>
                      <Grid container>
                        <Grid
                          size={{ xs: 12, md: 12, lg: 12 }}
                          className="fs-7"
                        >
                          <TextField
                            className="p-10 m-0 w-100 fs-9"
                            placeholder="Standred [ 4:5]"
                            size="small"
                          />
                        </Grid>
                        <span className="fs-9 light-text">
                          Sandred - Instagram,Facebook,Twitter,
                        </span>
                      </Grid>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            </Grid>
          </Grid>
        </div>
      </Container>
    </>
  );
};
export default discountCategory;
