import { Schema, model } from 'mongoose';
import { TPost } from './post.interface.js';


const bagDetailSchema = new Schema({
  bagType: { type: String, required: true },
  count: { type: Number, required: true, default: 0 }
}, { _id: false });

const postSchema = new Schema<TPost>(
  {
    seller: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    bags: [bagDetailSchema], // Array of bags
    location: {
      address: { type: String, required: true },
      coordinates: {
        lat: { type: Number, required: true },
        lng: { type: Number, required: true },
      },
    },
    description: { type: String },
    images: [{ type: String }],
    status: { type: String, enum: ['active', 'sold', 'inactive'], default: 'active' },
    isUnlocked: { type: Boolean, default: false },
    collectorId: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export const Post = model<TPost>('Post', postSchema);