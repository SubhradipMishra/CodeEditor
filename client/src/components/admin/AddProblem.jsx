import React from "react";
import axios from "axios";
import { Button, Card, Upload } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

export default function AddProblemJSONUpload() {
  const API_URL = import.meta.env.VITE_API_URL;
  const handlePasteJSON = () => {
    const jsonText = prompt("Paste full problem JSON:");
    if (!jsonText) return;

    try {
      const parsed = JSON.parse(jsonText);

      axios
        .post(`${API_URL}/api/problems`, parsed)
        .then(() => toast.success("✅ Problem uploaded successfully!"))
        .catch(() => toast.error("❌ Upload failed!"));

    } catch {
      toast.error("❌ Invalid JSON format!");
    }
  };

  const handleJSONUpload = (file) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);

        axios
          .post(`${API_URL}/api/problems`, parsed)
          .then(() => toast.success("✅ Problem uploaded successfully!"))
          .catch(() => toast.error("❌ Upload failed!"));

      } catch {
        toast.error("❌ Invalid JSON file!");
      }
    };

    reader.readAsText(file);
    return false; // prevent auto upload
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0A0A0C] to-[#1A1A1F] p-6">
      <Card
        className="max-w-xl w-full rounded-3xl shadow-2xl"
        style={{
          background: "#0F1113",
          border: "1px solid #2A2C31",
        }}
      >
        <h1 className="text-3xl font-extrabold text-purple-400 mb-8 text-center">
          📤 Upload Full Problem JSON
        </h1>

        <div className="flex flex-col gap-5">

          {/* PASTE JSON */}
          <Button
            onClick={handlePasteJSON}
            className="flex items-center justify-center gap-2 !bg-[#1B1C22] !text-purple-400 !border !border-purple-700 !rounded-xl py-3 hover:!bg-[#2C2D36] transition-all duration-200 shadow-md"
          >
            Paste JSON
          </Button>

          {/* UPLOAD JSON FILE */}
          <Upload
            accept=".json"
            beforeUpload={handleJSONUpload}
            showUploadList={false}
          >
            <Button
              icon={<UploadOutlined />}
              className="flex items-center justify-center gap-2 !bg-[#1B1C22] !text-purple-400 !border !border-purple-700 !rounded-xl py-3 hover:!bg-[#2C2D36] transition-all duration-200 shadow-md"
            >
              Upload JSON File
            </Button>
          </Upload>

          <p className="text-gray-400 text-sm text-center mt-2">
            Supported format: <span className="font-mono">.json</span>
          </p>

        </div>
      </Card>

      {/* Toastify container */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </div>
  );
}
