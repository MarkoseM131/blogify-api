const express = require('express');
const app = express();

// middleware
app.use(express.json());

// routes
const postRoutes = require('./routes/posts.routes');
app.use('/api/v1/posts', postRoutes);

// server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});