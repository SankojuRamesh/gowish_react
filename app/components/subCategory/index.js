"use client";
import React, { useEffect, useState } from "react";
import Grid from "@mui/material/Grid2";
import { Container } from "@mui/material";
import SubCategory from "../category/subCategory";
import InvitationCard from "./invitationCard";
import Button from "@mui/material/Button";
import TemplateBanner from "../templateBanner";
import Drawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import AppsIcon from "@mui/icons-material/Apps";
import TuneIcon from "@mui/icons-material/Tune";
import Slider from "react-slick";
import { Link } from "@mui/material";
import { useSearchParams } from "next/navigation";
import apiClient from "@/services/apiClient";
const subCategory = () => {

  const searchParams = useSearchParams();

  const id = searchParams.get("id");
  const categoryid = searchParams.get("categoryId");
  const name = searchParams.get("name");
  const caption = searchParams.get("caption");
  const searchdata = () => () => { };
  const [age, setAge] = React.useState("");
  const [templates, setTemplates] = React.useState([]);

  useEffect(() => {
    apiClient
      .get(`templates/?category=${categoryid}&subcategory=${id}`)
      .then((response) => setTemplates(response.data.results))
      .catch((error) => console.error('Error fetching categories:', error));
    // You can use the id and categoryid to fetch data or perform actions

  }, [id, categoryid]);

  const handleChange = (event) => {
    setAge(event.target.value);
  };
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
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
  const Tvarations = [
    { id: "125", text: "All" },
    { id: "125", text: "Standred" },
    { id: "49", text: "Modren" },
    { id: "59", text: "Premieum" },
  ];
  const Mview = [
    { id: "123", text: "All" },
    { id: "1", text: "Landscape" },
    { id: "1", text: "Square" },
    { id: "0", text: "Portraient" },
  ];
  const Msize = [
    { id: "35", text: "HD" },
    { id: "45", text: "Ful HD" },
    { id: "45", text: "UHD" },
    { id: "09", text: "6K" },
  ];

  const Duration = [
    { id: "15", text: "Sec" },
    { id: "30", text: "Secc" },
    { id: "1-", text: "Min" },
    { id: "1+", text: "Min" },
  ];
  return (
    <>
      <Container className="main-container lt-100">
        <Grid container>
          <Grid
            size={{ xs: 12, md: 6 }}
            className="d-flex flex-column align-content-center justify-content-center"
          >
            <h3 className="fs-6">{name} Media list</h3>
            <p className="fs-9 light-text">{caption}</p>
          </Grid>
          {/*group down  */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box className="d-flex justify-content-end ">
              <div style={{ width: 200, padding: 0 }}>
                <select
                  className="form-select fs-7"
                  aria-label="Default select example"
                >
                  <option defaultValue>All</option>
                  <option value="1">Neweast Frist</option>
                  <option value="2">Older First</option>
                </select>
              </div>
            </Box>
          </Grid>
        </Grid>

        <Grid container>
          <Grid
            size={{ xs: 12, md: 6 }}
            className="d-flex flex-column align-content-center justify-content-center "
          >
            <div className="d-flex flex-row mb-3 align-items-center gap-2">
              <h3 className="fs-6">Media (15)</h3>
              <input
                placeholder="Search"
                aria-label="search"
                type="text"
                value=""
                className="border-0 fs-9 ml-2 p-2 rounded"
                onChange={() => searchdata()}
              />
            </div>
          </Grid>

          <Grid
            size={{ xs: 12, md: 6 }}
            className="d-flex  align-content-end justify-content-end flex-row"
          >
            <a href="#" className="me-2 text-light">
              <AppsIcon />
            </a>
            <a
              href="#"
              className="text-light"
              onClick={toggleDrawer(true)}
              anchor="right"
            >
              <TuneIcon />
            </a>
            <Drawer open={open} onClose={toggleDrawer(false)} anchor="right">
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

                  {/* looping */}
                  {/*media view */}
                  <div className="filter-info-slider mt-2">
                    <p className="mb-0 fs-7 text-black">Tempeltes Media VIew</p>
                    <p className="mb-0 fs-9 text-light">
                      Temeplete Media Card Acper ration
                    </p>

                    <Slider {...settings}>
                      {Tvarations.map((card, index) => (
                        <div key={index}>
                          <div className="m-2  editiable-cards-container-box">
                            <h5 className="mb-0 fs-4 text-black-50">
                              {card.id}
                            </h5>
                            <p className="mb-0 fs-10 light-text">{card.text}</p>
                          </div>
                        </div>
                      ))}
                    </Slider>
                  </div>
                  {/* Meedia view  */}
                  <div className="filter-info-slider mt-2">
                    <p className="mb-0 fs-7 text-black">Tempeltes Media VIew</p>
                    <p className="mb-0 fs-9 light-text">
                      Temeplete Media Card Acper ration
                    </p>

                    <Slider {...settings}>
                      {Mview.map((mcard, index) => (
                        <div key={index}>
                          <div className="m-2  editiable-cards-container-box">
                            <h5 className="mb-0 fs-4 text-black-50">
                              {mcard.id}
                            </h5>
                            <p className="mb-0 fs-10 light-text">
                              {mcard.text}
                            </p>
                          </div>
                        </div>
                      ))}
                    </Slider>
                  </div>
                  {/* Size */}
                  <div className="filter-info-slider mt-2">
                    <p className="mb-0 fs-7 text-black">
                      Tempeltes Media Sizes
                    </p>
                    <p className="mb-0 fs-9 text-light">
                      Temeplete Media Card Sizes
                    </p>

                    <Slider {...settings}>
                      {Msize.map((card, index) => (
                        <div key={index}>
                          <div className="m-2  editiable-cards-container-box">
                            <h5 className="mb-0 fs-4 text-black-50">
                              {card.id}
                            </h5>
                            <p className="mb-0 fs-10 light-text">{card.text}</p>
                          </div>
                        </div>
                      ))}
                    </Slider>
                  </div>

                  {/* Duration view  */}
                  <div className="filter-info-slider mt-2">
                    <p className="mb-0 fs-7 bold text-black">
                      Tempeltes Durataion
                    </p>
                    <p className="mb-0 fs-9 text-light">
                      Temeplete Media Card Acper ration
                    </p>

                    <Slider {...settings}>
                      {Duration.map((Dcard, index) => (
                        <div key={index}>
                          <div className="m-2  editiable-cards-container-box">
                            <h5 className="mb-0 fs-4 text-black-50">
                              {Dcard.id}
                            </h5>
                            <p className="mb-0 fs-10 light-text">
                              {Dcard.text}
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
        
        {/* <div className="latest-template-banner"></div> */}
        {/* <Grid container spacing={3}>
          {templates.map((template, index) => (
            <Grid
              item
              key={template.id || index}
              // size={{ xs: 12, sm: 3, md: 4, lg: 3 }}
              // sx={{ display: "flex", justifyContent: "center" }}
            >
              <InvitationCard template={template} />
            </Grid>
          ))}
        </Grid> */}
        <Grid container >
        {templates.map((template, index) => (
            <Grid item key={template.id || index}>
              <InvitationCard template={template} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
};
export default subCategory;
