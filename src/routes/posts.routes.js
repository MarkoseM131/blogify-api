const express = require("express");
const router = express.Router();

/**
 * GET /api/v1/posts
 */
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "All posts fetched successfully",
    data: []
  });
});

module.exports = router;
