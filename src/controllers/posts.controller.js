// src/controllers/posts.controller.js

// GET /api/v1/posts
exports.getAllPosts = (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      message: "All posts fetched successfully"
    }
  });
};

// GET /api/v1/posts/:id
exports.getPostById = (req, res) => {
  const { id } = req.params;

  res.status(200).json({
    success: true,
    data: {
      postId: id
    }
  });
};
