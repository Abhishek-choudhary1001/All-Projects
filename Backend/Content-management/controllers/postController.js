const Post = require("../models/Post");
const fs = require("fs");
const { uploadToCloudinary } = require("../utils/Cloudinary");

// Create Post (Only Admin & Editor)
exports.createPost = async (req, res) => {
    try {
        const { title, content } = req.body;

        let imageUrl = null;
        if (req.file) {
            imageUrl = await uploadToCloudinary(req.file.path);
            fs.unlinkSync(req.file.path);
        }

        const post = new Post({
            title,
            content,
            imageUrl,
            author: req.user.id
        });

        await post.save();
        res.status(201).json({ message: "Post created successfully", post });
    } catch (error) {
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// Get All Posts
exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate("author", "name email");
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Post
exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate("author", "name email");
    if (!post) return res.status(404).json({ message: "Post not found" });

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Post (Only author or Admin)
exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    if (post.author.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Unauthorized action" });
    }
    
    let imageUrl = post.imageUrl;
    if (req.file) {
      imageUrl = await uploadToCloudinary(req.file.path);
      fs.unlinkSync(req.file.path);
    }

    post.title = req.body.title || post.title;
    post.content = req.body.content || post.content;
    post.imageUrl = imageUrl;

    await post.save();
    res.json({ message: "Post updated successfully", post });
  } catch (error) {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ message: error.message });
  }
};

// Delete Post (Only Admin)
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    await post.deleteOne();
    res.json({ message: "Post deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
