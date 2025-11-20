 const mongoose = require("mongoose");
 
 const postSchema = new mongoose.Schema({
   user: String,
   likes: { type: Number, default: 0 },
   comments: [{ user: String, comment: String }],
 });
 
 const comment = mongoose.model("Comment", postSchema);
  
module.exports = comment;
 