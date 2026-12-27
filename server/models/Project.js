import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, trim: true },
    category: {
      type: String,
      enum: ['full-stack', 'ml', 'security'],
      default: 'full-stack',
    },
    kind: { type: String, trim: true },
    year: { type: String, trim: true },
    language: { type: String, trim: true },
    description: { type: String, required: true, trim: true },
    highlights: { type: [String], default: [] },
    metric: { type: String, trim: true },
    metricLabel: { type: String, trim: true },
    note: { type: String, trim: true },
    featured: { type: Boolean, default: false },
    isFork: { type: Boolean, default: false },
    tags: { type: [String], required: true, default: [] },
    image: { type: String, default: '', trim: true },
    githubUrl: { type: String, required: true, trim: true },
    liveUrl: { type: String, trim: true },
    order: { type: Number, required: true, default: 0 },
  },
  { timestamps: true },
);

projectSchema.index({ order: 1, createdAt: 1 });

export default mongoose.model('Project', projectSchema);
