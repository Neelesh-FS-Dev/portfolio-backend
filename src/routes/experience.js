const express    = require("express");
const router     = express.Router();
const experience = require("../../data/experience.json");

// GET /api/experience?type=current
router.get("/", (req, res) => {
  let data = [...experience];

  if (req.query.type) {
    data = data.filter((e) => e.type === req.query.type);
  }

  res.json({ success: true, count: data.length, data });
});

// GET /api/experience/:id
router.get("/:id", (req, res) => {
  const item = experience.find((e) => e.id === parseInt(req.params.id));
  if (!item) {
    return res.status(404).json({ success: false, message: "Experience not found." });
  }
  res.json({ success: true, data: item });
});

module.exports = router;
