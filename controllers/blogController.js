const Blog = require("../models/Blog");

// public
exports.getAllBlogs = async (req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });
  res.render("blog/home", { blogs });
};

exports.getSingleBlog = async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  res.render("blog/single", { blog });
};

// admin
exports.createBlog = async (req, res) => {
  await Blog.create(req.body);
  res.redirect("/admin");
};

exports.updateBlog = async (req, res) => {
  await Blog.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/admin");
};

exports.deleteBlog = async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.redirect("/admin");
};