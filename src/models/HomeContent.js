const mongoose = require('mongoose');

const homeContentSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: 'main',
      unique: true,
    },
    heroSlides: [
      {
        title: { type: String, required: true, trim: true },
        subtitle: { type: String, default: '', trim: true },
        ctaText: { type: String, default: 'Book Now', trim: true },
        ctaLink: { type: String, default: '/services', trim: true },
        imageUrl: { type: String, default: '', trim: true },
        isActive: { type: Boolean, default: true },
      },
    ],
    about: {
      badge: { type: String, default: 'About Sunway' },
      heading: { type: String, default: 'Trusted Home Care & Domestic Staff' },
      description: {
        type: String,
        default: 'We provide background-verified maids, cooks, babysitters, and elderly care professionals.',
      },
      highlights: [{ type: String }],
      images: [{ type: String }],
    },
    processSteps: [
      {
        stepNumber: { type: String, default: '01' },
        title: { type: String, required: true, trim: true },
        description: { type: String, default: '', trim: true },
      },
    ],
    whyChooseUs: [
      {
        title: { type: String, required: true, trim: true },
        description: { type: String, default: '', trim: true },
        imageUrl: { type: String, default: '', trim: true },
      },
    ],
    pillars: [
      {
        title: { type: String, required: true, trim: true },
        description: { type: String, default: '', trim: true },
        points: [{ type: String }],
        imageUrl: { type: String, default: '', trim: true },
      },
    ],
    routines: [
      {
        badge: { type: String, default: '', trim: true },
        title: { type: String, required: true, trim: true },
        description: { type: String, default: '', trim: true },
      },
    ],
    jobMembers: [
      {
        name: { type: String, required: true, trim: true },
        role: { type: String, default: '', trim: true },
        experience: { type: String, default: '', trim: true },
        imageUrl: { type: String, default: '', trim: true },
        isActive: { type: Boolean, default: true },
      },
    ],
    faqs: [
      {
        question: { type: String, required: true, trim: true },
        answer: { type: String, required: true, trim: true },
        isActive: { type: Boolean, default: true },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('HomeContent', homeContentSchema);
