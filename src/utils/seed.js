require('dotenv').config();
const mongoose = require('mongoose');
const connectDatabase = require('../config/database');
const Admin = require('../models/Admin');
const Category = require('../models/Category');
const Service = require('../models/Service');
const Review = require('../models/Review');
const Settings = require('../models/Settings');
const Page = require('../models/Page');

const seedData = async () => {
  await connectDatabase();

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@sunwayhomeservice.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'SunwayAdmin@2026';

  const existingAdmin = await Admin.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await Admin.create({
      name: 'Sunway Administrator',
      email: adminEmail,
      password: adminPassword,
      role: 'superadmin',
    });
    console.log(`Admin created: ${adminEmail}`);
  } else {
    existingAdmin.password = adminPassword;
    await existingAdmin.save();
    console.log(`Admin password synced: ${adminEmail}`);
  }

  const categoryData = [
    { name: 'Housekeeping & Cooking', slug: 'housekeeping-cooking', description: 'House maids, daily cleaning, and home-style cooking', displayOrder: 1 },
    { name: 'Family & Medical Care', slug: 'family-medical-care', description: 'Babysitting, elderly care, and home nursing', displayOrder: 2 },
    { name: 'Full-Time & Support Staff', slug: 'support-staff', description: '24x7 live-in servants, drivers, and office boys', displayOrder: 3 },
  ];

  const categories = {};
  for (const cat of categoryData) {
    const doc = await Category.findOneAndUpdate({ slug: cat.slug }, cat, { upsert: true, new: true });
    categories[cat.slug] = doc._id;
  }

  const servicesData = [
    {
      title: 'House Maid & Housekeeping',
      slug: 'house-maid',
      category: categories['housekeeping-cooking'],
      shortDescription: 'Trained, verified house maids for daily sweeping, mopping, dusting, utensil washing, and home organization.',
      detailedDescription:
        'Our House Maid & Housekeeping service provides reliable, background-verified domestic helpers for part-time, full-time, or live-in arrangements. From daily sweeping, mopping, and dusting to kitchen and bathroom upkeep, our staff keeps your home spotless every day.',
      image: { url: 'https://images.unsplash.com/photo-1581578731548-c64642725985?auto=format&fit=crop&w=1000&q=80', publicId: '' },
      bannerImage: { url: 'https://images.unsplash.com/photo-1581578731548-c64642725985?auto=format&fit=crop&w=1600&q=80', publicId: '' },
      priceRange: 'Part-Time / Full-Time',
      duration: 'Flexible Plans',
      benefits: [
        'Police-verified and background-checked housemaids',
        'Available for part-time, full-time, or 24x7 live-in',
        'Quick replacement guarantee if needed',
        'Trained in modern hygiene and etiquette',
      ],
      features: [
        'Daily sweeping, mopping, and surface dusting',
        'Utensil washing and kitchen platform cleaning',
        'Bathroom and washroom sanitization',
        'Bed making, laundry folding, and room tidying',
      ],
      processSteps: [
        { title: 'Share Your Requirement', description: 'Tell us your preferred hours, tasks, and household size.' },
        { title: 'Verified Staff Match', description: 'We shortlist background-checked candidates matching your needs.' },
        { title: 'Trial & Placement', description: 'Start with confidence and ongoing support from Sunway.' },
      ],
      faqs: [
        { question: 'Are your housemaids background verified?', answer: 'Yes, every staff member undergoes ID verification and background checks before placement.' },
        { question: 'Can I request a replacement if needed?', answer: 'Yes, we provide prompt replacement support at no extra placement fee within your plan.' },
      ],
      seo: {
        metaTitle: 'House Maid & Housekeeping Services | Sunway Home Service',
        metaDescription: 'Hire verified, trained housemaids for part-time, full-time, or live-in housekeeping.',
      },
      isActive: true,
      isFeatured: true,
      displayOrder: 1,
    },
    {
      title: 'Cook / Cooking Services',
      slug: 'cooking-services',
      category: categories['housekeeping-cooking'],
      shortDescription: 'Skilled home cooks for hygienic, delicious daily meals (breakfast, lunch, dinner) and special occasions.',
      detailedDescription:
        'Enjoy fresh, nutritious home-cooked meals every day without the stress of kitchen prep. Our experienced cooks prepare vegetarian and non-vegetarian cuisines tailored to your family’s taste, dietary needs, and hygiene standards.',
      image: { url: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=80', publicId: '' },
      bannerImage: { url: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=80', publicId: '' },
      priceRange: 'Monthly / Visit Plans',
      duration: '1 - 3 Meals / Day',
      benefits: [
        'Experienced in Indian, regional, and continental cuisines',
        'Strict kitchen hygiene and cleanliness',
        'Customized spice levels and dietary preferences',
      ],
      features: [
        'Daily breakfast, lunch, and dinner preparation',
        'Tiffin packing for office and school',
        'Post-cooking stove and counter cleanup',
        'Special occasion and family gathering cooking',
      ],
      processSteps: [
        { title: 'Menu & Timing', description: 'Specify meal count, cuisine preferences, and timings.' },
        { title: 'Cook Selection', description: 'Get matched with an experienced home cook.' },
        { title: 'Fresh Daily Meals', description: 'Enjoy hygienic, home-style food every day.' },
      ],
      faqs: [
        { question: 'Do cooks clean the kitchen after cooking?', answer: 'Yes, our cooks leave the stove, slab, and cooking area clean after meal prep.' },
      ],
      seo: {
        metaTitle: 'Home Cook Services | Sunway Home Service',
        metaDescription: 'Hire trained, hygienic home cooks for daily meals and family cooking.',
      },
      isActive: true,
      isFeatured: true,
      displayOrder: 2,
    },
    {
      title: 'Babysitting & Child Care',
      slug: 'babysitting',
      category: categories['family-medical-care'],
      shortDescription: 'Caring, trustworthy babysitters and nannies for infants, toddlers, and school-going children.',
      detailedDescription:
        'Your child’s safety and comfort come first. Our trained nannies and babysitters assist with feeding, diaper changes, nap routines, playtime supervision, and keeping children’s rooms and belongings organized.',
      image: { url: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=80', publicId: '' },
      bannerImage: { url: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1600&q=80', publicId: '' },
      priceRange: 'Part-Time / Full-Time',
      duration: '8 - 24 Hours',
      benefits: [
        'Verified, patient, and child-friendly caregivers',
        'Experienced with newborns, infants, and toddlers',
        'Support for working parents with flexible shifts',
      ],
      features: [
        'Feeding, bottle sterilization & meal assistance',
        'Bathing, dressing & nap-time supervision',
        'Safe indoor play and homework support',
      ],
      processSteps: [
        { title: 'Child Care Needs', description: 'Share your child’s age, routine, and shift hours.' },
        { title: 'Nanny Matching', description: 'Interview and select from verified caregivers.' },
        { title: 'Dedicated Care', description: 'Peace of mind while you work or travel.' },
      ],
      faqs: [
        { question: 'Are babysitters trained for infant care?', answer: 'Yes, we match families with nannies experienced in newborn and infant routines.' },
      ],
      seo: {
        metaTitle: 'Babysitting & Nanny Services | Sunway Home Service',
        metaDescription: 'Trusted, verified babysitters and nannies for safe in-home child care.',
      },
      isActive: true,
      isFeatured: true,
      displayOrder: 3,
    },
    {
      title: 'Elderly Care',
      slug: 'elderly-care',
      category: categories['family-medical-care'],
      shortDescription: 'Compassionate companions and attendants to support senior citizens with dignity and daily comfort.',
      detailedDescription:
        'Ensure your elderly loved ones receive attentive, respectful care at home. Our caregivers assist seniors with mobility, personal hygiene, meal support, medication reminders, and warm companionship.',
      image: { url: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1000&q=80', publicId: '' },
      bannerImage: { url: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1600&q=80', publicId: '' },
      priceRange: '12-Hr / 24-Hr Plans',
      duration: 'Day / Night / Live-in',
      benefits: [
        'Empathetic, trained male and female attendants',
        'Respectful assistance with daily living activities',
        'Regular family updates and reliable attendance',
      ],
      features: [
        'Walking, wheelchair & mobility assistance',
        'Bathing, grooming & dressing support',
        'Timely medication and meal reminders',
      ],
      processSteps: [
        { title: 'Care Assessment', description: 'Discuss your loved one’s mobility and daily routine.' },
        { title: 'Caregiver Assignment', description: 'Matched with a compassionate senior-care attendant.' },
        { title: 'Ongoing Support', description: 'Dedicated care in the comfort of home.' },
      ],
      faqs: [
        { question: 'Do you provide both male and female attendants?', answer: 'Yes, we provide both male and female caregivers based on your family’s preference.' },
      ],
      seo: {
        metaTitle: 'Elderly Care Services at Home | Sunway Home Service',
        metaDescription: 'Compassionate in-home senior care and companionship.',
      },
      isActive: true,
      isFeatured: true,
      displayOrder: 4,
    },
    {
      title: 'Patient Care & Home Nursing',
      slug: 'patient-care',
      category: categories['family-medical-care'],
      shortDescription: 'Trained attendants and home nurses for post-surgery recovery and bedridden patient support.',
      detailedDescription:
        'Recovering at home is faster and more comfortable with professional support. Our patient care attendants assist with post-operative recovery, vitals monitoring, sponge baths, feeding, and doctor-prescribed routines.',
      image: { url: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=1000&q=80', publicId: '' },
      bannerImage: { url: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=1600&q=80', publicId: '' },
      priceRange: '12-Hr / 24-Hr Shifts',
      duration: 'Short / Long Term',
      benefits: [
        'Trained in patient handling and hygiene',
        'Ideal for post-hospitalization recovery',
        'Available for day, night, or 24x7 shifts',
      ],
      features: [
        'Vitals & temperature monitoring',
        'Bedridden patient turning & sponge bathing',
        'Medication schedule & mobility support',
      ],
      processSteps: [
        { title: 'Medical Needs Review', description: 'Share recovery requirements and shift duration.' },
        { title: 'Trained Attendant', description: 'Assigning an experienced patient-care specialist.' },
        { title: 'Safe Recovery', description: 'Attentive care at home.' },
      ],
      faqs: [
        { question: 'Can I book a 24-hour patient attendant?', answer: 'Yes, 12-hour and 24-hour continuous care shifts are available.' },
      ],
      seo: {
        metaTitle: 'Patient Care & Home Nursing | Sunway Home Service',
        metaDescription: 'Trained home attendants for post-surgery and bedridden patient care.',
      },
      isActive: true,
      isFeatured: false,
      displayOrder: 5,
    },
    {
      title: '24x7 Live-In Servants',
      slug: 'live-in-servants',
      category: categories['support-staff'],
      shortDescription: 'Full-time, round-the-clock domestic staff for complete household management and peace of mind.',
      detailedDescription:
        'For busy households needing continuous support, our 24x7 Live-In Servants handle daily cleaning, laundry, kitchen help, and household errands with reliability and discretion.',
      image: { url: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1000&q=80', publicId: '' },
      bannerImage: { url: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1600&q=80', publicId: '' },
      priceRange: 'Monthly Package',
      duration: '24x7 Live-In',
      benefits: [
        'Thoroughly verified full-time domestic staff',
        'Handles multi-tasking across cleaning and kitchen',
        'Dedicated replacement guarantee',
      ],
      features: [
        'Complete daily housekeeping and laundry',
        'Kitchen assistance and dishwashing',
        'Grocery and household errand support',
      ],
      processSteps: [
        { title: 'Requirement Call', description: 'Define household duties and accommodation.' },
        { title: 'Candidate Screening', description: 'Review verified profiles.' },
        { title: 'Placement', description: 'Smooth onboarding with Sunway support.' },
      ],
      faqs: [
        { question: 'What is included in 24x7 live-in service?', answer: 'Full-time housekeeping, laundry, kitchen assistance, and general home upkeep.' },
      ],
      seo: {
        metaTitle: '24x7 Live-In Domestic Help | Sunway Home Service',
        metaDescription: 'Hire verified 24x7 live-in servants for complete household management.',
      },
      isActive: true,
      isFeatured: false,
      displayOrder: 6,
    },
    {
      title: 'Driver Services',
      slug: 'driver-services',
      category: categories['support-staff'],
      shortDescription: 'Experienced, licensed personal drivers for daily office commutes, family travel, and outstation trips.',
      detailedDescription:
        'Travel safely and comfortably in your own vehicle with our verified, courteous drivers. Available for monthly personal duty, daily commutes, airport transfers, and outstation family trips.',
      image: { url: 'https://images.unsplash.com/photo-1632935191446-6792a357f103?auto=format&fit=crop&w=1000&q=80', publicId: '' },
      bannerImage: { url: 'https://images.unsplash.com/photo-1632935191446-6792a357f103?auto=format&fit=crop&w=1600&q=80', publicId: '' },
      priceRange: 'Monthly / Trip Basis',
      duration: 'Flexible Hours',
      benefits: [
        'Valid license and clean driving record verified',
        'Experienced with manual and automatic vehicles',
        'Punctual, polite, and route-savvy',
      ],
      features: [
        'Daily office and school commute',
        'Outstation and weekend family travel',
        'Senior citizen & hospital visit driving',
      ],
      processSteps: [
        { title: 'Share Schedule', description: 'Specify car type and daily duty hours.' },
        { title: 'Driver Match', description: 'Verified driver assigned to your home.' },
        { title: 'Safe Travel', description: 'Stress-free commuting every day.' },
      ],
      faqs: [
        { question: 'Can your drivers drive automatic luxury cars?', answer: 'Yes, we have drivers experienced with both manual and automatic transmission vehicles.' },
      ],
      seo: {
        metaTitle: 'Personal Driver Services | Sunway Home Service',
        metaDescription: 'Hire verified personal and outstation drivers for your family car.',
      },
      isActive: true,
      isFeatured: false,
      displayOrder: 7,
    },
    {
      title: 'Office Boy & Support Staff',
      slug: 'office-boy-services',
      category: categories['support-staff'],
      shortDescription: 'Dependable office boys and pantry staff for workplace cleanliness, tea/coffee service, and errands.',
      detailedDescription:
        'Keep your office running smoothly with our trained Office Boy & Support Staff. From maintaining workstations and serving guests to handling bank errands and courier dispatches, our staff is punctual and presentable.',
      image: { url: 'https://images.unsplash.com/photo-1581578731548-c64642725985?auto=format&fit=crop&w=1000&q=80', publicId: '' },
      bannerImage: { url: 'https://images.unsplash.com/photo-1581578731548-c64642725985?auto=format&fit=crop&w=1600&q=80', publicId: '' },
      priceRange: 'Monthly Staffing',
      duration: 'Full-Time Office Hours',
      benefits: [
        'Neat, uniformed, and polite support staff',
        'Background-verified for office security',
        'Reliable attendance and replacement backup',
      ],
      features: [
        'Desk, cabin & conference room cleaning',
        'Pantry management & guest hospitality',
        'Document filing, courier & local errands',
      ],
      processSteps: [
        { title: 'Office Requirement', description: 'Share team size and office hours.' },
        { title: 'Staff Placement', description: 'Verified office boy assigned.' },
        { title: 'Smooth Operations', description: 'Consistent workplace support.' },
      ],
      faqs: [
        { question: 'Do you provide staff for small offices?', answer: 'Yes, we serve startups, clinics, retail stores, and corporate offices of all sizes.' },
      ],
      seo: {
        metaTitle: 'Office Boy & Pantry Staff | Sunway Home Service',
        metaDescription: 'Hire verified office boys for workplace cleaning, pantry, and errands.',
      },
      isActive: true,
      isFeatured: false,
      displayOrder: 8,
    },
  ];

  for (const svc of servicesData) {
    await Service.findOneAndUpdate({ slug: svc.slug }, svc, { upsert: true, new: true });
  }

  const existingReviews = await Review.countDocuments();
  if (existingReviews === 0) {
    await Review.insertMany([
      {
        customerName: 'Eleanor Vance',
        rating: 5,
        serviceName: 'Deep Cleaning',
        description:
          'Sunway transformed our home before our family moved in. Every cabinet, baseboard, and bathroom tile was spotless. Punctual, polite, and truly thorough.',
        isApproved: true,
        isFeatured: true,
      },
      {
        customerName: 'Marcus Sterling',
        rating: 5,
        serviceName: 'Home Cleaning',
        description:
          'We have been using Sunway for bi-weekly home cleaning for six months. The team is always on time, respectful of our space, and consistent every single visit.',
        isApproved: true,
        isFeatured: true,
      },
      {
        customerName: 'Priya Nair',
        rating: 5,
        serviceName: 'Gardening',
        description:
          'Our backyard and front hedges have never looked neater. They trimmed everything cleanly and left zero mess behind. Highly recommended.',
        isApproved: true,
        isFeatured: true,
      },
      {
        customerName: 'Daniel Brooks',
        rating: 5,
        serviceName: 'Home Maintenance',
        description:
          'Booked a handyman visit for two leaky faucets and a ceiling fan installation. Transparent pricing and everything was fixed in under two hours.',
        isApproved: true,
        isFeatured: false,
      },
    ]);
  }

  const existingSettings = await Settings.findOne();
  if (!existingSettings) {
    await Settings.create({});
  }

  const pagesData = [
    {
      slug: 'privacy-policy',
      title: 'Privacy Policy',
      content:
        'Sunway Home Service respects your privacy. We collect only the information necessary to schedule and deliver your home services, communicate booking updates, and improve customer experience. We never sell your personal data to third parties.',
      seoTitle: 'Privacy Policy | Sunway Home Service',
      seoDescription: 'Read the privacy policy for Sunway Home Service.',
    },
    {
      slug: 'terms-and-conditions',
      title: 'Terms & Conditions',
      content:
        'By booking a service with Sunway Home Service, you agree to provide accurate address and contact details, ensure safe access to the service area, and notify us at least 24 hours in advance for rescheduling or cancellations.',
      seoTitle: 'Terms & Conditions | Sunway Home Service',
      seoDescription: 'Read the terms and conditions for Sunway Home Service.',
    },
  ];

  for (const page of pagesData) {
    await Page.findOneAndUpdate({ slug: page.slug }, page, { upsert: true, new: true });
  }

  console.log('Database seeded successfully.');
  await mongoose.disconnect();
};

seedData().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
