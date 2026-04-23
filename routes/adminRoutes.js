const express = require("express");
const router = express.Router();

const Blog = require("../models/Blog");
const blogController = require("../controllers/blogController");
const authMiddleware = require("../middleware/authMiddleware");

// 🔐 protect all routes
router.use(authMiddleware);

// dashboard
router.get("/", async (req, res) => {
  const blogs = await Blog.find();
  res.render("admin/dashboard", { blogs });
});

// create
router.get("/create", (req, res) => {
  res.render("admin/create");
});
router.post("/create", blogController.createBlog);

// edit
router.get("/edit/:id", async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  res.render("admin/edit", { blog });
});
router.post("/edit/:id", blogController.updateBlog);

// delete
router.get("/delete/:id", blogController.deleteBlog);

module.exports = router;