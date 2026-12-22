const Page = require('../models/Page');
const { sendSuccess, sendError } = require('../utils/apiResponse');

const DEFAULT_CITIES = [
  'Ahmedabad',
  'Surat',
  'Baroda',
  'Rajkot',
  'Vapi',
  'Gandhinagar',
  'Gandhidham',
  'Udaipur',
  'Mumbai',
  'Bhavnagar',
  'Jamnagar',
  'Jodhpur',
  'Jaipur',
];

const ensureDefaultCities = async () => {
  const existingCities = await Page.countDocuments({ pageType: 'city' });
  if (existingCities === 0) {
    const docs = DEFAULT_CITIES.map((city) => {
      const slug = city.toLowerCase();
      return {
        slug,
        title: `Home & Maid Services in ${city}`,
        content: `Trusted, background-verified house maids, cooks, babysitters, and elderly care staff in ${city}.`,
        pageType: 'city',
        cityName: city,
        seoTitle: `Home & Maid Services in ${city} | Sunway Home Service`,
        seoDescription: `Hire background-verified maids, cooks, babysitters, and elderly care staff in ${city}. Book online with Sunway Home Service.`,
        isPublished: true,
      };
    });
    await Page.insertMany(docs, { ordered: false }).catch(() => {});
  }
};

const getAllPages = async (req, res, next) => {
  try {
    await ensureDefaultCities();
    const pages = await Page.find().sort({ pageType: 1, title: 1 });
    return sendSuccess(res, 200, 'Pages fetched successfully', pages);
  } catch (error) {
    next(error);
  }
};

const getPageBySlug = async (req, res, next) => {
  try {
    const page = await Page.findOne({ slug: req.params.slug });
    if (!page) {
      return sendError(res, 404, 'Page not found');
    }
    return sendSuccess(res, 200, 'Page fetched successfully', page);
  } catch (error) {
    next(error);
  }
};

const upsertPage = async (req, res, next) => {
  try {
    const {
      slug,
      title,
      content,
      seoTitle,
      seoDescription,
      seoKeywords,
      canonicalUrl,
      ogTitle,
      ogDescription,
      ogImage,
      ogType,
      schemaMarkup,
      pageType,
      cityName,
      phone,
      isPublished,
    } = req.body;
    const page = await Page.findOneAndUpdate(
      { slug },
      {
        slug,
        title,
        content,
        seoTitle,
        seoDescription,
        seoKeywords,
        canonicalUrl,
        ogTitle,
        ogDescription,
        ogImage,
        ogType,
        schemaMarkup,
        pageType,
        cityName,
        phone,
        isPublished,
      },
      { new: true, upsert: true, runValidators: true }
    );
    return sendSuccess(res, 200, 'Page saved successfully', page);
  } catch (error) {
    next(error);
  }
};

const deletePage = async (req, res, next) => {
  try {
    const page = await Page.findOneAndDelete({ slug: req.params.slug });
    if (!page) {
      return sendError(res, 404, 'Page not found');
    }
    return sendSuccess(res, 200, 'Page deleted successfully', null);
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllPages, getPageBySlug, upsertPage, deletePage };
