const express = require("express");
const router = express.Router();
const postsRoutes = require("./posts.routes");

// Mount resource routers
router.use("/posts", postsRoutes);

// You can add more routes here as the app grows
// router.use("/users", usersRoutes);

module.exports = router;
