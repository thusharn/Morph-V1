import express from 'express';
import WorkoutLog from '../models/WorkoutLog.js';
import User from '../models/User.js';

const router = express.Router();

// Get all workouts for a user
router.get('/:userId', async (req, res) => {
    try {
        const workouts = await WorkoutLog.find({ userId: req.params.userId }).sort({ date: -1 });
        res.json(workouts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Log a new workout
router.post('/', async (req, res) => {
    const { userId, name, exercises, duration, notes } = req.body;

    try {
        // Calculate volume
        const volume = exercises.reduce((acc, ex) => {
            return acc + ex.sets.reduce((sAcc, set) => sAcc + (set.weight * set.reps), 0);
        }, 0);

        const workout = new WorkoutLog({
            userId,
            name,
            exercises,
            duration,
            notes,
            volume
        });

        const savedWorkout = await workout.save();

        // Update User Stats
        await User.findByIdAndUpdate(userId, {
            $inc: { 'stats.workoutsCompleted': 1, 'stats.xp': 100 }
        });

        res.status(201).json(savedWorkout);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

export default router;
