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

const addControl = (props) => {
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
                <h2 className="fs-6 text-black">
                  02.Create Add On Varations Category
                </h2>
                <p className="fs-9">Home Add On Varations Category</p>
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
                  Add Master Vartations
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
                  <Grid container className="w-100">
                    <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                      <div className="flex-column d-flex ">
                        <Typography component="span">
                          Media Sizes Varatations
                        </Typography>
                        <div className="fs-9 light-text">
                          Media Templete size Mangement
                        </div>
                      </div>
                    </Grid>
                    <Grid
                      size={{ xs: 6, md: 6, lg: 6 }}
                      className="d-flex justify-content-end mt-2 align-items-center"
                    >
                      <Link href="" className="fs-7 light-text">
                        <EditIcon className="fs-7" />
                      </Link>
                      <Switch {...label} />
                      <span className="fs-10 badge-light-primary p-1">
                        Active
                      </span>
                    </Grid>
                  </Grid>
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
                    {/* 1 */}
                    <Grid>
                      <Grid
                        container
                        className="w-100 d-flex align-items-center justfy-content-center"
                      >
                        <Grid size={{ xs: 6, md: 6, lg: 6 }} className="fs-7">
                          <p className="black m-0 p-0">FHD</p>
                          <div className="light-text fs-10">
                            All Devices Sutibales
                          </div>
                          <div> Varations Increse Value %</div>
                        </Grid>
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="d-flex justify-content-end mt-2 align-items-center"
                        >
                          <Link href="" className="fs-7 light-text">
                            <EditIcon className="fs-7" />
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
                            placeholder="0%"
                            size="small"
                          />
                          <span className="fs-9 light-text">
                            Above Filed x % Of Amount Will Be Added Additonal
                            Price MRP Amount
                          </span>
                        </Grid>
                      </Grid>
                    </Grid>
                    {/* 2 row */}
                    <Grid>
                      <Grid
                        container
                        className="w-100 d-flex align-items-center justfy-content-center"
                      >
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="fs-7 mt-2"
                        >
                          4K UHD
                          <div className="fs-9 light-text">
                            CINEMA RESELOVATATION
                          </div>
                          <div> Varations Increse Value %</div>
                        </Grid>
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="d-flex justify-content-end mt-2 align-items-center"
                        >
                          <Link href="" className="fs-7 light-text">
                            <EditIcon className="fs-7" />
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
                            placeholder="30%"
                            size="small"
                          />
                          <span className="fs-9 light-text">
                            Above Filed x % Of Amount Will Be Added Additonal
                            Price MRP Amount
                          </span>
                        </Grid>
                      </Grid>
                    </Grid>
                    {/* 3 row */}
                    <Grid>
                      <Grid
                        container
                        className="w-100 d-flex align-items-center justfy-content-center"
                      >
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="fs-7 mt-2"
                        >
                          8K UHD
                          <div className="fs-9 light-text">
                            I MAX RESELOVATATION
                          </div>
                          <div> Varations Increse Value %</div>
                        </Grid>
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="d-flex justify-content-end mt-2 align-items-center"
                        >
                          <Link href="" className="fs-7 light-text">
                            <EditIcon className="fs-7" />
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
                            placeholder="30%"
                            size="small"
                          />
                          <span className="fs-9 light-text">
                            Above Filed x % Of Amount Will Be Added Additonal
                            Price MRP Amount
                          </span>
                        </Grid>
                      </Grid>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>

              {/* 2*/}
              <Accordion
                expanded={expanded === "panel2"}
                onChange={handleChange("panel2")}
              >
                <AccordionSummary
                  aria-controls="panel1d-content"
                  id="panel1d-header"
                >
                  <Grid container className="w-100">
                    <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                      <div className="flex-column d-flex ">
                        <Typography component="span">Media Delivery</Typography>
                        <div className="fs-9 light-text">
                          Medai Delivery Options
                        </div>
                      </div>
                    </Grid>
                    <Grid
                      size={{ xs: 6, md: 6, lg: 6 }}
                      className="d-flex justify-content-end mt-2 align-items-center"
                    >
                      <Link href="" className="fs-7 light-text">
                        <EditIcon className="fs-7" />
                      </Link>
                      <Switch {...label} />
                      <span className="fs-10 badge-light-primary p-1">
                        Active
                      </span>
                    </Grid>
                  </Grid>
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
                    {/* 1 */}
                    <Grid>
                      <Grid
                        container
                        className="w-100 d-flex align-items-center justfy-content-center"
                      >
                        <Grid size={{ xs: 6, md: 6, lg: 6 }} className="fs-7">
                          <p className="black m-0 p-0">Normal Delivery</p>
                          <div className="light-text fs-10">
                            Default in timeeline
                          </div>
                          <div> Varations Increse Value %</div>
                        </Grid>
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="d-flex justify-content-end mt-2 align-items-center"
                        >
                          <Link href="" className="fs-7 light-text">
                            <EditIcon className="fs-7" />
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
                            placeholder="0%"
                            size="small"
                          />
                          <span className="fs-9 light-text">
                            Above Filed x % Of Amount Will Be Added Additonal
                            Price MRP Amount
                          </span>
                        </Grid>
                      </Grid>
                    </Grid>
                    {/* 2 row */}
                    <Grid>
                      <Grid
                        container
                        className="w-100 d-flex align-items-center justfy-content-center"
                      >
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="fs-7 mt-2"
                        >
                          Express Delivery
                          <div className="fs-9 light-text">
                            Insteanet Delevery
                          </div>
                          <div> Varations Increse Value %</div>
                        </Grid>
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="d-flex justify-content-end mt-2 align-items-center"
                        >
                          <Link href="" className="fs-7 light-text">
                            <EditIcon className="fs-7" />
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
                            placeholder="30%"
                            size="small"
                          />
                          <span className="fs-9 light-text">
                            Above Filed x % Of Amount Will Be Added Additonal
                            Price MRP Amount
                          </span>
                        </Grid>
                      </Grid>
                    </Grid>
                    {/* 3 row */}
                    <Grid>
                      <Grid
                        container
                        className="w-100 d-flex align-items-center justfy-content-center"
                      >
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="fs-7 mt-2"
                        >
                          8K UHD
                          <div className="fs-9 light-text">
                            I MAX RESELOVATATION
                          </div>
                          <div> Varations Increse Value %</div>
                        </Grid>
                        <Grid
                          size={{ xs: 6, md: 6, lg: 6 }}
                          className="d-flex justify-content-end mt-2 align-items-center"
                        >
                          <Link href="" className="fs-7 light-text">
                            <EditIcon className="fs-7" />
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
                            placeholder="30%"
                            size="small"
                          />
                          <span className="fs-9 light-text">
                            Above Filed x % Of Amount Will Be Added Additonal
                            Price MRP Amount
                          </span>
                        </Grid>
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
export default addControl;
