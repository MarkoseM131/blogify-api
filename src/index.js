const express = require("express");
const postsRouter = require("./routes/posts.routes");

const app = express();

app.use(express.json());

// mount posts router
app.use("/api/v1/posts", postsRouter);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
