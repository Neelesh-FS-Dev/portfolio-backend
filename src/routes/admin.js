const express = require("express");
const router  = express.Router();
const jwt     = require("jsonwebtoken");
const auth    = require("../middleware/auth");
const fs      = require("fs");
const path    = require("path");

const dataDir = path.join(__dirname, "../../data");

function readJSON(file) {
  return JSON.parse(fs.readFileSync(path.join(dataDir, file), "utf8"));
}
function writeJSON(file, data) {
  fs.writeFileSync(path.join(dataDir, file), JSON.stringify(data, null, 2), "utf8");
}

// POST /api/admin/login
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (
    username !== process.env.ADMIN_USERNAME ||
    password !== process.env.ADMIN_PASSWORD
  ) {
    return res.status(401).json({ success: false, message: "Invalid credentials." });
  }

  const token = jwt.sign(
    { username, role: "admin" },
    process.env.JWT_SECRET,
    { expiresIn: "24h" }
  );

  res.json({ success: true, token, expiresIn: "24h" });
});

// ── Protected routes below — all require Authorization: Bearer <token> ──

// PUT /api/admin/projects/:id  — update a project field
router.put("/projects/:id", auth, (req, res) => {
  const projects = readJSON("projects.json");
  const idx = projects.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: "Project not found." });

  projects[idx] = { ...projects[idx], ...req.body, id: projects[idx].id };
  writeJSON("projects.json", projects);
  res.json({ success: true, data: projects[idx] });
});

// PUT /api/admin/blogs/:slug — update a blog
router.put("/blogs/:slug", auth, (req, res) => {
  const blogs = readJSON("blogs.json");
  const idx = blogs.findIndex((b) => b.slug === req.params.slug);
  if (idx === -1) return res.status(404).json({ success: false, message: "Blog not found." });

  blogs[idx] = { ...blogs[idx], ...req.body, slug: blogs[idx].slug };
  writeJSON("blogs.json", blogs);
  res.json({ success: true, data: blogs[idx] });
});

// POST /api/admin/projects — add new project
router.post("/projects", auth, (req, res) => {
  const projects = readJSON("projects.json");
  if (!req.body.id || !req.body.title) {
    return res.status(400).json({ success: false, message: "id and title are required." });
  }
  if (projects.find((p) => p.id === req.body.id)) {
    return res.status(400).json({ success: false, message: "Project id already exists." });
  }
  projects.push(req.body);
  writeJSON("projects.json", projects);
  res.status(201).json({ success: true, data: req.body });
});

// POST /api/admin/blogs — add new blog
router.post("/blogs", auth, (req, res) => {
  const blogs = readJSON("blogs.json");
  if (!req.body.slug || !req.body.title) {
    return res.status(400).json({ success: false, message: "slug and title are required." });
  }
  if (blogs.find((b) => b.slug === req.body.slug)) {
    return res.status(400).json({ success: false, message: "Blog slug already exists." });
  }
  blogs.push(req.body);
  writeJSON("blogs.json", blogs);
  res.status(201).json({ success: true, data: req.body });
});

// DELETE /api/admin/projects/:id
router.delete("/projects/:id", auth, (req, res) => {
  let projects = readJSON("projects.json");
  const before = projects.length;
  projects = projects.filter((p) => p.id !== req.params.id);
  if (projects.length === before) {
    return res.status(404).json({ success: false, message: "Project not found." });
  }
  writeJSON("projects.json", projects);
  res.json({ success: true, message: "Project deleted." });
});

// DELETE /api/admin/blogs/:slug
router.delete("/blogs/:slug", auth, (req, res) => {
  let blogs = readJSON("blogs.json");
  const before = blogs.length;
  blogs = blogs.filter((b) => b.slug !== req.params.slug);
  if (blogs.length === before) {
    return res.status(404).json({ success: false, message: "Blog not found." });
  }
  writeJSON("blogs.json", blogs);
  res.json({ success: true, message: "Blog deleted." });
});

module.exports = router;
