import React, { useState } from "react";
import { Input, Button, Select } from "antd";
import { Mail, Lock, User, Shield } from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";

export default function Signup() {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const API_URL = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();

  const handleSignup = async () => {
    if (!fullname || !email || !password || !role) {
      toast.error("⚠️ Please fill all fields");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(
        `${API_URL}/api/auth/signup`,
        { fullname, email, password, role }
      );

      toast.success("🎉 " + res.data.message);

      // redirect
      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      toast.error(err.response?.data?.message || "❌ Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md border border-gray-200">

        {/* Logo */}
        <div className="text-center mb-8">
          <span className="text-4xl">💻</span>
          <h1 className="text-3xl font-extrabold text-gray-800 mt-2">CodeArena</h1>
          <p className="text-gray-500 mt-1">Join, Solve & Submit ⚡</p>
        </div>

        {/* Full Name */}
        <div className="mb-4 relative">
          <label className="block text-gray-700 mb-1 font-medium">Full Name</label>
          <User className="absolute left-3 top-[38px] text-gray-400" size={20} />
          <Input
            placeholder="John Doe"
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
            size="large"
            className="!rounded-lg !border-gray-300 pl-10"
          />
        </div>

        {/* Email */}
        <div className="mb-4 relative">
          <label className="block text-gray-700 mb-1 font-medium">Email</label>
          <Mail className="absolute left-3 top-[38px] text-gray-400" size={20} />
          <Input
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            size="large"
            className="!rounded-lg !border-gray-300 pl-10"
          />
        </div>

        {/* Password */}
        <div className="mb-4 relative">
          <label className="block text-gray-700 mb-1 font-medium">Password</label>
          <Lock className="absolute left-3 top-[38px] text-gray-400" size={20} />
          <Input.Password
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            size="large"
            className="!rounded-lg !border-gray-300 pl-10"
          />
        </div>

        {/* Role */}
        <div className="mb-6">
          <label className="block text-gray-700 mb-1 font-medium flex items-center gap-2">
            <Shield size={18} className="text-orange-500" />
            Role
          </label>

          <Select
            placeholder="Select your role"
            size="large"
            value={role}
            onChange={setRole}
            className="w-full"
            options={[
              { value: "user", label: "User" },
              { value: "admin", label: "Admin" },
              { value: "problem-setter", label: "Problem Setter" },
              { value: "judge", label: "Judge" },
            ]}
          />
        </div>

        {/* Submit */}
        <Button
          type="primary"
          block
          size="large"
          loading={loading}
          onClick={handleSignup}
          className="!bg-orange-500 !border-orange-500 !hover:bg-orange-600 !hover:border-orange-600 !rounded-lg !font-semibold"
        >
          Sign Up
        </Button>

        {/* Login Link */}
        <p className="text-sm text-center mt-4 text-gray-500">
          Already have an account?{" "}
          <span
            className="text-orange-500 hover:underline cursor-pointer font-medium"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
