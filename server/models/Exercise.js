import mongoose from 'mongoose';

const exerciseSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: {
        type: String,
        required: true,
        enum: ['strength', 'cardio', 'mobility', 'plyometrics', 'stretching', 'strongman', 'powerlifting']
    },
    primaryMuscles: [String],
    secondaryMuscles: [String],
    movementType: {
        type: String,
        enum: ['compound', 'isolation', 'functional', 'machine']
    },
    equipment: {
        type: String,
        enum: ['barbell', 'dumbbell', 'machine', 'body_only', 'cable', 'kettlebell', 'bands', 'medicine_ball', 'foam_roll', 'e-Z_curl_bar', 'other']
    },
    difficulty: {
        type: String,
        enum: ['beginner', 'intermediate', 'advanced']
    },
    instructions: [String],
    demoVideoURL: String,
    injuryConsiderations: [String]
});

export default mongoose.model('Exercise', exerciseSchema);
