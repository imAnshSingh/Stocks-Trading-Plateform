import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

const Signup = ({ initialMode = "signup" }) => {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(initialMode !== "login");
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const [signUpData, setSignUpData] = useState({
    email: "",
    username: "",
    password: "",
  });

  useEffect(() => {
    setIsSignUp(initialMode !== "login");
    setLoginData({ email: "", password: "" });
    setSignUpData({ email: "", username: "", password: "" });
  }, [initialMode]);

  const handleError = (err) =>
    toast.error(err, {
      position: "bottom-left",
    });
  const handleSuccess = (msg) =>
    toast.success(msg, {
      position: "bottom-right",
    });

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignUpChange = (e) => {
    setSignUpData({
      ...signUpData,
      [e.target.name]: e.target.value,
    });
  };

  const dashboardUrl = import.meta.env.VITE_DASHBOARD_URL || "http://localhost:5174";

  const redirectToDashboard = () => {
    window.location.replace(dashboardUrl);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:8080/login",
        {
          ...loginData,
        },
        { withCredentials: true }
      );
      const { success, message, token, user } = data;
      if (success) {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
        handleSuccess(message);
        setTimeout(() => {
          redirectToDashboard();
        }, 1000);
      } else {
        handleError(message || "Login failed");
      }
    } catch (error) {
      handleError(error.response?.data?.message || "Login failed");
    }
    setLoginData({ email: "", password: "" });
  };

  const handleSignUpSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:8080/signup",
        {
          ...signUpData,
        },
        { withCredentials: true }
      );

      const { success, message, token, user } = data;
      if (success) {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
        handleSuccess(message);
        setTimeout(() => {
          redirectToDashboard();
        }, 1000);
      } else {
        handleError(message || "Signup failed");
      }
    } catch (error) {
      handleError(error.response?.data?.message || "Signup failed");
    }
    setSignUpData({ email: "", username: "", password: "" });
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}
    >
      <ToastContainer />
      <div className="card shadow border-0 p-4" style={{ width: "400px" }}>
        <div className="text-center mb-4">
          <img
            src="https://zerodha.com/static/images/logo.svg"
            alt="Zerodha"
            style={{ width: "140px" }}
          />
          <h4 className="mt-3">{isSignUp ? "Create Account" : "Login to Kite"}</h4>
          <p className="text-muted small">
            {isSignUp ? "Join Zerodha today" : "Access your Zerodha account"}
          </p>
        </div>

        {!isSignUp && (
          <form onSubmit={handleLoginSubmit}>
            <div className="mb-3">
              <input
                type="email"
                className="form-control"
                name="email"
                placeholder="Email Address"
                value={loginData.email}
                onChange={handleLoginChange}
                required
              />
            </div>

            <div className="mb-4">
              <input
                type="password"
                className="form-control"
                name="password"
                placeholder="Password"
                value={loginData.password}
                onChange={handleLoginChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn w-100 text-white"
              style={{ backgroundColor: "#387ed1" }}
            >
              Login
            </button>
          </form>
        )}

        {isSignUp && (
          <form onSubmit={handleSignUpSubmit}>
            <div className="mb-3">
              <input
                type="email"
                className="form-control"
                name="email"
                placeholder="Email Address"
                value={signUpData.email}
                onChange={handleSignUpChange}
                required
              />
            </div>

            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                name="username"
                placeholder="Username"
                value={signUpData.username}
                onChange={handleSignUpChange}
                required
              />
            </div>

            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                name="password"
                placeholder="Password"
                value={signUpData.password}
                onChange={handleSignUpChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn w-100 text-white"
              style={{ backgroundColor: "#387ed1" }}
            >
              Sign Up
            </button>
          </form>
        )}

        <div className="text-center mt-3">
          <small>
            {isSignUp ? "Already have an account? " : "Don't have an account? "}
            <Link
              to={isSignUp ? "/login" : "/signup"}
              className="text-decoration-none"
              style={{ color: "#387ed1", cursor: "pointer" }}
            >
              {isSignUp ? "Login" : "Sign Up"}
            </Link>
          </small>
        </div>
      </div>
    </div>
  );
};

export default Signup;