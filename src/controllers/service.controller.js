const Service = require('../models/Service');
const { sendSuccess, sendError } = require('../utils/apiResponse');

const getAllServices = async (req, res, next) => {
  try {
    const { activeOnly, category, search } = req.query;
    const filter = {};

    if (activeOnly === 'true') filter.isActive = true;
    if (category) filter.category = category;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { shortDescription: { $regex: search, $options: 'i' } },
      ];
    }

    const services = await Service.find(filter)
      .populate('category', 'name slug')
      .sort({ displayOrder: 1, createdAt: 1 });

    return sendSuccess(res, 200, 'Services fetched successfully', services);
  } catch (error) {
    next(error);
  }
};

const getServiceBySlug = async (req, res, next) => {
  try {
    const service = await Service.findOne({ slug: req.params.slug }).populate('category', 'name slug');
    if (!service) {
      return sendError(res, 404, 'Service not found');
    }

    const relatedServices = await Service.find({
      _id: { $ne: service._id },
      isActive: true,
    })
      .sort({ displayOrder: 1 })
      .limit(3)
      .select('title slug shortDescription image priceRange');

    return sendSuccess(res, 200, 'Service fetched successfully', {
      service,
      relatedServices,
    });
  } catch (error) {
    next(error);
  }
};

const createService = async (req, res, next) => {
  try {
    const service = await Service.create(req.body);
    return sendSuccess(res, 201, 'Service created successfully', service);
  } catch (error) {
    next(error);
  }
};

const updateService = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!service) {
      return sendError(res, 404, 'Service not found');
    }
    return sendSuccess(res, 200, 'Service updated successfully', service);
  } catch (error) {
    next(error);
  }
};

const deleteService = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) {
      return sendError(res, 404, 'Service not found');
    }
    return sendSuccess(res, 200, 'Service deleted successfully');
  } catch (error) {
    next(error);
  }
};

const reorderServices = async (req, res, next) => {
  try {
    const { items } = req.body; // [{ id, displayOrder }]
    if (!Array.isArray(items)) {
      return sendError(res, 400, 'Items array is required');
    }

    const bulkOps = items.map((item) => ({
      updateOne: {
        filter: { _id: item.id },
        update: { $set: { displayOrder: item.displayOrder } },
      },
    }));

    await Service.bulkWrite(bulkOps);
    return sendSuccess(res, 200, 'Services reordered successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllServices,
  getServiceBySlug,
  createService,
  updateService,
  deleteService,
  reorderServices,
};
