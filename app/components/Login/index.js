"use client";
import React, { useState } from "react";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid2";
import apiClient from "@/services/apiClient";

const Login = ({ updateuserdetails, setOpenDraw, onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  // Email validation regex
  const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;

  const validate = () => {
    const newErrors = {};
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!emailRegex.test(email)) newErrors.email = "Wrong email format";
    if (!password) newErrors.password = "Password is required";
    return newErrors;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setApiError("");
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setLoading(true);
      try {
        const response = await apiClient.post("user_login", {
          email,
          password,
        });

        const data = response.data;
        localStorage.setItem("access_token", data.access);

        console.log("Login response:", data);
        window.dispatchEvent(new Event("storage"));

        // Notify parent component of successful login
        onLoginSuccess();
        setOpenDraw(false);

      } catch (error) {
        if (error.response && error.response.data) {
          setApiError(error.response.data.detail || "Login failed");
        } else {
          setApiError("Network error: " + error.message);
        }
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <>
      <form className="m-5" onSubmit={handleLogin} noValidate>
        <img
          src="../../../../images/logo-light-mode.svg"
          className="login-logo"
          alt="Logo"
        />
        <div className="form-group mb-3">
          <label htmlFor="usr" className="bold mb-1 fs-7">
            Email:
          </label>
          <input
            type="text"
            className="form-control fs-8"
            id="usr"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
          />
          <Typography
            variant="caption"
            sx={{ display: "block" }}
            className="mt-2 text-danger"
          >
            {errors.email}
          </Typography>
        </div>
        <div className="form-group">
          <label htmlFor="pwd" className="mb-1 fs-7">
            Password:
          </label>
          <input
            type="password"
            className="form-control fs-8"
            id="pwd"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
          <Typography
            variant="caption"
            sx={{ display: "block" }}
            className="mt-2 text-danger"
          >
            {errors.password}
          </Typography>
          <a
            href="#"
            variant="caption"
            sx={{ display: "block" }}
            className="text-right fs-8 d-flex justify-content-end mt-2 secondart-color"
          >
            Forgot Password ?
          </a>
        </div>
        {apiError && (
          <Typography
            variant="caption"
            sx={{ display: "block" }}
            className="mt-2 text-danger"
          >
            {apiError}
          </Typography>
        )}
        <div className="mt-2">
          <Button
            variant="contained"
            className="w-100 mt-3"
            size="small"
            type="submit"
            disabled={loading}
          >
            {loading ? "Signing In..." : "Sign In"}
          </Button>
        </div>
        <div
          className="mt-5 text-light text-center fs-8"
          onClick={() => updateuserdetails(false)}
        >
          <span className="me-2 d-inline">Not a Member yet?</span>
          <a
            href="#"
            className="text-black secondart-color cursor-pointer"
            sx={{ cursor: "pointer" }}
          >
            Sign Up
          </a>
        </div>
      </form>
    </>
  );
};

export default Login;