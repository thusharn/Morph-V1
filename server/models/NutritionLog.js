import mongoose from 'mongoose';
import JsonModel, { JsonDocument } from '../utils/jsonDb.js';

const USE_JSON = true;

const nutritionLogSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    date: { type: Date, default: Date.now },
    meals: [{
        type: { type: String, enum: ['breakfast', 'lunch', 'dinner', 'snack'], required: true },
        items: [{
            name: { type: String, required: true },
            calories: { type: Number, required: true },
            protein: { type: Number, default: 0 },
            carbs: { type: Number, default: 0 },
            fat: { type: Number, default: 0 },
            quantity: { type: String, default: '1 serving' }
        }],
        totalCalories: { type: Number, default: 0 }
    }],
    dailySummary: {
        calories: { type: Number, default: 0 },
        protein: { type: Number, default: 0 },
        carbs: { type: Number, default: 0 },
        fat: { type: Number, default: 0 }
    },
    waterIntake: { type: Number, default: 0 }
}, { timestamps: true });

const MongoModel = mongoose.model('NutritionLog', nutritionLogSchema);
const JsonNutritionLog = new JsonModel('NutritionLog');

export default class NutritionLog {
    constructor(data) {
        if (USE_JSON) return new JsonDocument(JsonNutritionLog, data);
        return new MongoModel(data);
    }

    static async find(query) {
        if (USE_JSON) return JsonNutritionLog.find(query);
        return MongoModel.find(query);
    }

    static async findOne(query) {
        if (USE_JSON) return JsonNutritionLog.findOne(query);
        return MongoModel.findOne(query);
    }
}
