const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const multer = require("multer"); 
const app = express();

const upload = multer({ dest: "public/uploads/" }); // Upload folder define karna

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));

const Db = require("./config/db.js");
const Post = require("./models/Postmodel");
const comment = require("./models/Comment");

app.get("/", async (req, res) => {
  res.render("index");
});

app.get("/post", async (req, res) => {
  res.render("index");
});
app.post("/create", upload.single("image"), async (req, res) => {
  try {
    const { user, caption } = req.body;
    const imageURL = `/uploads/${req.file.filename}`; 
    await Post.create({ user, imageURL, caption });
    const posts = await Post.find().sort({ _id: -1 }); 
    res.render("post",{posts}); 
  } catch (err) {
    res.status(500).send("Error creating post");
  }
});
app.post("/like/:id", async (req, res) => {
  try {
    const postId = req.params.id;
    const post = await Post.findById(postId);
    post.likes += 1;
    await post.save();
    res.json({ likes: post.likes });
  } catch (err) {
    res.status(500).send("Error liking post");
  }
});

app.post("/comment/:id", async (req, res) => {
  try {
    const postId = req.params.id;
    const { user, comment } = req.body;
    const post = await Post.findById(postId);
    post.comments.push({ user, comment });
    await post.save();
    res.redirect("/");
  } catch (err) {
    res.status(500).send("Error commenting on post");
  }
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something went wrong!");
});



 app.listen(3000,()=>{
 console.log("port on running port3000 ");
 }) ;
