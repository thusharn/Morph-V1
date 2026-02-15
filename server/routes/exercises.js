import express from 'express';
import Exercise from '../models/Exercise.js';

const router = express.Router();

// Get All Exercises (with Search/Filter)
router.get('/', async (req, res) => {
    const { search, category, muscle } = req.query;
    let query = {};

    if (search) {
        query.name = { $regex: search, $options: 'i' };
    }
    if (category) {
        query.category = category;
    }
    if (muscle) {
        query.primaryMuscles = muscle;
    }

    try {
        const exercises = await Exercise.find(query).limit(100);
        res.json(exercises);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get Single Exercise
router.get('/:id', async (req, res) => {
    try {
        const exercise = await Exercise.findOne({ id: req.params.id });
        if (!exercise) return res.status(404).json({ message: 'Exercise not found' });
        res.json(exercise);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
