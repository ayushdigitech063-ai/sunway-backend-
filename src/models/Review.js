const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true,
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: 1,
      max: 5,
    },
    description: {
      type: String,
      required: [true, 'Review description is required'],
      trim: true,
    },
    serviceName: {
      type: String,
      trim: true,
      default: '',
    },
    customerPhoto: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
    },
    isApproved: {
      type: Boolean,
      default: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

reviewSchema.index({ isApproved: 1, isFeatured: -1 });

module.exports = mongoose.model('Review', reviewSchema);
