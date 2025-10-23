"use client";
import React, { useEffect, useState } from "react";
import Grid from "@mui/material/Grid2";
import { Container, Input } from "@mui/material";

import Button from "@mui/material/Button";

import { Switch } from "@mui/material";
import Box from "@mui/material/Box";

import Select from "@mui/material/Select";
import AppsIcon from "@mui/icons-material/Apps";
import TuneIcon from "@mui/icons-material/Tune";
import EditIcon from "@mui/icons-material/Edit";
import Drawer from "@mui/material/Drawer";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import GroupAddIcon from "@mui/icons-material/GroupAdd";
import TocIcon from "@mui/icons-material/Toc";
import { Link } from "react-scroll";
const masterCategory = () => {
  const [openemploye, setOpenemploye] = React.useState(false);

  const emtoggleDrawer = (newemOpen) => () => {
    setOpenemploye(newemOpen);
  };

  const [editemploye, setEditemploye] = React.useState(false);

  const EdittoggleDrawer = (EditOpen) => () => {
    setEditemploye(EditOpen);
  };

  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const label = { inputProps: { "aria-label": "Switch demo" } };

  return (
    <Container className="main-container lt-100">
      <Grid container>
        <Grid
          size={{ xs: 6, md: 6 }}
          className="d-flex flex-column align-content-center justify-content-center"
        >
          <h3 className="fs-6">Employee Mangement</h3>
          <p className="fs-9 light-text">Home Employee lists</p>
        </Grid>
        {/*group down  */}
        <Grid size={{ xs: 6, md: 6 }}>
          <Box className="d-flex justify-content-end ">
            <div>
              <Button variant="contained" onClick={emtoggleDrawer(true)}>
                <span>+</span> Create Employee
              </Button>
              <Drawer
                open={openemploye}
                onClose={emtoggleDrawer(false)}
                anchor="right"
              >
                <Box
                  sx={{ width: 100, padding: 4 }}
                  className="modal-box w-xs-100"
                >
                  <div className="d-flex justify-content-between modal-header">
                    <div>
                      <p className="mb-1">Create Employee</p>
                      <p className="fs-10 text-light">Creating Employee</p>
                    </div>
                    <div
                      onClick={toggleDrawer(false)}
                      className="cursor-pointer"
                    >
                      X
                    </div>
                  </div>
                  <div className="mt-3 modal-body">
                    <div class="mb-3">
                      <label
                        for="exampleInputPassword1"
                        class="form-label fs-8"
                      >
                        Employee Name
                      </label>
                      <input
                        type="email"
                        class="form-control  fs-8"
                        placeholder="Enter Employee Name"
                      />
                    </div>
                    <div class="mb-3">
                      <label
                        for="exampleFormControlInput1"
                        class="form-label fs-8"
                      >
                        Contact No
                      </label>
                      <input
                        type="email"
                        class="form-control  fs-8"
                        placeholder="Entee Contact No"
                      />
                    </div>
                    <Grid container spacing={2} className="mb-4">
                      <Grid size={12}>
                        <label
                          for="exampleFormControlInput1"
                          class="form-label fs-8"
                        >
                          Email Id
                        </label>
                        <input
                          type="email"
                          class="form-control  fs-8"
                          id="exampleFormControlInput1"
                          placeholder="Email Id"
                        />
                      </Grid>
                      <Grid size={12}>
                        <label
                          for="exampleFormControlInput1"
                          class="form-label fs-8"
                        >
                          Select Department Category
                        </label>
                        <select
                          class="form-select  fs-8"
                          aria-label="Default select example"
                        >
                          <option selected>
                            Select a Department Category ...
                          </option>
                          <option value="1">Department 01</option>
                          <option value="2">Department 02</option>
                          <option value="3">Department 03</option>
                          <option value="3">Department 04</option>
                        </select>
                      </Grid>
                      <Grid size={12}>
                        <label
                          for="exampleFormControlInput1"
                          class="form-label fs-8"
                        >
                          Select Degisnation Category
                        </label>
                        <select
                          class="form-select fs-8"
                          aria-label="Default select example"
                        >
                          <option selected>
                            Select a Degisnation Category ...
                          </option>
                          <option value="1">Line Proucer </option>
                          <option value="2">Team Lead </option>
                          <option value="3">QC </option>
                          <option value="3">Artist 04</option>
                        </select>
                      </Grid>

                      <Grid size={12}>
                        <label
                          for="exampleFormControlInput1"
                          class="form-label fs-8"
                        >
                          Select Job Type
                        </label>
                        <select
                          class="form-select fs-8"
                          aria-label="Default select example"
                        >
                          <option selected>Select a JOb Tpe ...</option>
                          <option value="1">Full time </option>
                          <option value="2"> Freelance </option>
                        </select>
                      </Grid>
                    </Grid>
                    <Grid container spacing={2}>
                      <Grid size={6}>
                        <div className="d-flex justify-content-between ">
                          <div className="fs-8">Image</div>
                        </div>
                      </Grid>
                      <Grid size={6} className="d-flex justify-content-end">
                        <Button variant="contained" size="small">
                          Upload Image
                        </Button>
                      </Grid>
                    </Grid>
                    <div className="preview-player mt-2"></div>
                  </div>
                </Box>
              </Drawer>
            </div>
          </Box>
        </Grid>
      </Grid>
      <Grid container>
        <Grid
          size={{ xs: 6, md: 6 }}
          className="d-flex flex-column align-content-center justify-content-center "
        >
          <div className="d-flex flex-row align-items-center">
            <input
              placeholder="Search "
              aria-label="search "
              class="MuiInputBase-input border-0 fs-9 ml-2 p-2 rounded"
              type="text"
              value=""
            />
          </div>
        </Grid>

        <Grid
          size={{ xs: 6, md: 6 }}
          className="d-flex  align-content-end justify-content-end flex-row align-items-center"
        >
          <a href="#" className="me-2 text-light">
            <AppsIcon />
          </a>
          <a href="#" className="text-light" onClick={toggleDrawer(true)}>
            <TocIcon />
          </a>
        </Grid>
      </Grid>

      <div className="latest-template-banner"></div>
      <Grid container spacing={3} className="mt-2 ">
        {/*  */}
        <Grid size={{ md: 4, sm: 6, xs: 12 }}>
          <div className="bg-white p-2 ">
            <div className="d-flex justify-content-between p-2">
              {/* header */}
              <div className="d-flex justify-content-start">
                <div className="user-box justify-content-center d-flex align-items-center text-white border-bottom-dashed">
                  R
                </div>
                <div>
                  <div>
                    <h4 className="fs-6 p-0 m-0">Emp Name 01</h4>
                    <span className="fs-10 me-2 ">EMPID- 000001</span>
                  </div>
                </div>
              </div>
              {/* body */}
              <div className="d-flex justify-content-center align-items-center">
                <Link
                  onClick={EdittoggleDrawer(true)}
                  className="cursor-pointer"
                >
                  <EditIcon className="text-light fs-7" />
                </Link>
              </div>
              <Drawer
                open={editemploye}
                onClose={EdittoggleDrawer(false)}
                anchor="right"
              >
                <Box
                  sx={{ width: 100, padding: 4 }}
                  className="modal-box w-xs-100"
                >
                  <div className="d-flex justify-content-between modal-header">
                    <div>
                      <p className="mb-1">Edit Create Master Category</p>
                      <p className="fs-10 text-light">Edit Master Category</p>
                    </div>
                    <div
                      onClick={toggleDrawer(false)}
                      className="cursor-pointer"
                    >
                      X
                    </div>
                  </div>
                  <div className="mt-3 modal-body">
                    <div class="mb-3">
                      <label
                        for="exampleInputPassword1"
                        class="form-label fs-8"
                      >
                        Employee Name
                      </label>
                      <input
                        type="email"
                        class="form-control  fs-8"
                        placeholder="Enter Employee Name"
                      />
                    </div>
                    <div class="mb-3">
                      <label
                        for="exampleFormControlInput1"
                        class="form-label fs-8"
                      >
                        Contact No
                      </label>
                      <input
                        type="email"
                        class="form-control  fs-8"
                        placeholder="Entee Contact No"
                      />
                    </div>
                    <Grid container spacing={2} className="mb-4">
                      <Grid size={12}>
                        <label
                          for="exampleFormControlInput1"
                          class="form-label fs-8"
                        >
                          Email Id
                        </label>
                        <input
                          type="email"
                          class="form-control  fs-8"
                          id="exampleFormControlInput1"
                          placeholder="Email Id"
                        />
                      </Grid>
                      <Grid size={12}>
                        <label
                          for="exampleFormControlInput1"
                          class="form-label fs-8"
                        >
                          Select Department Category
                        </label>
                        <select
                          class="form-select  fs-8"
                          aria-label="Default select example"
                        >
                          <option selected>
                            Select a Department Category ...
                          </option>
                          <option value="1">Department 01</option>
                          <option value="2">Department 02</option>
                          <option value="3">Department 03</option>
                          <option value="3">Department 04</option>
                        </select>
                      </Grid>
                      <Grid size={12}>
                        <label
                          for="exampleFormControlInput1"
                          class="form-label fs-8"
                        >
                          Select Degisnation Category
                        </label>
                        <select
                          class="form-select fs-8"
                          aria-label="Default select example"
                        >
                          <option selected>
                            Select a Degisnation Category ...
                          </option>
                          <option value="1">Line Proucer </option>
                          <option value="2">Team Lead </option>
                          <option value="3">QC </option>
                          <option value="3">Artist 04</option>
                        </select>
                      </Grid>

                      <Grid size={12}>
                        <label
                          for="exampleFormControlInput1"
                          class="form-label fs-8"
                        >
                          Select Job Type
                        </label>
                        <select
                          class="form-select fs-8"
                          aria-label="Default select example"
                        >
                          <option selected>Select a JOb Tpe ...</option>
                          <option value="1">Full time </option>
                          <option value="2"> Freelance </option>
                        </select>
                      </Grid>
                    </Grid>
                    <Grid container spacing={2}>
                      <Grid size={6}>
                        <div className="d-flex justify-content-between ">
                          <div className="fs-8">Image</div>
                        </div>
                      </Grid>
                      <Grid size={6} className="d-flex justify-content-end">
                        <Button variant="contained" size="small">
                          Upload Image
                        </Button>
                      </Grid>
                    </Grid>
                    <div className="preview-player mt-2"></div>
                    <Grid container>
                      <Grid>
                        <Button>1</Button>
                      </Grid>
                      <Grid>
                        <Button>2</Button>
                      </Grid>
                    </Grid>
                  </div>
                </Box>
              </Drawer>
            </div>

            <div className="d-flex justify-content-start p-2">
              {/* header */}
              <div className="d-flex justify-content-start gap-3">
                <div className="">
                  <h4 className="fs-10 p-0 m-0 text-light">
                    usermail@mail.com
                  </h4>
                  <span className="fs-8 me-2">9000000000</span>{" "}
                </div>
                {/*  */}
                <div className="d-flex flex-column ">
                  <span className="fs-10">Satus</span>
                  <span className="fs-10  badge-active-primary p-1">
                    Active
                  </span>
                </div>
                <div className="d-flex justify-content-center align-items-center">
                  <a href="#">
                    <Switch {...label} />
                  </a>
                </div>
              </div>

              {/* body */}
            </div>
            <div className="d-flex justify-content-between p-2">
              <div className="d-flex justify-content-start gap-3">
                <div>
                  <h4 className=" fs-10 p-0 m-0 text-light">Department</h4>
                  <span className="fs-8 me-2">AFAR</span>{" "}
                </div>
                <div>
                  <h4 className=" fs-10 p-0 m-0 text-light">Degisnation</h4>
                  <span className="fs-8 me-2">Team Lead</span>{" "}
                </div>
              </div>

              <div className="d-flex justify-content-center align-items-center"></div>
            </div>
          </div>
        </Grid>
        {/*  */}
        <Grid size={{ md: 4, sm: 6, xs: 12 }}>
          <div className="bg-white p-2 ">
            <div className="d-flex justify-content-between p-2">
              {/* header */}
              <div className="d-flex justify-content-start">
                <div className="user-box justify-content-center d-flex align-items-center text-white">
                  R
                </div>
                <div>
                  <div>
                    <h4 className="fs-6 p-0 m-0">Emp Name 01</h4>
                    <span className="fs-10 me-2 ">EMPID- 000001</span>
                  </div>
                </div>
              </div>
              {/* body */}
              <div className="d-flex justify-content-center align-items-center">
                <EditIcon className="text-light fs-7" />
              </div>
            </div>

            <div className="d-flex justify-content-start p-2">
              {/* header */}
              <div className="d-flex justify-content-start gap-3">
                <div className="">
                  <h4 className="fs-10 p-0 m-0 text-light">
                    usermail@mail.com
                  </h4>
                  <span className="fs-8 me-2">9000000000</span>{" "}
                </div>
                {/*  */}
                <div className="d-flex flex-column ">
                  <span className="fs-10">Satus</span>
                  <span className="fs-10  badge-active-primary p-1">
                    Active
                  </span>
                </div>
                <div className="d-flex justify-content-center align-items-center">
                  <a href="#">
                    <Switch {...label} />
                  </a>
                </div>
              </div>

              {/* body */}
            </div>
            <div className="d-flex justify-content-between p-2">
              <div className="d-flex justify-content-start gap-3">
                <div>
                  <h4 className=" fs-10 p-0 m-0 text-light">Department</h4>
                  <span className="fs-8 me-2">AFAR</span>{" "}
                </div>
                <div>
                  <h4 className=" fs-10 p-0 m-0 text-light">Degisnation</h4>
                  <span className="fs-8 me-2">Team Lead</span>{" "}
                </div>
              </div>

              <div className="d-flex justify-content-center align-items-center"></div>
            </div>
          </div>
        </Grid>
        {/*  */}
        <Grid size={{ md: 4, sm: 6, xs: 12 }}></Grid>
      </Grid>
    </Container>
  );
};

export default masterCategory;
