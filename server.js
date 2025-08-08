require('dotenv').config();
const express = require('express');
const app = express();
const mongoose = require('mongoose'); 
const cors = require('cors');

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI) 
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err);
  });

const postSchema = new mongoose.Schema({
  caption:{type: String, required: true},
  imageUrl: {type: String, required: true},


});

const Post = mongoose.model('Post', postSchema);

app.post('/posts', async (req, res) => {
  const posts = await Post.find();
  res.json(posts);

})
app.post('/posts/create', async (req, res) => {
  const { caption, imageUrl } = req.body;
  const newPost = new Post({ caption, imageUrl });
  await newPost.save();
  res.status(201).json(newPost);
});


const hostname = process.env.HOST || '127.0.0.1';
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Welcome to pearl server!');
}
);
app.listen(port,() => {
  console.log(`Server running at http://${hostname}:${port}/`);
  console.log('Press Ctrl+C to stop the server.');
  console.log('Press Ctrl+R to restart the server.');
  console.log('Waiting for requests...');
});