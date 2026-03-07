const express = require("express");
const router  = express.Router();
const skills  = require("../../data/skills.json");

// GET /api/skills            → full skills object
// GET /api/skills/stack      → tech stack bars only
// GET /api/skills/categories → skill category cards only (?domain=mobile|web|both)
router.get("/", (req, res) => {
  res.json({ success: true, data: skills });
});

router.get("/stack", (req, res) => {
  res.json({ success: true, data: skills.techStack });
});

router.get("/categories", (req, res) => {
  let data = [...skills.skillCategories];
  if (req.query.domain) {
    data = data.filter(
      (c) => c.domain === req.query.domain || c.domain === "both"
    );
  }
  res.json({ success: true, count: data.length, data });
});

module.exports = router;
