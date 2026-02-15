import mongoose from 'mongoose';
import JsonModel, { JsonDocument } from '../utils/jsonDb.js';

const USE_JSON = true;

const postSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    userName: { type: String, required: true },
    userAvatar: String,
    content: { type: String, required: true },
    image: String,
    video: String,
    likes: { type: Number, default: 0 },
    comments: [{
        userId: { type: String },
        userName: String,
        text: String,
        date: { type: Date, default: Date.now }
    }],
    type: { type: String, default: 'post' }
}, { timestamps: true });

const MongoModel = mongoose.model('Post', postSchema);
const JsonPost = new JsonModel('Post');

export default class Post {
    constructor(data) {
        if (USE_JSON) return new JsonDocument(JsonPost, data);
        return new MongoModel(data);
    }

    static async find(query) {
        if (USE_JSON) return JsonPost.find(query);
        return MongoModel.find(query);
    }

    static async findById(id) {
        if (USE_JSON) return JsonPost.findById(id);
        return MongoModel.findById(id);
    }
}
