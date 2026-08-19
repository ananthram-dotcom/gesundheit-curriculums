import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  slug: { type: String, required: true },
  subtitle: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  origPrice: { type: Number, required: true },
  badge: { type: String, default: '' },
  level: { type: String, required: true },
  format: { type: String, required: true },
  pageCount: { type: String, default: '150+ pages' },
  description: { type: String, required: true },
  targetGrade: { type: String, default: 'Grades 9-12' },
  features: [{ type: String }],
  includes: [{ type: String }],
  isFeatured: { type: Boolean, default: false },
  previewPages: [{
    title: { type: String },
    type: { type: String },
    content: { type: String }
  }]
}, {
  timestamps: true
});

export default mongoose.model('Product', productSchema);
