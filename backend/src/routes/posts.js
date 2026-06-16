const router = require('express').Router();
const { body, validationResult } = require('express-validator');
const Post = require('../models/Post');

// GET /api/posts — list all published posts
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find({ published: true })
      .select('-content')
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/posts/:slug — get single post by slug
router.get('/:slug', async (req, res) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug, published: true });
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/posts — create a post (admin use)
router.post(
  '/',
  [
    body('title').trim().notEmpty(),
    body('slug').trim().notEmpty(),
    body('excerpt').trim().notEmpty(),
    body('content').trim().notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const post = await Post.create(req.body);
      res.status(201).json(post);
    } catch (err) {
      if (err.code === 11000) return res.status(409).json({ error: 'Slug already exists' });
      res.status(500).json({ error: 'Server error' });
    }
  }
);

module.exports = router;
