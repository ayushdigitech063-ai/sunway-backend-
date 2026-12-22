const mongoose = require('mongoose');

const faqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Service title is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Service slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
      trim: true,
    },
    detailedDescription: {
      type: String,
      required: [true, 'Detailed description is required'],
    },
    image: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
    },
    bannerImage: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
    },
    priceRange: {
      type: String,
      default: '',
    },
    duration: {
      type: String,
      default: '',
    },
    benefits: [{ type: String, trim: true }],
    features: [{ type: String, trim: true }],
    processSteps: [
      {
        title: { type: String, trim: true },
        description: { type: String, trim: true },
      },
    ],
    faqs: [faqSchema],
    seo: {
      metaTitle: { type: String, trim: true },
      metaDescription: { type: String, trim: true },
      keywords: { type: String, trim: true },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

serviceSchema.index({ displayOrder: 1, isActive: 1 });

module.exports = mongoose.model('Service', serviceSchema);
