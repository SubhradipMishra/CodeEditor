import React, { useState, useContext } from "react";
import { Input, Button } from "antd";
import { Mail, Lock, ArrowRightCircle } from "lucide-react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import Context from "../utils/Context";

export default function Login() {
    const API_URL = import.meta.env.VITE_API_URL;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { setSession } = useContext(Context);
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password)
      return toast.error("⚠️ Please fill all fields");

    setLoading(true);

    try {
      const res = await axios.post(
        `${API_URL}/api/auth/login`,
        { email, password },
        { withCredentials: true }
      );

      toast.success("✅ " + res.data.message);

      const sessionResponse = await axios.get(
        `${API_URL}/api/auth/session`,
        { withCredentials: true }
      );

      setSession(sessionResponse.data);

      setTimeout(() => {
        navigate("/user/dashboard");
      }, 800);

    } catch (err) {
      toast.error(err.response?.data?.message || "❌ Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ToastContainer theme="dark" position="top-right" />

      <div className="flex items-center justify-center min-h-screen bg-[#09090d]">
        
        <div className="bg-[#0f0f16]/80 backdrop-blur-xl px-10 py-12 rounded-2xl w-full max-w-md border border-[#1f1f26] shadow-[0px_0px_40px_#5b21b61a]">

          {/* Branding */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-extrabold text-white">Algo<span className="text-purple-500">Arena</span></h1>
            <p className="text-gray-400 mt-1">Login to continue your journey 🚀</p>
          </div>

          {/* Email */}
          <div className="mb-5 relative">
            <label className="block text-gray-200 mb-2 font-medium">Email</label>
            <Mail className="absolute left-3 top-[38px] text-gray-400" size={20} />
            <Input
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              size="large"
              className="!rounded-lg !bg-[#1a1a23] !border-[#2d2d38] !text-white pl-10"
            />
          </div>

          {/* Password */}
          <div className="mb-6 relative">
            <label className="block text-gray-200 mb-2 font-medium">Password</label>
            <Lock className="absolute left-3 top-[38px] text-gray-400" size={20} />
            <Input.Password
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              size="large"
              className="!rounded-lg !bg-[#1a1a23] !border-[#2d2d38] !text-white pl-10"
            />
          </div>

          {/* Login Button */}
          <Button
            block
            size="large"
            loading={loading}
            onClick={handleLogin}
            className="!bg-gradient-to-r !from-purple-600 !to-fuchsia-500 !border-none !text-white 
              !rounded-lg !font-semibold flex items-center justify-center gap-2 hover:!opacity-90 transition-all duration-300"
          >
            <ArrowRightCircle size={20} />
            Login
          </Button>

          {/* Sign Up Link */}
          <p className="text-sm text-center mt-5 text-gray-400">
            Don't have an account?{" "}
            <a href="/signup" className="text-purple-400 hover:underline font-medium">
              Create one
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
