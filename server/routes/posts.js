import express from 'express';
import Post from '../models/Post.js';

const router = express.Router();

// Get Feed
router.get('/', async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 }).limit(50);
        res.json(posts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create Post
router.post('/', async (req, res) => {
    const { userId, userName, userAvatar, content, image } = req.body;

    try {
        const post = new Post({
            userId,
            userName,
            userAvatar,
            content,
            image
        });

        const savedPost = await post.save();
        res.status(201).json(savedPost);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Like Post
router.put('/:id/like', async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        post.likes += 1;
        await post.save();
        res.json(post);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
