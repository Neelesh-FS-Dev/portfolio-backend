require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const projectsRouter = require("./routes/projects");
const blogsRouter = require("./routes/blogs");
const experienceRouter = require("./routes/experience");
const skillsRouter = require("./routes/skills");
const educationRouter = require("./routes/education");
const contactRouter = require("./routes/contact");
const adminRouter = require("./routes/admin");

const app = express();
const PORT = process.env.PORT || 5000;

// ── Security ────────────────────────────────────────────────────
app.use(helmet());

const allowedOrigins = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      cb(new Error(`CORS: origin ${origin} not allowed`));
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// ── Rate limiting ────────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many requests, try again later." },
});
app.use(limiter);

// Stricter limit for contact form
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,
  message: {
    success: false,
    message: "Too many contact requests. Try again in an hour.",
  },
});

// ── Body parsing ────────────────────────────────────────────────
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

// ── Health check ────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Neelesh Portfolio API",
    version: "1.0.0",
    endpoints: {
      projects: "/api/projects",
      blogs: "/api/blogs",
      experience: "/api/experience",
      skills: "/api/skills",
      education: "/api/education",
      contact: "POST /api/contact",
      admin: "/api/admin/login  (POST)",
    },
  });
});

app.get("/health", (req, res) => {
  res.json({ success: true, status: "ok", uptime: process.uptime() });
});

// ── Routes ──────────────────────────────────────────────────────
app.use("/api/projects", projectsRouter);
app.use("/api/blogs", blogsRouter);
app.use("/api/experience", experienceRouter);
app.use("/api/skills", skillsRouter);
app.use("/api/education", educationRouter);
app.use("/api/contact", contactLimiter, contactRouter);
app.use("/api/admin", adminRouter);

// ── 404 ─────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

// ── Global error handler ─────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message:
      process.env.NODE_ENV === "production"
        ? "Internal server error"
        : err.message,
  });
});

// ── Start ────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Portfolio API running on port ${PORT}`);
  console.log(`   ENV: ${process.env.NODE_ENV || "development"}`);
});
