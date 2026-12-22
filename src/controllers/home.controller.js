const HomeContent = require('../models/HomeContent');
const { sendSuccess } = require('../utils/apiResponse');

const DEFAULT_HOME_CONTENT = {
  key: 'main',
  heroSlides: [
    {
      title: 'Trusted Home & Domestic Staff in Your City',
      subtitle: 'Background-verified maids, cooks, babysitters, and elderly care professionals at your doorstep.',
      ctaText: 'Book Now',
      ctaLink: '/services',
      imageUrl: '/images/hero-1.jpg',
      isActive: true,
    },
    {
      title: '24x7 Live-In & Full-Time Support Staff',
      subtitle: 'Reliable, trained, and police-verified domestic helpers tailored to your family needs.',
      ctaText: 'Explore Services',
      ctaLink: '/services',
      imageUrl: '/images/hero-2.jpg',
      isActive: true,
    },
  ],
  about: {
    badge: 'About Sunway',
    heading: 'Trusted Home Care & Domestic Staff',
    description: 'We provide background-verified maids, cooks, babysitters, and elderly care professionals.',
    highlights: [
      '100% Police & Background Verified Staff',
      'Quick Replacement Guarantee',
      'Dedicated Customer Support',
    ],
    images: [],
  },
  processSteps: [
    { stepNumber: '01', title: 'Choose Your Service', description: 'Select the domestic help or care service you need.' },
    { stepNumber: '02', title: 'Book & Schedule', description: 'Pick your preferred date, time, and city.' },
    { stepNumber: '03', title: 'Verified Staff Assigned', description: 'We match you with background-verified staff.' },
  ],
  whyChooseUs: [
    { title: 'Verified Staff', description: 'Every staff member undergoes strict ID and background verification.' },
    { title: 'Document Verification', description: 'Complete government ID, address proof, and reference documentation verified and maintained on file.' },
    { title: 'Police Verification', description: 'Mandatory police clearance and criminal record checks for complete peace of mind.' },
    { title: 'Punctual & Reliable', description: 'Consistent, on-time service delivery with zero last-minute surprises.' },
    { title: 'Flexible Plans', description: 'Part-time, full-time, and 24x7 live-in options tailored to your routine.' },
    { title: 'Fast Replacement', description: 'Hassle-free, quick replacement if the assigned staff does not meet your expectations.' },
  ],
  pillars: [
    { title: 'Housekeeping & Cooking', description: 'Trained maids and home-style cooks for daily household upkeep.' },
    { title: 'Child & Baby Care', description: 'Caring, background-verified nannies and babysitters for your family.' },
    { title: 'Elderly & Patient Care', description: 'Compassionate attendants and home nursing support for seniors.' },
  ],
  routines: [
    { badge: 'HOME CLEANING', title: 'Spotless Daily Housekeeping Services', description: 'Trained maids for sweeping, mopping, dusting, and kitchen upkeep.' },
    { badge: 'CHILD & BABY CARE', title: 'Loving, Attentive Babysitting for Your Children', description: 'Experienced nannies and japa maids for infants and toddlers.' },
    { badge: 'SENIOR SUPPORT', title: 'Dignified Elderly Care & Gentle Companionship', description: 'Compassionate caretakers for daily assistance and medication reminders.' },
    { badge: 'HOME COOKING', title: 'Fresh, Wholesome Home-Cooked Meals Daily', description: 'Hygienic cooks preparing nutritious meals tailored to your taste.' },
  ],
  faqs: [
    {
      question: 'Are your maids and staff background verified?',
      answer: 'Yes, all our staff members undergo thorough ID, address, and police verification before deployment.',
      isActive: true,
    },
    {
      question: 'What if I need a replacement?',
      answer: 'We offer a quick and hassle-free replacement guarantee if the assigned staff does not meet your expectations.',
      isActive: true,
    },
    {
      question: 'Do you provide 24x7 live-in domestic helpers?',
      answer: 'Yes, we offer part-time, full-time (8-12 hours), and 24x7 live-in domestic staff options.',
      isActive: true,
    },
    {
      question: 'How quickly can staff be assigned after booking?',
      answer: 'In most cities, we assign a verified professional within 24 to 48 hours of booking confirmation.',
      isActive: true,
    },
    {
      question: 'Are there any hidden charges?',
      answer: 'No, all pricing and plan details are shared transparently upfront before confirmation.',
      isActive: true,
    },
  ],
};

const getHomeContent = async (req, res, next) => {
  try {
    let doc = await HomeContent.findOne({ key: 'main' });
    if (!doc) {
      doc = await HomeContent.create(DEFAULT_HOME_CONTENT);
    } else {
      const updates = {};
      if (!doc.heroSlides || doc.heroSlides.length === 0) updates.heroSlides = DEFAULT_HOME_CONTENT.heroSlides;
      if (!doc.processSteps || doc.processSteps.length === 0) updates.processSteps = DEFAULT_HOME_CONTENT.processSteps;
      if (
        !doc.whyChooseUs ||
        doc.whyChooseUs.length === 0 ||
        (doc.whyChooseUs.length === 3 && doc.whyChooseUs[0]?.title === 'Verified Professionals')
      ) {
        updates.whyChooseUs = DEFAULT_HOME_CONTENT.whyChooseUs;
      }
      if (!doc.pillars || doc.pillars.length === 0) updates.pillars = DEFAULT_HOME_CONTENT.pillars;
      if (!doc.routines || doc.routines.length === 0) updates.routines = DEFAULT_HOME_CONTENT.routines;
      if (!doc.faqs || doc.faqs.length === 0 || doc.faqs.length === 2) updates.faqs = DEFAULT_HOME_CONTENT.faqs;

      if (Object.keys(updates).length > 0) {
        doc = await HomeContent.findOneAndUpdate(
          { key: 'main' },
          { $set: updates },
          { new: true }
        );
      }
    }
    return sendSuccess(res, 200, 'Home content fetched successfully', doc);
  } catch (error) {
    next(error);
  }
};

const updateHomeContent = async (req, res, next) => {
  try {
    const allowed = ['heroSlides', 'about', 'processSteps', 'whyChooseUs', 'pillars', 'routines', 'jobMembers', 'faqs'];
    const update = {};
    for (const field of allowed) {
      if (req.body[field] !== undefined) {
        update[field] = req.body[field];
      }
    }

    const doc = await HomeContent.findOneAndUpdate(
      { key: 'main' },
      { $set: update },
      { new: true, upsert: true, runValidators: true }
    );
    return sendSuccess(res, 200, 'Home content updated successfully', doc);
  } catch (error) {
    next(error);
  }
};

module.exports = { getHomeContent, updateHomeContent };
