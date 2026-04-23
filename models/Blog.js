const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
  title: String,
  content: String,
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category"
  },
  subcategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subcategory"
  },
  extracategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ExtraCategory"
  },
  createdAt: {
    type: Date,
    default: Date.now 
  }
});

module.exports = mongoose.model("Blog", blogSchema);