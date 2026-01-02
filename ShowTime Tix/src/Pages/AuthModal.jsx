import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext"; // ⚡ Hook into global state

const AuthModal = ({ onClose }) => {
  const { setUser } = useAuth(); // ⚡ Get the setter from Context
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [credentials, setCredentials] = useState({
    name: "",
    usernameOrEmail: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const endpoint = isLogin ? "/auth/login" : "/auth/register";

    try {
      // ⚡ Axios sends/receives cookies automatically due to withCredentials: true
      const response = await api.post(endpoint, credentials);

      if (isLogin) {
        // ⚡ Update the Global Auth State with user data {email, roles}
        setUser(response.data);

        onClose(); // Close modal

        // ⚡ Smart Redirect: If Admin, go to Dashboard. If User, stay/go home.
        if (response.data.roles.includes("ROLE_ADMIN")) {
          navigate("/admin");
        } else {
          navigate("/");
        }
      } else {
        alert("Registration Successful! Please login to continue.");
        setIsLogin(true);
        setCredentials({ name: "", usernameOrEmail: "", password: "" });
      }
    } catch (err) {
      const message =
        err.response?.data?.message ||
        (isLogin ? "Invalid credentials." : "Registration failed.");
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    // Redirects to Spring Boot OAuth2. Cookies will be set on successful return.
    window.location.href = "http://localhost:8080/oauth2/authorization/google";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-[450px] rounded-2xl shadow-2xl relative overflow-hidden flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 text-3xl font-light z-10"
        >
          &times;
        </button>

        <div className="p-8 pt-12">
          <h2 className="text-center font-black text-gray-800 text-xl mb-8 uppercase tracking-widest">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h2>

          {/* Social Login */}
          <button
            onClick={handleGoogleLogin}
            type="button"
            className="w-full flex items-center justify-center gap-4 border border-gray-200 py-3 rounded-lg hover:bg-gray-50 transition-all font-bold text-gray-700 text-sm"
          >
            <img
              src="https://www.svgrepo.com/show/355037/google.svg"
              className="w-5 h-5"
              alt="google"
            />
            Continue with Google
          </button>

          <div className="relative my-8 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100"></div>
            </div>
            <span className="relative bg-white px-4 text-[10px] text-gray-400 font-black tracking-tighter">
              OR
            </span>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            {error && (
              <div className="bg-red-50 text-red-600 text-xs p-3 rounded-lg text-center font-medium border border-red-100">
                {error}
              </div>
            )}

            {!isLogin && (
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:border-[#DC143C] outline-none"
                value={credentials.name}
                onChange={handleChange}
                required
              />
            )}
            <input
              type="text"
              name="usernameOrEmail"
              placeholder="Email or Username"
              className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:border-[#DC143C] outline-none"
              value={credentials.usernameOrEmail}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:border-[#DC143C] outline-none"
              value={credentials.password}
              onChange={handleChange}
              required
            />

            <button
              disabled={loading}
              className={`w-full bg-[#DC143C] text-white py-4 rounded-xl font-black text-xs tracking-[0.2em] ${
                loading ? "opacity-70" : "hover:bg-red-700"
              }`}
            >
              {loading ? "PROCESSING..." : isLogin ? "LOG IN" : "SIGN UP"}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-gray-500 font-medium">
            {isLogin ? "Don't have an account?" : "Already a member?"}
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
              }}
              className="ml-2 text-[#DC143C] font-bold hover:underline"
            >
              {isLogin ? "Register" : "Login"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
