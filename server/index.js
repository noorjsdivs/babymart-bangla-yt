import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";

// Routes
import authRoutes from "./routes/authRoutes.js";
import userRoute from "./routes/userRoute.js";
import brandsRoute from "./routes/brandRoutes.js";
// Load env Server
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Connect to Database

connectDB();

// CORS configuration
const allowedOrigins = [process.env.ADMIN_URL].filter(Boolean); // Remove any undefined values

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true);

      // In development, allow all origins for easier testing
      if (process.env.NODE_ENV === "development") {
        return callback(null, true);
      }
      // Production cases
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Increase body size limit for JSON and URL-encoded payloads
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));
// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoute);
app.use("/api/brands", brandsRoute);

// API Documentation

// Home Route
app.get("/", (req, res) => {
  res.send("Hello from Baby Mart Server");
});

// Error handler

// Start Server setup
app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
  console.log(`Client URL: ${process.env.CLIENT_URL}`);
  console.log(`Client URL: ${process.env.ADMIN_URL}`);
  console.log(`API docs available at: http://localhost:${PORT}/api/docs`);
});
