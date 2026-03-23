import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";
import GoogleButton from "../components/GoogleButton";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import ParticlesBackground from "../components/ParticlesBackground";
import { Player } from "@lottiefiles/react-lottie-player";
import lockAnimation from "../assets/lottie/lock.json";
import "./Login.css";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [toast, setToast] = useState({ message: "", type: "" });

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "" }), 3000);
  };

  // ✅ NEW: SESSION EXPIRED HANDLING
  useEffect(() => {
    const expired = localStorage.getItem("sessionExpired");

    if (expired) {
      showToast("⚠️ Session expired. Please login again.", "error");
      localStorage.removeItem("sessionExpired");
    }
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/api/auth/login", form);
      login(res.data.token, res.data.user);
      showToast("✅ Login successful!", "success");
      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (err) {
      showToast(err.response?.data?.message || "❌ Invalid credentials", "error");
      setError(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <>
      <Navbar />
      <div className="login-container">
        <ParticlesBackground />
        <div className="login-content auth-form">
          <Player
            autoplay
            loop
            src={lockAnimation}
            style={{ height: "120px", width: "120px", marginBottom: "20px" }}
          />

          <h1>Welcome Back</h1>

          {error && <p className="error-text">{error}</p>}

          <form onSubmit={handleSubmit}>
            <input
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button type="submit">Login</button>
          </form>

          <GoogleButton />

          <button
            onClick={() => navigate("/forgot-password")}
            className="forgot-password"
          >
            Forgot Password?
          </button>
        </div>
      </div>

      {/* ✅ TOAST */}
      {toast.message && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </>
  );
};

export default Login;