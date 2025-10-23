"use client";
import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Checkbox from "@mui/material/Checkbox";
import Grid from "@mui/material/Grid2";
import Link from "next/link";
import apiClient from "@/services/apiClient";


const initialState = {
  fullName: "",
  email: "",
  phone: "",
  dob: "",
  password: "",
  confirmPassword: "",
  address: "",
  pincode: "",
  terms: false,
};

const SignUp = ({ updateuserdetails }) => {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [profilePic, setProfilePic] = useState(null);
  const [profilePicPreview, setProfilePicPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [lastDob, setLastDob] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(form.email))
      newErrors.email = "Invalid email address";
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(form.phone)) {
      newErrors.phone = "Phone number must be exactly 10 digits";
    }

    if (!form.dob.trim()) newErrors.dob = "Date of birth is required";
    if (!form.password) newErrors.password = "Password is required";
    else if (form.password.length < 8)
      newErrors.password = "Password must be at least 8 characters";
    if (form.password !== form.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.pincode.trim()) newErrors.pincode = "Pincode/Zipcode is required";
    if (!profilePic) newErrors.profilePic = "Profile picture is required";
    if (!form.terms) newErrors.terms = "You must agree to terms";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitting(true);

      const formData = new FormData();
      formData.append("name", form.fullName);
      formData.append("email", form.email);
      formData.append("phone", form.phone);
      formData.append("dob", form.dob);
      formData.append("password", form.password);
      formData.append("confirm_password", form.confirmPassword);
      formData.append("address", form.address);
      formData.append("pincode", form.pincode);
      formData.append("terms", form.terms ? "true" : "false");
      if (profilePic) {
        formData.append("profile_pic", profilePic);
      }

      try {
        const response = await apiClient.post("user_registration", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        alert("Signup successful!");
        setForm(initialState);
        setProfilePic(null);
        setProfilePicPreview(null);
      } catch (error) {
        if (error.response && error.response.data) {
          alert("Signup failed: " + (error.response.data.detail || "Unknown error"));
        } else {
          alert("Network error: " + error.message);
        }
      } finally {
        setSubmitting(false);
      }
    }
  };


  const handleDobChange = (e) => {
    let value = e.target.value;

    // If cleared, allow empty
    if (value === "") {
      setLastDob("");
      setForm((prev) => ({ ...prev, dob: "" }));
      return;
    }

    // Remove all non-digit characters, limit to 8 digits
    let digits = value.replace(/\D/g, "").slice(0, 8);

    // Validate day (first 2 digits)
    let day = digits.slice(0, 2);
    if (day.length === 2) {
      const dayNum = parseInt(day, 10);
      if (dayNum < 1 || dayNum > 31) {
        // Remove the last entered digit if invalid
        digits = digits.slice(0, 1);
      }
    }

    // Validate month (next 2 digits)
    let month = digits.slice(2, 4);
    if (month.length === 2) {
      const monthNum = parseInt(month, 10);
      if (monthNum < 1 || monthNum > 12) {
        // Remove the last entered digit if invalid
        digits = digits.slice(0, 2) + digits.slice(2, 3);
      }
    }

    // If deleting (input is shorter than before), just update
    if (value.length < lastDob.length) {
      let formatted = "";
      if (digits.length <= 2) {
        formatted = digits;
      } else if (digits.length <= 4) {
        formatted = digits.slice(0, 2) + "/" + digits.slice(2);
      } else {
        formatted =
          digits.slice(0, 2) +
          "/" +
          digits.slice(2, 4) +
          "/" +
          digits.slice(4);
      }
      setLastDob(formatted);
      setForm((prev) => ({ ...prev, dob: formatted }));
      return;
    }

    // If adding, auto-insert slashes
    let formatted = "";
    if (digits.length <= 2) {
      formatted = digits.length === 2 ? digits + "/" : digits;
    } else if (digits.length <= 4) {
      formatted = digits.slice(0, 2) + "/" + digits.slice(2);
    } else {
      formatted =
        digits.slice(0, 2) +
        "/" +
        digits.slice(2, 4) +
        "/" +
        digits.slice(4);
    }
    setLastDob(formatted);
    setForm((prev) => ({ ...prev, dob: formatted }));
  };

  const label = { inputProps: { "aria-label": "Checkbox demo" } };

  return (
    <>
      <form className="m-5 fs-8" onSubmit={handleSubmit} noValidate>
        <div className="text-center mb-4">
          <h1 className="fs-4">Sign Up</h1>
          <p className="text-light">Your Social Campaigns</p>
        </div>
        <div className="d-flex justify-content-between gap-2 mb-3">
          {/* gmail */}
          <div className="w-100 d-flex p-2 flex-row border rounded">
            <div>
              <img
                alt="Logo"
                src="https://thevfx.studio/media/svg/brand-logos/google-icon.svg"
                className="me-3"
                style={{ width: "20px" }}
              />
            </div>
            <div>Sign with Google</div>
          </div>
          {/* apple */}
          <div className="w-100 p-2 d-flex flex-row border rounded ">
            <div>
              <img
                alt="Logo"
                src="https://thevfx.studio/media/svg/brand-logos/apple-black.svg"
                className="theme-light-show h-15px me-3"
                style={{ width: "15px" }}
              />
            </div>
            <div>Sign with Apple</div>
          </div>
        </div>
        <div className="p-2 text-center">
          <div>Or with email</div>
        </div>
        <div className="form-group mb-3">
          <label htmlFor="fullName" className="bold fs-8 mb-1 ">
            Full name
          </label>
          <input
            type="text"
            className="form-control fs-8"
            id="fullName"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Enter Name"
          />
          {errors.fullName && (
            <small className="text-danger">{errors.fullName}</small>
          )}
        </div>
        <div className="form-group mb-3">
          <label htmlFor="email" className="mb-1 fs-7">
            Email
          </label>
          <input
            type="email"
            className="form-control fs-8"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
          />
          {errors.email && (
            <small className="text-danger">{errors.email}</small>
          )}
        </div>
        <div className="form-group mb-3">
          <label htmlFor="phonenumber" className="mb-1 fs-7">
            Phone Number
          </label>
          <input
            type="text"
            className="form-control fs-8"
            id="phone"
            name="phone"
            value={form.phone}
            onChange={(e) => {
              // Allow only digits
              const value = e.target.value.replace(/\D/g, "");
              setForm((prev) => ({ ...prev, phone: value }));
            }}
            placeholder="Phone Number"
            maxLength={10}
          />
          {errors.phone && (
            <small className="text-danger">{errors.phone}</small>
          )}
        </div>

        <div className="form-group mb-3">
          <label htmlFor="DOB" className="mb-1 fs-7">
            Date of Birth (DD/MM/YYYY)
          </label>

          <input
            type="text"
            className="form-control fs-8"
            id="dob"
            name="dob"
            value={form.dob}
            onChange={handleDobChange}
            placeholder="DD/MM/YYYY"
            maxLength={10}
          />
          {errors.dob && (
            <small className="text-danger">{errors.dob}</small>
          )}

          {errors.dob && (
            <small className="text-danger">{errors.dob}</small>
          )}
        </div>

        <div className="form-group mb-3">
          <label htmlFor="password" className="mb-1 fs-7">
            Password
          </label>
          <input
            type="password"
            className="form-control fs-8"
            id="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
          />
          <Typography className="fs-10 mt-1">
            Use 8 or more characters with a mix of letters, numbers & symbols.
          </Typography>
          {errors.password && (
            <small className="text-danger">{errors.password}</small>
          )}
        </div>
        <div className="form-group mb-3">
          <label htmlFor="confirmPassword" className="mb-1 fs-7">
            Confirm Password
          </label>
          <input
            type="password"
            className="form-control fs-8"
            id="confirmPassword"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm Password"
          />
          {errors.confirmPassword && (
            <small className="text-danger">{errors.confirmPassword}</small>
          )}
        </div>
        <div className="form-group mb-3">
          <label htmlFor="address" className="mb-1 fs-7">
            Address
          </label>
          <input
            type="text"
            className="form-control fs-8"
            id="address"
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Address"
          />
          {errors.address && (
            <small className="text-danger">{errors.address}</small>
          )}
        </div>
        <div className="form-group mb-3">
          <label htmlFor="pincode" className="mb-1 fs-7">
            Area Pincode / Zipcode
          </label>
          <input
            type="text"
            className="form-control fs-8"
            id="pincode"
            name="pincode"
            value={form.pincode}
            onChange={handleChange}
            placeholder="Pincode / Zipcode"
          />
          {errors.pincode && (
            <small className="text-danger">{errors.pincode}</small>
          )}
        </div>
        <div className="form-group mb-3" >
          <label htmlFor="profilePic" className="mb-1 fs-7">
            Profile Picture
          </label>
          <div style={{ display: "flex", alignItems: "start" }}>
            <input
              type="file"
              id="profilePic"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  setProfilePic(file);
                  setProfilePicPreview(URL.createObjectURL(file));
                }
              }}
            />
            <Button
              variant="outlined"
              size="small"
              className="me-2 mt-2"
              component="span"
              onClick={() => document.getElementById("profilePic").click()}
            >
              {profilePicPreview ? "Change Image" : "Upload Image"}
            </Button>
            {profilePicPreview && (
              <div className="">
                <img
                  src={profilePicPreview}
                  alt="Profile Preview"
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "1px solid #ccc"
                  }}
                />
              </div>
            )}
          </div>
        </div>
        {errors.profilePic && (
          <small className="text-danger">{errors.profilePic}</small>
        )}

        <Grid container>
          <Grid>
            <Checkbox
              {...label}
              name="terms"
              checked={form.terms}
              onChange={handleChange}
            />
            <span className="fs-7">I Agree & </span>
            <Link href="" className="linkclass fs-7">
              Terms and conditions.
            </Link>
            {errors.terms && (
              <small className="text-danger ms-2">{errors.terms}</small>
            )}
          </Grid>
        </Grid>
        <div className="mt-2">
          <Button
            variant="contained"
            className="w-100 mt-3"
            size="small"
            type="submit"
            disabled={submitting}
          >
            {submitting ? "Signing Up..." : "Sign Up"}
          </Button>
          {/* <Button
            variant="contained"
            className="w-100 mt-3"
            size="small"
            onClick={() => updateuserdetails(true)}
            type="button"
          >
            Cancel
          </Button> */}
          <div
            className="mt-3 text-light  text-center fs-8"
            onClick={() => updateuserdetails(true)}
          >
            <span className="me-2 d-inline"> Already have an account?</span>
            <a
              href="#"
              className="text-black secondart-color  cursor-pointer "
              sx={{ cursor: "pointer" }}
            >
              Sign In
            </a>
          </div>
        </div>
      </form>
    </>
  );
};

export default SignUp;
