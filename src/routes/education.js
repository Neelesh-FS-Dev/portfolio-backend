const express   = require("express");
const router    = express.Router();
const education = require("../../data/education.json");

// GET /api/education
router.get("/", (req, res) => {
  res.json({ success: true, data: education });
});

// GET /api/education/certifications
router.get("/certifications", (req, res) => {
  res.json({ success: true, data: education.certifications });
});

// GET /api/education/achievements
router.get("/achievements", (req, res) => {
  res.json({ success: true, data: education.achievements });
});

module.exports = router;
