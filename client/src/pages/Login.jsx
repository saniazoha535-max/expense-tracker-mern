import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import API from "../api/axios";
import { toast } from "react-toastify";

function Login() {
  const { darkMode } = useTheme();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await API.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      // Save Token
      localStorage.setItem("token", response.data.token);

      // Save User
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      // Success Toast
      toast.success("🎉 Login Successful!");

      // Small delay so user can see the toast
      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);

    } catch (error) {
  console.log(error);

  toast.error(
    error.response?.data?.message ||
    error.message ||
    "Registration failed"
  );
}
  }

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="auth-container">
        <form
          className="auth-form"
          onSubmit={handleSubmit}
        >
          <h2>🔐 Login</h2>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            🚀 Login
          </button>

          <p>
            Don't have an account?{" "}
            <Link to="/register">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;