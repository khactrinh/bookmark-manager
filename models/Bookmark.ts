import mongoose, { Schema, models } from 'mongoose';

const BookmarkSchema = new Schema({
    title: { type: String, required: true },
    url: { type: String, required: true },
    description: String,
    categoryId: { type: Schema.Types.ObjectId, ref: 'Category' },
    createdAt: { type: Date, default: Date.now }
});

export default models.Bookmark || mongoose.model('Bookmark', BookmarkSchema);
