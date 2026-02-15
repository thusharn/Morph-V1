import mongoose from 'mongoose';
import JsonModel, { JsonDocument } from '../utils/jsonDb.js';

const USE_JSON = true; // Force JSON for stability

const workoutLogSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    name: { type: String, required: true },
    date: { type: Date, default: Date.now },
    duration: { type: Number },
    exercises: [{
        exerciseId: { type: String, required: true },
        name: { type: String, required: true },
        sets: [{
            reps: { type: Number, required: true },
            weight: { type: Number, required: true },
            rpe: { type: Number },
            completed: { type: Boolean, default: true }
        }],
        notes: String
    }],
    notes: String,
    volume: { type: Number, default: 0 },
    status: { type: String, enum: ['completed', 'in_progress'], default: 'completed' }
}, { timestamps: true });

const MongoModel = mongoose.model('WorkoutLog', workoutLogSchema);
const JsonWorkoutLog = new JsonModel('WorkoutLog');

// Proxy to handle instantiation
export default class WorkoutLog {
    constructor(data) {
        if (USE_JSON) {
            return new JsonDocument(JsonWorkoutLog, data);
        }
        return new MongoModel(data);
    }

    static async find(query) {
        if (USE_JSON) return JsonWorkoutLog.find(query);
        return MongoModel.find(query);
    }
}
