import cors from "cors";
import express from "express";
import helmet from "helmet";
import contactRoutes from "./Routes/contact.js";

const app = express();
const allowedOrigins = new Set([
  "http://localhost:5173",
  "https://zenvixsolution.com",
  "https://www.zenvixsolution.com",
  ...(process.env.FRONTEND_URL || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
]);

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("Origin is not allowed by CORS."));
    },
  }),
);
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ success: true, status: "ok" });
});

app.use("/api/v1/contact", contactRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.path}`,
  });
});

app.use((error, _req, res, _next) => {
  console.error("API request failed:", error.message);
  res.status(error.status || 500).json({
    success: false,
    message:
      error.status === 400 ? error.message : "An unexpected server error occurred.",
  });
});

export default app;
