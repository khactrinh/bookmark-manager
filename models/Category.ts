import mongoose, { Schema, models } from 'mongoose';

const CategorySchema = new Schema({
    name: { type: String, required: true },
    icon: String,
    createdAt: { type: Date, default: Date.now }
});

export default models.Category || mongoose.model('Category', CategorySchema);
