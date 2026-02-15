import mongoose from 'mongoose';
import JsonModel, { JsonDocument } from '../utils/jsonDb.js';

const USE_JSON = true;

const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    avatar: { type: String },
    onboardingData: {
        experience: String,
        goal: String,
        struggles: [String],
        nutritionChallenge: String,
        injury: String,
        motivation: String,
        identity: String,
    },
    persona: {
        type: String,
        enum: ['athlete', 'coach', 'fitness_enthusiast'],
        default: 'fitness_enthusiast',
    },
    stats: {
        level: { type: Number, default: 1 },
        xp: { type: Number, default: 0 },
        streak: { type: Number, default: 0 },
        workoutsCompleted: { type: Number, default: 0 },
    },
    subscription: {
        type: String,
        enum: ['free', 'pro'],
        default: 'free',
    },
    onboardedAt: { type: Date },
}, { timestamps: true });

const MongoModel = mongoose.model('User', userSchema);
const JsonUser = new JsonModel('User');

export default class User {
    constructor(data) {
        if (USE_JSON) return new JsonDocument(JsonUser, data);
        return new MongoModel(data);
    }

    static async findByIdAndUpdate(id, update) {
        if (USE_JSON) return JsonUser.findByIdAndUpdate(id, update);
        return MongoModel.findByIdAndUpdate(id, update);
    }

    static async findOne(query) {
        if (USE_JSON) return JsonUser.findOne(query);
        return MongoModel.findOne(query);
    }
}
