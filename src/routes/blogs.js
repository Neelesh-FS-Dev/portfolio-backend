const express  = require("express");
const router   = express.Router();
const paginate = require("../middleware/paginate");
const blogs    = require("../../data/blogs.json");

// GET /api/blogs?page=1&limit=6&domain=mobile&tag=React Native
router.get("/", (req, res) => {
  let data = [...blogs];

  // Filter by domain
  if (req.query.domain) {
    data = data.filter((b) => b.domain === req.query.domain);
  }

  // Filter by tag
  if (req.query.tag) {
    const tag = req.query.tag.toLowerCase();
    data = data.filter((b) => b.tags.some((t) => t.toLowerCase().includes(tag)));
  }

  // Search by title or excerpt
  if (req.query.search) {
    const q = req.query.search.toLowerCase();
    data = data.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q)
    );
  }

  const result = paginate(data, req.query.page, req.query.limit);
  res.json({ success: true, ...result });
});

// GET /api/blogs/:slug
router.get("/:slug", (req, res) => {
  const blog = blogs.find((b) => b.slug === req.params.slug);
  if (!blog) {
    return res.status(404).json({ success: false, message: "Blog post not found." });
  }
  res.json({ success: true, data: blog });
});

module.exports = router;
