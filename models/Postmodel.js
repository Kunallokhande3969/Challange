const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  user: String,
  imageURL: String,
  caption: String,
  likes: { type: Number, default: 0 },
  comments: [{ user: String, comment: String }],
});

const Post = mongoose.model("Post", postSchema);
 
  module.exports = Post;
