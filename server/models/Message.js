import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    receiverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Can be 'AI' for Luma
    content: { type: String, required: true },
    type: { type: String, enum: ['text', 'image', 'video', 'file'], default: 'text' },
    mediaUrl: String,
    status: { type: String, enum: ['sent', 'delivered', 'read'], default: 'sent' },
    isAI: { type: Boolean, default: false } // Flag for Luma messages
}, { timestamps: true });

export default mongoose.model('Message', messageSchema);
