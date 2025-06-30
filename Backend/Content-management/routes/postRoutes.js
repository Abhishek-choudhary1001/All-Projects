const express = require("express");
const { authenticateUser, authorizeRole } = require("../middleware/authMiddleware");
const {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
} = require("../controllers/postController");
const upload = require("../middleware/multerMiddleware");

const router = express.Router();


router.get("/", getAllPosts);
router.get("/:id", getPostById);

//create post(only admin and editor)
router.post("/", 
    authenticateUser, 
    authorizeRole(["admin", "editor"]), 
    upload.single("image"), 
    createPost
);

// Update Post (Only Author or Admin)
router.put("/:id", 
    authenticateUser, 
    upload.single("image"),  
    updatePost
);

//Delete post(only admin)
router.delete("/:id", authenticateUser, authorizeRole(["admin"]), deletePost);

module.exports = router;
