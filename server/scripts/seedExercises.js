import mongoose from 'mongoose';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Exercise from '../models/Exercise.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/morph_v2')
    .then(() => console.log('✅ MongoDB Connected for Seeding'))
    .catch(err => console.error('❌ MongoDB Connection Error:', err));

const seedExercises = async () => {
    try {
        await Exercise.deleteMany({});
        console.log('🗑️  Cleared existing exercises');

        const batch1 = JSON.parse(fs.readFileSync(path.join(__dirname, 'exercises_batch_1.json'), 'utf-8'));
        const batch2 = JSON.parse(fs.readFileSync(path.join(__dirname, 'exercises_batch_2.json'), 'utf-8'));
        const batch3 = JSON.parse(fs.readFileSync(path.join(__dirname, 'exercises_batch_3.json'), 'utf-8'));

        const allExercises = [...batch1, ...batch2, ...batch3];

        await Exercise.insertMany(allExercises);
        console.log(`🌱 Seeded ${allExercises.length} exercises successfully`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
};

seedExercises();
