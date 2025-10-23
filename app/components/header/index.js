"use client";
import React, { useEffect, useState, useRef } from "react";
import {
  Container,
  Drawer,
  IconButton,
  Box,
  Menu,
  MenuItem,
  Button,
  List,
  ListItem,
  ListItemText,
  Divider,
  Snackbar,
  Alert,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ComputerIcon from "@mui/icons-material/Computer";
import Link from "next/link";
import Login from "../Login";
import SignUp from "../SignUp";
import apiClient from "@/services/apiClient";
import { useAuth } from "@/app/authContext";
import { useRouter } from "next/navigation";

const MyVideos = () => {
  const router = useRouter();
  const { isAuthenticated, logout } = useAuth();

  // Data and derived lists
  const [data, setData] = useState([]);
  const visibleCount = 4;
  const visibleItems = data.slice(0, visibleCount);
  const moreItems = data.slice(visibleCount);

  // UI states
  const [anchorEl, setAnchorEl] = useState(null); // anchor for top-level menus
  const [openIndex, setOpenIndex] = useState(null); // index | 'more' | 'more-<idx>'
  const hoverTimeout = useRef(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);

  // auth/drawer/snackbar states
  const [openSigninDrawer, setOpenSigninDrawer] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(true); // true => Login, false => SignUp
  const [openSnackbar, setOpenSnackbar] = useState(false);

  // responsive: mobile drawer
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // fetch categories (real-time friendly)
    apiClient
      .get("category-detail/")
      .then((res) => {
        if (res && res.data) {
          setData(res.data.results || []);
        }
      })
      .catch((err) => {
        console.error("Error fetching categories:", err);
      });

    // responsive listener
    const handleResize = () => {
      setIsMobile(window.innerWidth < 900); // threshold you can change
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // compute selected category's subcategories
  const selectedCategory = data.find((c) => c.id === selectedCategoryId);
  const selectedSubcategories = selectedCategory?.subcategories || [];

  // Hover handlers
  const clearHoverTimeout = () => {
    if (hoverTimeout.current) {
      clearTimeout(hoverTimeout.current);
      hoverTimeout.current = null;
    }
  };

  const handleMouseEnter = (indexOrKey, event) => {
    clearHoverTimeout();
    setAnchorEl(event.currentTarget);
    setOpenIndex(indexOrKey);

    // determine and set selectedCategoryId depending on whether it's a normal item or more item
    if (typeof indexOrKey === "number") {
      const cat = data[indexOrKey];
      setSelectedCategoryId(cat?.id ?? null);
    } else if (typeof indexOrKey === "string") {
      if (indexOrKey === "more") {
        // hovering the More main button itself — not selecting an item yet
        setSelectedCategoryId(null);
      } else if (indexOrKey.startsWith("more-")) {
        const parts = indexOrKey.split("-");
        const mi = parseInt(parts[1], 10);
        const cat = moreItems[mi];
        setSelectedCategoryId(cat?.id ?? null);
      }
    }
  };

  const handleMouseLeave = () => {
    // set a small timeout to allow moving into the menu without flicker
    hoverTimeout.current = setTimeout(() => {
      setOpenIndex(null);
      setAnchorEl(null);
      setSelectedCategoryId(null);
    }, 250);
  };

  // Mobile menu toggle
  const toggleMobileMenu = (open) => () => {
    setMobileMenuOpen(open);
  };

  // Signin Drawer
  const toggleSigninDrawer = (open, showLogin = true) => () => {
    setShowLoginForm(showLogin);
    setOpenSigninDrawer(open);
  };

  // Snackbar
  const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") return;
    setOpenSnackbar(false);
  };

  // Logout handler: call provided logout, show snackbar, redirect home
  const handleLogout = async () => {
    try {
      await logout(); // assuming logout returns a promise
    } catch (err) {
      console.warn("Logout error:", err);
    }
    setOpenSnackbar(true);
    // redirect to home - you can change destination
    router.push("/");
  };

  // login success callback from Login component
  const handleLoginSuccess = () => {
    setOpenSigninDrawer(false);
    setOpenSnackbar(true);
  };

  // Helper: render submenu content (same as your original structure but simplified to fit here)
  const SubmenuContent = ({ parentItem }) => {
    if (!selectedSubcategories || selectedSubcategories.length === 0) {
      return <p className="text-muted p-4">No subcategories found.</p>;
    }

    return (
      <div className="p-3" style={{ minWidth: 360 }}>
        <div className="d-flex justify-content-between">
          <div style={{ flex: "0 0 48%" }}>
            {selectedSubcategories.slice(0, 2).map((step) => (
              <Link
                key={step.id}
                href={{
                  pathname: "/subCategory",
                  query: { id: step.id, categoryId: parentItem?.id, name: step.name },
                }}
                className="d-flex align-items-center mb-3"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <span className="me-3">
                  {step.thumbnail?.endsWith?.(".mp4") ? (
                    <video
                      src={`${step.thumbnail}`}
                      width="60"
                      height="60"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="rounded"
                    />
                  ) : (
                    <img src={step.thumbnail} alt={step.name} width="60" height="60" className="rounded" />
                  )}
                </span>
                <div>
                  <div style={{ fontWeight: 600 }}>{step.name}</div>
                  <div className="text-muted" style={{ fontSize: 12 }}>
                    {parentItem?.name}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {selectedSubcategories.length > 2 && (
            <div style={{ flex: "0 0 48%" }}>
              {selectedSubcategories.slice(2).map((step) => (
                <Link
                  key={step.id}
                  href={{
                    pathname: "/subCategory",
                    query: { id: step.id, categoryId: parentItem?.id, name: step.name },
                  }}
                  className="d-flex align-items-center mb-3"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <span className="me-3">
                    {step.thumbnail?.endsWith?.(".mp4") ? (
                      <video
                        src={`${step.thumbnail}`}
                        width="60"
                        height="60"
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="rounded"
                      />
                    ) : (
                      <img src={step.thumbnail} alt={step.name} width="60" height="60" className="rounded" />
                    )}
                  </span>
                  <div>
                    <div style={{ fontWeight: 600 }}>{step.name}</div>
                    <div className="text-muted" style={{ fontSize: 12 }}>
                      {parentItem?.name}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  // Render
  return (
    <>
      <Box component="header" className="header position-fixed w-100 z-1" sx={{ top: 0, left: 0, right: 0, bgcolor: "transparent" }}>
        <Container maxWidth="xl">
          <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ height: 64 }}>
            <Box display="flex" alignItems="center" gap={2}>
              <Link href="/" className="pointer" style={{ display: "flex", alignItems: "center" }}>
                <img src="../../images/logo-light-mode.svg" className="h-30px h-lg-30px" alt="logo" />
              </Link>

              {/* Desktop Menu - hide on mobile */}
              {!isMobile && (
                <Box display="flex" alignItems="center" gap={1}>
                  {visibleItems.map((item, idx) => (
                    <Box
                      key={item.id ?? idx}
                      onMouseLeave={handleMouseLeave}
                      sx={{ display: "inline-block", position: "relative" }}
                    >
                      <Button
                        id={`basic-button-${idx}`}
                        className="light-text"
                        onMouseEnter={(e) => handleMouseEnter(idx, e)}
                        sx={{
                          backgroundColor: openIndex === idx ? "#f0f0f0" : "transparent",
                          "&:hover": { backgroundColor: "#f0f0f0", color: "#3c52b2" },
                          textTransform: "none",
                        }}
                      >
                        <ArrowDropDownIcon sx={{ mr: 0.5 }} />
                        <span>{item.name}</span>
                      </Button>

                      {openIndex === idx && anchorEl && (
                        <Menu
                          anchorEl={anchorEl}
                          open={true}
                          onClose={() => setOpenIndex(null)}
                          MenuListProps={{
                            onMouseEnter: () => clearHoverTimeout(),
                            onMouseLeave: handleMouseLeave,
                            "aria-labelledby": `basic-button-${idx}`,
                          }}
                          anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                          transformOrigin={{ vertical: "top", horizontal: "left" }}
                          elevation={3}
                        >
                          <SubmenuContent parentItem={item} />
                        </Menu>
                      )}
                    </Box>
                  ))}

                  {/* More dropdown */}
                  {moreItems.length > 0 && (
                    <Box onMouseLeave={handleMouseLeave} sx={{ display: "inline-block", position: "relative" }}>
                      <Button
                        id="more-button"
                        className="light-text"
                        onMouseEnter={(e) => handleMouseEnter("more", e)}
                        sx={{
                          backgroundColor: openIndex === "more" ? "#f0f0f0" : "transparent",
                          "&:hover": { backgroundColor: "#f0f0f0", color: "#3c52b2" },
                          textTransform: "none",
                        }}
                      >
                        <ArrowDropDownIcon sx={{ mr: 0.5 }} />
                        <span>More</span>
                      </Button>

                      {openIndex && String(openIndex).startsWith("more") && anchorEl && (
                        <Menu
                          anchorEl={anchorEl}
                          open={true}
                          onClose={() => setOpenIndex(null)}
                          MenuListProps={{
                            onMouseEnter: () => clearHoverTimeout(),
                            onMouseLeave: handleMouseLeave,
                            "aria-labelledby": `more-button`,
                          }}
                          anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                          transformOrigin={{ vertical: "top", horizontal: "left" }}
                          elevation={3}
                        >
                          {/* First column: list remaining categories */}
                          <Box sx={{ display: "flex", minWidth: 320 }}>
                            <Box sx={{ minWidth: 220 }}>
                              {moreItems.map((item, mIdx) => (
                                <MenuItem
                                  key={item.id ?? mIdx}
                                  onMouseEnter={(e) => handleMouseEnter(`more-${mIdx}`, e)}
                                  onClick={() => {
                                    // On click go to category page or sub page
                                    router.push({ pathname: "/category", query: { id: item.id } });
                                    setOpenIndex(null);
                                  }}
                                  sx={{ justifyContent: "space-between", whiteSpace: "normal" }}
                                >
                                  <span style={{ fontWeight: 500 }}>{item.name}</span>
                                  <ArrowDropDownIcon sx={{ fontSize: 18 }} />
                                </MenuItem>
                              ))}
                            </Box>

                            {/* Right column: show subcategory preview when hovering an item inside More */}
                            <Box sx={{ borderLeft: "1px solid #eee", flex: 1 }}>
                              {selectedCategoryId ? (
                                <SubmenuContent parentItem={data.find((c) => c.id === selectedCategoryId) || null} />
                              ) : (
                                <Box p={2}>
                                  <div className="text-muted">Hover an item to preview subcategories</div>
                                </Box>
                              )}
                            </Box>
                          </Box>
                        </Menu>
                      )}
                    </Box>
                  )}
                </Box>
              )}
            </Box>

            {/* Right side icons / mobile menu icon */}
            <Box display="flex" alignItems="center" gap={2}>
              {!isMobile ? (
                <>
                  {isAuthenticated ? (
                    <>
                      <Link href="/my-templete">
                        <ComputerIcon className="light-text" />
                      </Link>
                      <Link href="/assets-page">
                        {/* inline svg kept as in original */}
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path opacity="0.3" d="M22 12C22 13.8 21.5 15.5 20.7 17L14.9 7H20.7C21.5 8.5 22 10.2 22 12ZM3.3 7L6.2 12L12 2C8.3 2 5.1 4 3.3 7ZM3.3 17C5 20 8.3 22 12 22L14.9 17H3.3Z" fill="currentColor" />
                          <path d="M20.7 7H9.2L12.1 2C15.7 2 18.9 4 20.7 7ZM3.3 7C2.4 8.5 2 10.2 2 12C2 13.8 2.5 15.5 3.3 17H9.10001L3.3 7ZM17.8 12L12 22C15.7 22 18.9 20 20.7 17L17.8 12Z" fill="currentColor" />
                        </svg>
                      </Link>

                      <a className="user-pic" href="#" onClick={(e) => e.preventDefault()}>
                        <img src="https://www.w3schools.com/images/picture.jpg" width={28} alt="user" style={{ borderRadius: "50%" }} />
                      </a>

                      {/* Profile dropdown simplified: show small menu with options */}
                      <Button onClick={(e) => handleMouseEnter("profile", e)} sx={{ textTransform: "none" }}>
                        Profile
                      </Button>
                      <Menu
                        anchorEl={anchorEl}
                        open={openIndex === "profile"}
                        onClose={() => setOpenIndex(null)}
                        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                        transformOrigin={{ vertical: "top", horizontal: "right" }}
                      >
                        <List sx={{ width: 250 }}>
                          <ListItem>
                            <ListItemText primary="Online User" secondary="OUID0000001" />
                          </ListItem>
                          <Divider />
                          <MenuItem onClick={() => router.push("/profile-details")}>Profile Setting</MenuItem>
                          <MenuItem onClick={handleLogout}>Logout</MenuItem>
                        </List>
                      </Menu>
                    </>
                  ) : (
                    <Button variant="contained" onClick={toggleSigninDrawer(true, true)} size="small">
                      Sign In
                    </Button>
                  )}
                </>
              ) : (
                // Mobile: show hamburger icon only
                <IconButton edge="end" color="inherit" onClick={toggleMobileMenu(true)}>
                  <MenuIcon />
                </IconButton>
              )}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Mobile Drawer with full list */}
      <Drawer anchor="left" open={mobileMenuOpen} onClose={toggleMobileMenu(false)}>
        <Box sx={{ width: 300 }} role="presentation" onClick={toggleMobileMenu(false)} onKeyDown={toggleMobileMenu(false)}>
          <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <img src="../../images/logo-light-mode.svg" alt="logo" style={{ height: 36 }} />
          </Box>
          <Divider />
          <List>
            {data.map((cat) => (
              <ListItem key={cat.id} button onClick={() => router.push({ pathname: "/category", query: { id: cat.id } })}>
                <ListItemText primary={cat.name} />
              </ListItem>
            ))}
          </List>
          <Divider />
          <Box sx={{ p: 2 }}>
            {isAuthenticated ? (
              <>
                <Button fullWidth variant="outlined" onClick={handleLogout} sx={{ mb: 1 }}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button fullWidth variant="contained" onClick={toggleSigninDrawer(true, true)} sx={{ mb: 1 }}>
                  Sign In
                </Button>
                <Button fullWidth variant="outlined" onClick={toggleSigninDrawer(true, false)}>
                  Sign Up
                </Button>
              </>
            )}
          </Box>
        </Box>
      </Drawer>

      {/* Sign In / Sign Up Drawer (right side) */}
      <Drawer anchor="right" open={openSigninDrawer} onClose={toggleSigninDrawer(false)}>
        <Box sx={{ width: { xs: 320, sm: 420 }, p: 2 }}>
          {showLoginForm ? (
            <Login updateuserdetails={() => {}} setOpenDraw={setOpenSigninDrawer} onLoginSuccess={handleLoginSuccess} />
          ) : (
            <SignUp updateuserdetails={() => {}} />
          )}
        </Box>
      </Drawer>

      {/* Snackbar for login/logout feedback */}
      <Snackbar open={openSnackbar} autoHideDuration={2000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert onClose={handleCloseSnackbar} severity="success" sx={{ width: "100%" }}>
          Action completed successfully
        </Alert>
      </Snackbar>
    </>
  );
};

export default MyVideos;
