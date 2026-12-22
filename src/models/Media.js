const mongoose = require('mongoose');

const mediaSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
      default: 'Uploaded Image',
    },
    url: {
      type: String,
      required: true,
    },
    publicId: {
      type: String,
      required: true,
      unique: true,
    },
    format: String,
    width: Number,
    height: Number,
    bytes: Number,
    folder: {
      type: String,
      default: 'sunway-home-service',
    },
  },
  { timestamps: true }
);

mediaSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Media', mediaSchema);
