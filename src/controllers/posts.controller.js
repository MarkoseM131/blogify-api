/**
 * @desc Get all posts
 * @route GET /api/v1/posts
 * @access Public
 */
exports.getAllPosts = (req, res) => {
  res.status(200).json({
    success: true,
    message: "All posts fetched successfully",
    data: [
      { id: 1, title: "First Post", content: "Content of the first post" },
      { id: 2, title: "Second Post", content: "Content of the second post" }
    ]
  });
};

/**
 * @desc Get a single post by ID
 * @route GET /api/v1/posts/:id
 * @access Public
 */
exports.getPostById = (req, res) => {
  const { id } = req.params;

  res.status(200).json({
    success: true,
    message: `Post with ID ${id} fetched successfully`,
    data: {
      id: id,
      title: `Post ${id}`,
      content: `This is the content for post ${id}`
    }
  });
};

/**
 * @desc Create a new post
 * @route POST /api/v1/posts
 * @access Public
 */
exports.createPost = (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({
      success: false,
      message: "Title and content are required",
      data: null
    });
  }

  res.status(201).json({
    success: true,
    message: "Post created successfully",
    data: {
      id: 3,
      title,
      content,
      createdAt: new Date().toISOString()
    }
  });
};
