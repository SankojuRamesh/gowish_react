"use client";
import React, { useEffect, useState } from "react";
import Grid from "@mui/material/Grid2";
import { Container } from "@mui/material";
import SubCategory from "../category/subCategory";
import InvitationCard from "./invitationCard";
import Button from "@mui/material/Button";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import Link from "@mui/material/Link";
import Drawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import PropTypes from "prop-types";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import TocSharpIcon from "@mui/icons-material/TocSharp";
const label = { inputProps: { "aria-label": "Size switch demo" } };
import Switch from "@mui/material/Switch";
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

const Confirmorder = () => {
  const [shareuser, setShareuser] = React.useState(false);

  const sharetoggleDrawer = (shareOpen) => () => {
    setShareuser(shareOpen);
  };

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

  return (
    <>
      <Container className="main-container lt-100">
        <Grid container className="d-flex justify-content-between">
          <Grid>
            <h3 className="fs-5">Cart Confirm Order</h3>
            <p className="fs-9 light-text">
              Home Confirm Media Templetes in cart.
            </p>
          </Grid>
          <Grid>
            <Button
              variant="contained"
              onClick={sharetoggleDrawer(true)}
              className="text-white"
            >
              + Add Share Users
            </Button>
          </Grid>
          <Drawer open={shareuser} anchor="right">
            <Box sx={{ width: 100, padding: 4 }} className="modal-box w-xs-100">
              <div className="d-flex justify-content-between modal-header">
                <div>
                  <p className="mb-1">Adding Shared User For Templete</p>
                </div>
                <div
                  onClick={sharetoggleDrawer(false)}
                  className="cursor-pointer"
                >
                  X
                </div>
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
                    label="Single User"
                    {...a11yProps(0)}
                    className="tbamenu fs-8"
                  />
                  <Tab
                    label="Group User"
                    {...a11yProps(1)}
                    className="tbamenu fs-8"
                  ></Tab>

                  <Tab
                    label="enrol users"
                    {...a11yProps(2)}
                    className="tbamenu fs-8"
                  />
                  <Tab
                    label="Add Type of User"
                    {...a11yProps(2)}
                    className="tbamenu fs-8"
                  />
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
                        Select Type Of User
                      </label>
                      <select
                        class="form-select fs-8"
                        aria-label="Default select example"
                      >
                        <option select>Select a User...</option>
                        <option value="1">Self</option>
                        <option value="2">My Family</option>
                        <option value="3">Coustmer</option>
                        <option value="1">Friends</option>
                        <option value="2">My Employee</option>
                      </select>
                    </div>

                    <div className="mb-3">
                      <label
                        for="exampleFormControlInput1"
                        class="form-label  fs-8"
                      >
                        User name
                      </label>
                      <input
                        type="email"
                        class="form-control  fs-8"
                        placeholder="Enter the user name"
                      />
                    </div>

                    <Grid container spacing={2}>
                      <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                        <div className="mb-3">
                          <label
                            for="exampleFormControlInput1"
                            class="form-label  fs-8"
                          >
                            User Phone Number
                          </label>
                          <input
                            type="email"
                            class="form-control fs-8"
                            placeholder=" +91 0000000000"
                          />
                        </div>
                      </Grid>
                      <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                        <div className="mb-3">
                          <label
                            for="exampleFormControlInput1"
                            class="form-label  fs-8"
                          >
                            Email Id
                          </label>
                          <input
                            type="email"
                            class="form-control fs-8"
                            placeholder=" yourmail@mail.com"
                          />
                        </div>
                      </Grid>
                    </Grid>
                    {/* buttons */}
                    <div className="d-flex justify-content-between align-items-center">
                      <Button
                        variant="contained"
                        size="small"
                        className="w-100"
                      >
                        + Add Shared User
                      </Button>
                    </div>
                  </CustomTabPanel>
                  {/* tab2 */}
                  <CustomTabPanel value={value} index={1}>
                    <Grid className="uploadxI">
                      <a className="fs-7 mb-2 text-primary bold">
                        Upload XI File
                      </a>
                      <span className="light-text fs-8">Bulk Data Upload</span>
                    </Grid>
                    <Button variant="contained" className="mt-3 w-100">
                      + Add Bulk Shared User
                    </Button>
                  </CustomTabPanel>
                  {/* tab3 */}
                  <CustomTabPanel value={value} index={2}>
                    <form className="w-100">
                      <Grid container spacing={2}>
                        <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                          <div className="mb-3">
                            <label
                              for="exampleFormControlInput1"
                              class="form-label  fs-8"
                            >
                              Select Type Of share User
                            </label>
                            <select
                              class="form-select fs-8"
                              aria-label="Default select example"
                            >
                              <option select>Select a Share User...</option>
                              <option value="1">Self</option>
                              <option value="2">My Family</option>
                              <option value="3">Coustmer</option>
                              <option value="2">Friends</option>
                              <option value="3">My Employee</option>
                            </select>
                          </div>
                        </Grid>
                        <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                          <div className="mb-3">
                            <label
                              for="exampleFormControlInput1"
                              class="form-label  fs-8"
                            >
                              Search
                            </label>
                            <input
                              type="email"
                              class="form-control fs-8"
                              placeholder="Search by username, full name or email..."
                            />
                          </div>
                        </Grid>
                      </Grid>
                      <div container className="order-denied ">
                        <Grid
                          container
                          className="d-flex justify-content-between align-items-center border-bottom-dashed py-2"
                        >
                          {/* left area */}
                          <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                            <Box className="d-flex justify-content-start align-items-center gap-2">
                              <Grid className="pic-area layer-pic"></Grid>
                              <Grid>
                                <p className="fs-9 p-0 m-0 bold">
                                  Order User Name 06
                                </p>
                                <Grid className="fs-11 d-flex flex-column">
                                  <span className="light-text">
                                    {" "}
                                    +123456789,user@mail.com
                                  </span>
                                  <span className="light-text">
                                    {" "}
                                    18 Dec 2022, 8:43 PM,500037
                                  </span>
                                </Grid>
                              </Grid>
                            </Box>
                          </Grid>
                          {/* right area */}
                          <Grid
                            size={{ xs: 6, md: 6, lg: 6 }}
                            className="d-flex justify-content-end align-items-center"
                          >
                            <Switch {...label} defaultChecked />
                            <span className="fs-8 light-text">
                              Order Access
                            </span>
                          </Grid>
                        </Grid>

                        <Grid
                          container
                          className="d-flex justify-content-between align-items-center border-bottom-dashed py-2"
                        >
                          {/* left area */}
                          <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                            <Box className="d-flex justify-content-start align-items-center gap-2">
                              <Grid className="pic-area layer-pic"></Grid>
                              <Grid>
                                <p className="fs-9 p-0 m-0">
                                  Order User Name 06
                                </p>
                                <Grid className="fs-11 d-flex flex-column">
                                  <span className="light-text">
                                    {" "}
                                    +123456789,user@mail.com
                                  </span>
                                  <span className="light-text">
                                    {" "}
                                    18 Dec 2022, 8:43 PM,500037
                                  </span>
                                </Grid>
                              </Grid>
                            </Box>
                          </Grid>
                          {/* right area */}
                          <Grid
                            size={{ xs: 6, md: 6, lg: 6 }}
                            className="d-flex justify-content-end align-items-center"
                          >
                            <Switch {...label} defaultChecked />
                            <span className="fs-8 light-text">
                              Order Denied
                            </span>
                          </Grid>
                        </Grid>

                        <Grid
                          container
                          className="d-flex justify-content-between align-items-center border-bottom-dashed py-2"
                        >
                          {/* left area */}
                          <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                            <Box className="d-flex justify-content-start align-items-center gap-2">
                              <Grid className="pic-area layer-pic"></Grid>
                              <Grid>
                                <p className="fs-9 p-0 m-0">
                                  Order User Name 01
                                </p>
                                <Grid className="fs-11 d-flex flex-column">
                                  <span className="light-text">
                                    {" "}
                                    +123456789,user@mail.com
                                  </span>
                                  <span className="light-text">
                                    {" "}
                                    18 Dec 2022, 8:43 PM,500037
                                  </span>
                                </Grid>
                              </Grid>
                            </Box>
                          </Grid>
                          {/* right area */}
                          <Grid
                            size={{ xs: 6, md: 6, lg: 6 }}
                            className="d-flex justify-content-end align-items-center"
                          >
                            <Switch {...label} defaultChecked />
                            <span className="fs-8 light-text">
                              Order Denied
                            </span>
                          </Grid>
                        </Grid>

                        <Grid
                          container
                          className="d-flex justify-content-between align-items-center border-bottom-dashed py-2"
                        >
                          {/* left area */}
                          <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                            <Box className="d-flex justify-content-start align-items-center gap-2">
                              <Grid className="pic-area layer-pic"></Grid>
                              <Grid>
                                <p className="fs-9 p-0 m-0">
                                  Order User Name 02
                                </p>
                                <Grid className="fs-11 d-flex flex-column">
                                  <span className="light-text">
                                    {" "}
                                    +123456789,user@mail.com
                                  </span>
                                  <span className="light-text">
                                    {" "}
                                    18 Dec 2022, 8:43 PM,500037
                                  </span>
                                </Grid>
                              </Grid>
                            </Box>
                          </Grid>
                          {/* right area */}
                          <Grid
                            size={{ xs: 6, md: 6, lg: 6 }}
                            className="d-flex justify-content-end align-items-center"
                          >
                            <Switch {...label} defaultChecked />
                            <span className="fs-8 light-text">
                              Order Denied
                            </span>
                          </Grid>
                        </Grid>

                        <Grid
                          container
                          className="d-flex justify-content-between align-items-center border-bottom-dashed py-2"
                        >
                          {/* left area */}
                          <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                            <Box className="d-flex justify-content-start align-items-center gap-2">
                              <Grid className="pic-area layer-pic"></Grid>
                              <Grid>
                                <p className="fs-9 p-0 m-0">
                                  Order User Name 06
                                </p>
                                <Grid className="fs-11 d-flex flex-column">
                                  <span className="light-text">
                                    {" "}
                                    +123456789,user@mail.com
                                  </span>
                                  <span className="light-text">
                                    {" "}
                                    18 Dec 2022, 8:43 PM,500037
                                  </span>
                                </Grid>
                              </Grid>
                            </Box>
                          </Grid>
                          {/* right area */}
                          <Grid
                            size={{ xs: 6, md: 6, lg: 6 }}
                            className="d-flex justify-content-end align-items-center"
                          >
                            <Switch {...label} defaultChecked />
                            <span className="fs-8 light-text">
                              Order Denied
                            </span>
                          </Grid>
                        </Grid>
                      </div>
                      <p className="fs-8 text-bold">
                        Confirm Selected Users ( 4 )
                      </p>
                      <Button variant="contained" className="w-100">
                        + Selected User{" "}
                      </Button>
                    </form>
                  </CustomTabPanel>
                  {/* 4 */}
                  <CustomTabPanel value={value} index={3}>
                    <form>
                      <div class="mb-3 fs-8">
                        <label for="exampleInputEmail1" class="form-label">
                          Type of User Category
                        </label>
                        <input
                          type="email"
                          class="form-control fs-8"
                          aria-describedby="emailHelp"
                          placeholder="Enter the user name"
                        />
                      </div>
                      <Button variant="contained" className="fs-8 w-100">
                        + Create User Category
                      </Button>
                    </form>
                  </CustomTabPanel>
                </Box>
              </div>
            </Box>
          </Drawer>
        </Grid>

        <Grid container spacing={1}>
          {/* video */}
          <Grid size={{ xs: 12, md: 8 }}>
            {/*  */}
            <div className="d-flex justify-content-between">
              {/*  */}
              <div className="d-flex ">
                <div
                  className="rounded bg-primary bg-opacity-10"
                  style={{ width: "40px", height: "40px" }}
                ></div>
                <div className="ps-2">
                  <div className="fs-7">Half Saree invitations 01</div>
                  <div>
                    <span className="fs-10 me-2">Video</span>
                    <span className="fs-10 me-2">Vertical</span>
                    <span className="fs-10 me-2">Hindus</span>
                    <span className="fs-10 me-2">Standred</span>
                  </div>
                </div>
              </div>
              {/*  */}
              <div className="d-flex">
                <div className="">
                  <div>
                    <span>$</span>
                    <span className="text-success"> 450.00</span>
                  </div>
                  <div className="fs-10">
                    <span>MRP</span>
                    <span className=""> 1000.00</span>
                    <span className="text-danger">[ 55% Off ]</span>
                  </div>
                </div>
                <div className="">
                  <DeleteIcon className="fs-6" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded p-3 mt-2">
              <div className="d-flex justify-content-between">
                <div className="d-flex flex-column">
                  <p className="fs-8 mb-0">Confrim User list</p>
                  <span className="fs-10">Editiable for shared users.</span>
                </div>
                {/*  */}
                <div></div>
              </div>
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th scope="col" className="fs-9">
                        Shared Name
                      </th>
                      <th scope="col" className="fs-9">
                        Contact
                      </th>
                      <th scope="col" className="fs-9">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row" className="fs-9">
                        <div className="d-flex ">
                          <div
                            className="rounded bg-primary bg-opacity-10"
                            style={{ width: "40px", height: "40px" }}
                          ></div>
                          <div className="ps-2">
                            <div className="fs-7">Order User Name 01</div>
                            <div>
                              <span className="fs-10 me-2 light-text">
                                Family
                              </span>
                            </div>
                          </div>
                        </div>
                      </th>
                      <td className="fs-9">
                        <div className="d-flex flex-column">
                          <span>+ 9000000000</span>
                          <span className="light-text">melody@altbox.com</span>
                        </div>
                      </td>
                      <td className="fs-9 ">
                        <span>
                          <EditIcon className="fs-5 me-2 text-light" />
                        </span>
                        <span>
                          <DeleteIcon className="fs-5 text-light" />
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row" className="fs-9">
                        <div className="d-flex ">
                          <div
                            className="rounded bg-primary bg-opacity-10"
                            style={{ width: "40px", height: "40px" }}
                          ></div>
                          <div className="ps-2">
                            <div className="fs-7">Order User Name 01</div>
                            <div>
                              <span className="fs-10 me-2 light-text">
                                Family
                              </span>
                            </div>
                          </div>
                        </div>
                      </th>
                      <td className="fs-9">
                        <div className="d-flex flex-column">
                          <span>+ 9000000000</span>
                          <span className="light-text">melody@altbox.com</span>
                        </div>
                      </td>
                      <td className="fs-9 ">
                        <div className="justify-content-center align-items-center">
                          <Link href=":">
                            <EditIcon className="fs-5 me-2 text-light" />
                          </Link>
                          <Link href=":">
                            <DeleteIcon className="fs-5 text-light" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <h6 className="fs-7">Media Templates for Shared user ( 4 )</h6>
              <p className="fs-10 light-text">
                Notifications Sent Mail & Mobile to Selected users
              </p>
            </div>
            {/* discout */}
            <div className="Discount bg-white p-3 mt-2">
              <h6 className="fs-7">Reseller Discount</h6>
              <div>
                <span className="text-success fs-10">
                  Reseller Coupan Success
                </span>
                <span className="fs-8"> / </span>
                <span className="text-danger fs-10">Not Valid Coupan Code</span>
              </div>
            </div>
          </Grid>
          {/* video content  */}
          <Grid size={{ xs: 12, md: 4 }} className=" ">
            <div className="bg-white p-4 rounded">
              <ul className="video-content-ul p-0 m-0 rounded">
                <li>
                  <span>MRP</span>
                  <span>$ 650.00</span>
                </li>
                <li>
                  <span>No Of Shared Users</span>
                  <span>x4</span>
                </li>
                <li>
                  <span>Subtotal</span>
                  <span>$ 1800.00</span>
                </li>
                <li>
                  <span>Reseller Discounts - 10 %</span>
                  <span>$ -180.00</span>
                </li>
                <li>
                  <span>Tax (18%)</span>
                  <span>$ 324.00</span>
                </li>

                <li>
                  <span>Meida Duratation</span>
                  <span>Trailor | 45 Sec</span>
                </li>
                <li>
                  <span className="fs-2">Total</span>
                  <span className="fs-2">$1944.00</span>
                </li>
              </ul>
            </div>
            <div className="bg-white p-4 mt-2">
              <p>Payment Method</p>
              <div className="justify-content-between">
                <div className="select-cards d-flex justify-content-evenly gap-4 ">
                  {/* All Cards */}
                  <div className="select-cards-info editiable-cards-container-box d-flex flex-column text-center cursor-pointer">
                    <h5 className="p-0 m-1 fs-8 text-black-50">PAYTM</h5>
                    <p className="p-0 m-0 fs-10 light-text">UPI Payment</p>
                  </div>
                  {/* Indival Card */}
                  <div className="select-cards-info editiable-cards-container-box d-flex flex-column text-center mu-4">
                    <h5 className="p-0 m-1 fs-8 text-black-50">Credit Zone</h5>
                    <p className="p-0 m-0 fs-10 light-text">Truest Partners</p>
                  </div>
                </div>
              </div>
              <Button
                variant="contained"
                className="w-100 mt-4 bg-success"
                size="small"
              >
                Proceed to Payment
              </Button>
            </div>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};
export default Confirmorder;
