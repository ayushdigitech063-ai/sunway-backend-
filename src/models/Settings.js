const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema(
  {
    websiteName: {
      type: String,
      default: 'Sunway Home Service',
    },
    logo: {
      url: { type: String, default: '/images/sunway-logo.jpg' },
      publicId: { type: String, default: '' },
    },
    phone: {
      type: String,
      default: '+1 (555) 234-5678',
    },
    email: {
      type: String,
      default: 'info@sunwayhomeservice.com',
    },
    address: {
      type: String,
      default: '1240 Sunway Boulevard, Suite 200, Austin, TX 78701',
    },
    whatsappNumber: {
      type: String,
      default: '15552345678',
    },
    businessHours: {
      type: String,
      default: 'Mon - Sat: 7:00 AM - 8:00 PM | Sun: 9:00 AM - 5:00 PM',
    },
    footerDescription: {
      type: String,
      default:
        'Sunway Home Service delivers reliable, vetted, and affordable home care solutions to keep your residence spotless, comfortable, and well-maintained.',
    },
    socialLinks: {
      facebook: { type: String, default: 'https://facebook.com' },
      instagram: { type: String, default: 'https://instagram.com' },
      twitter: { type: String, default: 'https://twitter.com' },
      linkedin: { type: String, default: 'https://linkedin.com' },
    },
    googleMapsEmbedUrl: {
      type: String,
      default: '',
    },
    seo: {
      siteTitle: { type: String, default: 'Sunway Home Service | Professional Home Services You Can Trust' },
      metaDescription: {
        type: String,
        default:
          'Reliable and affordable home cleaning, deep cleaning, laundry, pest control, gardening, pet care, and home maintenance services.',
      },
      keywords: {
        type: String,
        default: 'home cleaning, deep cleaning, laundry service, pest control, gardening, home maintenance',
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Settings', settingsSchema);
