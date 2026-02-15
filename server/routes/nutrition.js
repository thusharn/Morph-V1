import express from 'express';
import NutritionLog from '../models/NutritionLog.js';

const router = express.Router();

// Get nutrition logs for a user
router.get('/:userId', async (req, res) => {
    try {
        const logs = await NutritionLog.find({ userId: req.params.userId }).sort({ date: -1 });
        res.json(logs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Log a meal (upsert for the day)
router.post('/', async (req, res) => {
    const { userId, type, items } = req.body;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    try {
        let log = await NutritionLog.findOne({
            userId,
            date: { $gte: today }
        });

        if (!log) {
            log = new NutritionLog({ userId, meals: [] });
        }

        const mealCals = items.reduce((acc, item) => acc + item.calories, 0);

        log.meals.push({
            type,
            items,
            totalCalories: mealCals
        });

        // Update Totals
        log.dailySummary.calories += mealCals;
        items.forEach(item => {
            log.dailySummary.protein += item.protein || 0;
            log.dailySummary.carbs += item.carbs || 0;
            log.dailySummary.fat += item.fat || 0;
        });

        const savedLog = await log.save();
        res.status(201).json(savedLog);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

export default router;
