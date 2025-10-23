"use client";
import React, { useEffect, useState } from "react";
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
} from "@mui/material";
import CategoryCard from "../category/categoryCard";
import VideoEditor from "../videoEditor";
import VideoHelights from "../videoHelights";
import OurClients from "../ourClients";
import ClientSays from "../clientsay";
import Footer from "../footer";
import StartLogin from "../stratLogin";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid2";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import AppsIcon from "@mui/icons-material/Apps";
import ViewListIcon from "@mui/icons-material/ViewList";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import apiClient from "@/services/apiClient";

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

const MyTemplete = () => {
  const [open, setOpen] = useState(false);
  const [openlist, setOpenlist] = useState(false);
  const [savedTemplates, setSavedTemplates] = useState([]);
  const [templateDetails, setTemplateDetails] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const toggleDrawerlist = (newOpenlist) => () => {
    setOpenlist(newOpenlist);
  };

  // console.log(templateDetails)

  useEffect(() => {
    setIsLoading(true);
    apiClient
      .get(`user-favorite-templates/`)
      .then((response) => {
        const savedTemplates = response.data;
        setSavedTemplates(savedTemplates);
        console.log("Saved Templates:", savedTemplates);
        setIsLoading(false);

        // const fetchTemplateDetails = async () => {
        //   try {
        //     const detailsPromises = savedTemplates.map((template) =>
        //       apiClient.get(`template-full-detail/${template.template}/`)
        //     );
        //     const detailsResponses = await Promise.all(detailsPromises);
        //     const detailsData = detailsResponses.map((res) => res.data);
        //     setTemplateDetails(detailsData);
        //     console.log("Template Details:", detailsData);
        //   } catch (error) {
        //     console.error("Error fetching template details:", error);
        //     setError("Failed to load template details.");
        //   } finally {
        //     setIsLoading(false);
        //   }
        // };

        // if (savedTemplates.length > 0) {
        //   // fetchTemplateDetails();
        // } else {
        //   setIsLoading(false);
        // }
      })
      .catch((error) => {
        console.error("Error fetching saved templates:", error);
        setError("Failed to load saved templates.");
        setIsLoading(false);
      });
  }, []);

  const searchTemplate = (event) => {
    setSearchQuery(event.target.value);
  };

  // Filter savedTemplates based on searchQuery
  const filteredTemplates = savedTemplates.filter((savedTemplate) => {
    const templateDetail = templateDetails.find(
      (detail) => detail.id == savedTemplate.template
    );
    return templateDetail
    // ?.title
    //   ?.toLowerCase()
    //   .includes(searchQuery.toLowerCase());
  });

  return (
    <>
      <Container style={{ marginTop: "80px" }}>
        <Grid container>
          <Grid
            size={{ xs: 10, md: 6 }}
            className="d-flex flex-column align-content-center justify-content-center"
          >
            <div className="d-flex flex-row mb-3 align-items-center">
              <h3 className="fs-6 me-2 m-0">
                My Templates ({savedTemplates.length})
              </h3>
              <input
                placeholder="Search templates…"
                aria-label="search templates"
                type="text"
                value={searchQuery}
                className="border-0 ml-2 fs-9 rounded"
                onChange={searchTemplate}
              />
            </div>
          </Grid>

          <Grid
            size={{ xs: 2, md: 6 }}
            className="d-flex align-content-end justify-content-end flex-row gap-2"
            spacing={3}
          >
            <a href="#" className="ml-2" onClick={toggleDrawerlist(true)}>
              <ViewListIcon className="text-light" />
            </a>
            <a href="#" onClick={toggleDrawer(true)} className="ml-2">
              <FilterAltOutlinedIcon className="text-light" />
            </a>
            <Drawer
              open={open}
              onClose={toggleDrawer(false)}
              anchor="right"
              className="modal-drawer"
            >
              <Box sx={{ width: 300, padding: 4 }} className="modal-box w-xs-100">
                <div className="d-flex justify-content-between modal-header">
                  <p className="mb-0">Select Filters Options</p>
                  <a className="cursor-pointer" onClick={() => setOpen(false)}>
                    X
                  </a>
                </div>
                <div className="mt-3 modal-body">
                  <div>
                    <p className="fs-5 m-0 fs-7 text-black">Template Variations</p>
                    <p className="fs-9 light-text">View Variations Template Making</p>
                    <div className="select-cards d-flex justify-content-evenly gap-4">
                      <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                        <p className="p-0 m-0 fs-5">1</p>
                        <p className="p-0 m-0 fs-10 light-text">Standard</p>
                      </div>
                      <div className="select-cards-info d-flex flex-column text-center mu-4">
                        <p className="p-0 m-0 fs-5">0</p>
                        <p className="p-0 m-0 fs-10 light-text">Modern</p>
                      </div>
                      <div className="select-cards-info d-flex flex-column text-center mu-4">
                        <p className="p-0 m-0 fs-5">0</p>
                        <p className="p-0 m-0 fs-10 light-text">Premium</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="fs-5 m-0 fs-7 text-black mt-3">Template Media View</p>
                    <p className="fs-9 light-text">Template Media Card Aspect Ratio</p>
                    <div className="select-cards d-flex justify-content-evenly gap-4">
                      <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                        <p className="p-0 m-0 fs-5">1</p>
                        <p className="p-0 m-0 fs-10 light-text">Landscape</p>
                      </div>
                      <div className="select-cards-info d-flex flex-column text-center mu-4">
                        <p className="p-0 m-0 fs-5">0</p>
                        <p className="p-0 m-0 fs-10 light-text">Square</p>
                      </div>
                      <div className="select-cards-info d-flex flex-column text-center mu-4">
                        <p className="p-0 m-0 fs-5">1</p>
                        <p className="p-0 m-0 fs-10 light-text">Portrait</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="fs-5 m-0 fs-7 text-black mt-3">Template Media Sizes</p>
                    <p className="fs-9 light-text">Template Media Card Sizes</p>
                    <div className="select-cards d-flex justify-content-evenly gap-4">
                      <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                        <p className="p-0 m-0 fs-5">1</p>
                        <p className="p-0 m-0 fs-10 light-text">HD</p>
                      </div>
                      <div className="select-cards-info d-flex flex-column text-center mu-4">
                        <p className="p-0 m-0 fs-5">0</p>
                        <p className="p-0 m-0 fs-10 light-text">Full HD</p>
                      </div>
                      <div className="select-cards-info d-flex flex-column text-center mu-4">
                        <p className="p-0 m-0 fs-5">0</p>
                        <p className="p-0 m-0 fs-10 light-text">UHD</p>
                      </div>
                      <div className="select-cards-info d-flex flex-column text-center mu-4">
                        <p className="p-0 m-0 fs-5">0</p>
                        <p className="p-0 m-0 fs-10 light-text">6K</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="fs-5 m-0 fs-7 text-black mt-3">Template Duration</p>
                    <p className="fs-9 light-text">Template Media Card Sizes</p>
                    <div className="select-cards d-flex justify-content-evenly gap-4">
                      <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                        <p className="p-0 m-0 fs-5">15</p>
                        <p className="p-0 m-0 fs-10 light-text">Sec</p>
                      </div>
                      <div className="select-cards-info d-flex flex-column text-center cursor-pointer">
                        <p className="p-0 m-0 fs-5">30</p>
                        <p className="p-0 m-0 fs-10 light-text">Sec</p>
                      </div>
                      <div className="select-cards-info d-flex flex-column text-center mu-4">
                        <p className="p-0 m-0 fs-5">1-</p>
                        <p className="p-0 m-0 fs-10 light-text">Min</p>
                      </div>
                      <div className="select-cards-info d-flex flex-column text-center mu-4">
                        <p className="p-0 m-0 fs-5">1+</p>
                        <p className="p-0 m-0 fs-10 light-text">Min</p>
                      </div>
                    </div>
                  </div>
                  <div className="filter-info-slider mt-4"></div>
                </div>
              </Box>
            </Drawer>
          </Grid>
        </Grid>
        <Grid container spacing={2} className="mt-2">
          {error ? (
            <Grid size={12}>
              <p className="text-danger">{error}</p>
            </Grid>
          ) : isLoading ? (
            <Grid size={12}>
              <p>Loading templates...</p>
            </Grid>
          ) : savedTemplates.length > 0 ? (
            savedTemplates.map((savedTemplate, index) => {
              // savedTemplate.variant may be an object or an id; handle object shape safely
              const variant = savedTemplate?.variant && typeof savedTemplate.variant === "object"
                ? savedTemplate.variant
                : savedTemplate?.variantObject || savedTemplate; // fallback keys if API shape differs

              return (
                <InvitationCard
                  key={index}
                  thumbnailVideo={variant?.thumbnail_video || ""}
                  title={variant?.name || "CARD VIDEO TITLE NAME"}
                  editedDate={savedTemplate?.edited_date || "7:25 AM Nov 26, 2024"}
                  thumbnailImage={variant?.thumbnail_image || ""}
                  templateId={savedTemplate?.id || ""}
                />
              );
            })
          ) : (
            <Grid size={12}>
              <p>No templates found.</p>
            </Grid>
          )}
        </Grid>
      </Container>
    </>
  );
};

export default MyTemplete;