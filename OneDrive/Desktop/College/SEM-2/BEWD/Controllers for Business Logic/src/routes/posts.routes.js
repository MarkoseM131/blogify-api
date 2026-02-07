const express = require('express');
const router = express.Router();

// import controller
const postController = require('../controllers/posts.controller');

// route
router.get('/', postController.getAllPosts);

module.exports = router;
