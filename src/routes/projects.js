const express  = require("express");
const router   = express.Router();
const paginate = require("../middleware/paginate");
const projects = require("../../data/projects.json");

// GET /api/projects?page=1&limit=10&type=mobile&search=soul
router.get("/", (req, res) => {
  let data = [...projects];

  // Filter by type
  if (req.query.type) {
    data = data.filter((p) => p.type === req.query.type);
  }

  // Search by title or subtitle
  if (req.query.search) {
    const q = req.query.search.toLowerCase();
    data = data.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
    );
  }

  const result = paginate(data, req.query.page, req.query.limit);
  res.json({ success: true, ...result });
});

// GET /api/projects/:id
router.get("/:id", (req, res) => {
  const project = projects.find((p) => p.id === req.params.id);
  if (!project) {
    return res.status(404).json({ success: false, message: "Project not found." });
  }
  res.json({ success: true, data: project });
});

module.exports = router;
