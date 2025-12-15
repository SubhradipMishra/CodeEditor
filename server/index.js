import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import mongoose from "mongoose";

import submissionRouter from "./routes/submissionRoutes.js";
import problemRouter from "./routes/problemRoutes.js";
import UserRouter from "./routes/userRoutes.js";

dotenv.config();

const app = express();

// ---------- CORS FIX ----------
app.use(
  cors({
    origin: process.env.FRONTEND_URL,  // MUST include http://
    credentials: true,                // allow cookies
  })
);

// ---------- MIDDLEWARE ----------
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---------- DATABASE ----------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB Error:", err));

// ---------- ROUTES ----------
app.use("/api/problems", problemRouter);
app.use("/api/auth",UserRouter);
app.use("/api", submissionRouter);

// ---------- SERVER ----------
app.listen(process.env.PORT, () =>
  console.log("Server running on http://localhost:4000")
);
