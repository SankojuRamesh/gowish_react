"use client";
import React, { useEffect, useState } from "react";
import Grid from "@mui/material/Grid2";
import { Container, Button, Link, Drawer, Snackbar, IconButton } from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';
import SubCategory from "../category/subCategory";
import InvitationCard from "./invitationCard";
import apiClient from "@/services/apiClient";
import Login from "../Login";
import SignUp from "../SignUp";
import { useSearchParams } from "next/navigation";

import "./style.css";

const TemplateView = () => {
  const searchParams = useSearchParams();
  const templateId = searchParams.get('templateId');
  const [variants, setVariants] = useState([]);
  const [startIndex, setStartIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [userLogin, setUserLogin] = useState(false);
  const [userdetails, setuserdetails] = useState(true);
  const [openDraw, setOpenDraw] = useState(false);
  const [open, setOpen] = useState(false);
  const [isTemplateSaved, setIsTemplateSaved] = useState(false); // New state to track if template is saved

  useEffect(() => {
    // Fetch template variants
    apiClient
      .get(`template-variants/`)
      .then((response) => {
        const filteredVariants = response.data.results.filter(
          (variant) => variant.template == templateId
        );
        setVariants(filteredVariants);
        if (filteredVariants.length > 0) {
          setSelectedVariant(filteredVariants[0]);
        }
      })
      .catch((error) => console.error('Error fetching variants:', error));
  }, [templateId]);

  useEffect(() => {
    // Check if the selected variant is already saved in /user-favorite-templates/
    if (selectedVariant) {
      const token = localStorage.getItem("access_token");
      if (token) {
        apiClient
        // https://api.onebrand.live/api/user-favorite-templates/
          .get('/user-favorite-templates/', {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })
          .then((response) => {
            const savedTemplates = response.data;
            console.log("savedTemplates:", savedTemplates, selectedVariant.id);

            const isSaved = savedTemplates.some(
              (template) => template.variant === selectedVariant.id  // Adjust user ID as needed
            );
            setIsTemplateSaved(isSaved);
          })
          .catch((error) => console.error('Error checking saved templates:', error));
      }
    }
  }, [selectedVariant]);

  const visibleCount = 4;
  const canGoPrev = startIndex > 0;
  const canGoNext = startIndex + visibleCount < variants.length;
  const visibleVariants = variants.slice(startIndex, startIndex + visibleCount);

  const handlePrev = () => {
    if (canGoPrev) setStartIndex(startIndex - 1);
  };

  const handleNext = () => {
    if (canGoNext) setStartIndex(startIndex + 1);
  };

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') return;
    setOpen(false);
  };

  const action = (
    <React.Fragment>
      <IconButton
        size="small"
        aria-label="close"
        color="success"
        onClick={handleClose}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    </React.Fragment>
  );

  const payload = {
    template: templateId,
    variant: selectedVariant?.id,
    category: 1,
    subcategory: 1,
    state: "active",
    is_wishlist: false,
    is_favorite: true,
    is_purchased: false,
    is_downloaded: false,
    is_shared: false,
    is_archived: false,
    is_deleted: false,
    is_featured: false,
    shared_with: [],
    render_count: 0,
    user: 2,
  };

  const onSaveTemplate = (token, payload) => {
    apiClient
      .post('/user-favorite-templates/', payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      })
      .then((response) => {
        setOpen(true);
        setIsTemplateSaved(true); // Update state to disable button after saving
      })
      .catch((error) => {
        console.error(error.response?.data || error.message);
      });
  };

  const handleSaveAsTemplate = () => {
    const token = localStorage.getItem("access_token");
    if (token) {
      onSaveTemplate(token, payload);
      setOpenDraw(false);
    } else {
      setOpenDraw(true);
    }
  };

  const toggleDrawer = (newOpen) => () => {
    setOpenDraw(newOpen);
  };

  console.log("visibleVariants",selectedVariant);
  

  return (
    <Container className="main-container lt-100">
      <Grid container>
        <Grid>
          <h3 className="fs-5">Template View</h3>
          <p className="fs-9 light-text">Home - Template Details overview</p>
        </Grid>
      </Grid>

      <Grid container spacing={1}>
        <Grid size={{ xs: 12, md: 7}}>
          <div className="video-container">
            {selectedVariant ? (
              <video
                className="responsive-video card-rounded"
                src={selectedVariant.thumbnail_video}
                controls
                poster={selectedVariant.thumbnail_image}
              >
                Your browser does not support the video tag.
              </video>
            ) : (
              <div>Loading...</div>
            )}
          </div>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }} className="bg-white p-4">
          <div className="select-cards d-flex justify-content-center gap-2">
            {variants.length > visibleCount && (
              <button onClick={handlePrev} disabled={!canGoPrev} className="carousel-btn">
                ←
              </button>
            )}
            {visibleVariants.map((variant, idx) => (
              <div
                key={idx}
                className={`select-cards-info d-flex flex-column text-center cursor-pointer ${selectedVariant && selectedVariant.id === variant.id ? 'selected' : ''
                  }`}
                onClick={() => setSelectedVariant(variant)}
              >
                <p className="p-0 m-0 fs-8">{variant?.name}</p>
                <p className="p-0 m-0 fs-10 light-text">SEC</p>
              </div>
            ))}
            {variants.length > visibleCount && (
              <button onClick={handleNext} disabled={!canGoNext} className="carousel-btn">
                →
              </button>
            )}
          </div>

          <ul className="video-content-ul p-0 m-0">
            <li>
              <span>Social Platform info</span>
              <span>More View</span>
            </li>
            <li>
              <span>Type Of Media Template</span>
              <span>Video / Image</span>
            </li>
            <li>
              <span>Type Of Media Size</span>
              <span>Landscape [ 16 : 9 ]</span>
            </li>
            <li>
              <span>Media Tag</span>
              <span>Hindus</span>
            </li>
            <li>
              <span>Media variations</span>
              <span>Modern</span>
            </li>
            <li>
              <span>Media Duration</span>
              <span> {selectedVariant?.duration} Sec</span>
            </li>
            <li>
                <div className="d-flex flex-column">
                  <span className="text-black font-bold">{selectedVariant?.name || 'Design Template'}</span>
                  <span className="light-text">{selectedVariant ? `WDI${String(selectedVariant.id).padStart(9, '0')}` : ''}</span>
                </div>
                <div className="d-flex flex-column justify-content-end align-items-end">
                  <span className="fs-6">{selectedVariant?.price ? `Rs ${parseFloat(selectedVariant.price).toFixed(2)}` : '—'}</span>
                  <div>
                    <span className="fs-10">MRP</span>{" "}
                    <span className="fs-9">{selectedVariant?.mrp ? `Rs ${parseFloat(selectedVariant.mrp).toFixed(2)}` : '-'}</span>
                    {selectedVariant?.mrp && selectedVariant?.price ? (
                      <span className="fs-9 ml-2">[ {Math.round(((parseFloat(selectedVariant.mrp) - parseFloat(selectedVariant.price)) / parseFloat(selectedVariant.mrp)) * 100)}% Off]</span>
                    ) : null}
                  </div>
                </div>
            </li>
            <li>
              <div className="d-flex justify-content-between gap-4">
                <Link href="#">
                  <svg
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="light-text"
                  >
                    <path
                      d="M18.3721 4.65439C17.6415 4.23815 16.8052 4 15.9142 4C14.3444 4 12.9339 4.73924 12.003 5.89633C11.0657 4.73913 9.66 4 8.08626 4C7.19611 4 6.35789 4.23746 5.62804 4.65439C4.06148 5.54462 3 7.26056 3 9.24232C3 9.81001 3.08941 10.3491 3.25153 10.8593C4.12155 14.9013 9.69287 20 12.0034 20C14.2502 20 19.875 14.9013 20.7488 10.8593C20.9109 10.3491 21 9.81001 21 9.24232C21.0007 7.26056 19.9383 5.54462 18.3721 4.65439Z"
                      fill="currentColor"
                    />
                  </svg>
                </Link>
                <Link href="#">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="light-text"
                  >
                    <path
                      opacity="0.3"
                      d="M18.041 22.041C18.5932 22.041 19.041 21.5932 19.041 21.041C19.041 20.4887 18.5932 20.041 18.041 20.041C17.4887 20.041 17.041 20.4887 17.041 21.041C17.041 21.5932 17.4887 22.041 18.041 22.041Z"
                      fill="currentColor"
                    />
                    <path
                      opacity="0.3"
                      d="M6.04095 22.041C6.59324 22.041 7.04095 21.5932 7.04095 21.041C7.04095 20.4887 6.59324 20.041 6.04095 20.041C5.48867 20.041 5.04095 20.4887 5.04095 21.041C5.04095 21.5932 5.48867 22.041 6.04095 22.041Z"
                      fill="currentColor"
                    />
                    <path
                      opacity="0.3"
                      d="M7.04095 16.041L19.1409 15.1409C19.7409 15.1409 20.141 14.7409 20.341 14.1409L21.7409 8.34094C21.9409 7.64094 21.4409 7.04095 20.7409 7.04095H5.44095L7.04095 16.041Z"
                      fill="currentColor"
                    />
                    <path
                      d="M19.041 20.041H5.04096C4.74096 20.041 4.34095 19.841 4.14095 19.541C3.94095 19.241 3.94095 18.841 4.14095 18.541L6.04096 14.841L4.14095 4.64095L2.54096 3.84096C2.04096 3.64096 1.84095 3.04097 2.14095 2.54097C2.34095 2.04097 2.94096 1.84095 3.44096 2.14095L5.44096 3.14095C5.74096 3.24095 5.94096 3.54096 5.94096 3.84096L7.94096 14.841C7.94096 15.041 7.94095 15.241 7.84095 15.441L6.54096 18.041H19.041C19.641 18.041 20.041 18.441 20.041 19.041C20.041 19.641 19.641 20.041 19.041 20.041Z"
                      fill="currentColor"
                    />
                  </svg>
                </Link>
              </div>
              <div>
                <Button
                  variant="contained"
                  disableElevation
                  className="text-white my-2"
                  onClick={handleSaveAsTemplate}
                  disabled={isTemplateSaved} // Disable button if template is already saved
                >
                  {isTemplateSaved ? "Selected Variant Already Saved" : "Save As My Template"}
                </Button>

              </div>
            </li>
          </ul>
        </Grid>
      </Grid>

      <Drawer open={openDraw} onClose={toggleDrawer(false)} anchor="right">
        {userdetails ? (
          <Login updateuserdetails={setuserdetails} />
        ) : (
          <SignUp updateuserdetails={setuserdetails} />
        )}
      </Drawer>

      <Grid container spacing={1} className="mt-4">
        <Grid size={{ xs: 12, md: 6 }}>
          <h6 className="mb-0 text-black">Recommended Variations Templates</h6>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }} className="">
          <Link
            className="mb-0 text-black d-flex justify-content-end align-items-end fs-9 mb-0"
            href="/subCategory"
          >
            More View
          </Link>
        </Grid>
      </Grid>

      <Grid container spacing={2} className="mt-4">
        {variants.slice(0,3).map((v) => (
          <InvitationCard key={v.id} template={{ ...v, template: templateId }} />
        ))}
      </Grid>

      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={handleClose}
        message="Template Saved Successfully!"
        action={action}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Container>
  );
};

export default TemplateView;