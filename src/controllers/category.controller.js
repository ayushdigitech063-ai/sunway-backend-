const Category = require('../models/Category');
const Service = require('../models/Service');
const { sendSuccess, sendError } = require('../utils/apiResponse');

const getAllCategories = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.activeOnly === 'true') filter.isActive = true;

    const categories = await Category.find(filter).sort({ displayOrder: 1, name: 1 });
    return sendSuccess(res, 200, 'Categories fetched successfully', categories);
  } catch (error) {
    next(error);
  }
};

const createCategory = async (req, res, next) => {
  try {
    const category = await Category.create(req.body);
    return sendSuccess(res, 201, 'Category created successfully', category);
  } catch (error) {
    next(error);
  }
};

const updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!category) {
      return sendError(res, 404, 'Category not found');
    }
    return sendSuccess(res, 200, 'Category updated successfully', category);
  } catch (error) {
    next(error);
  }
};

const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) {
      return sendError(res, 404, 'Category not found');
    }
    await Service.deleteMany({ category: req.params.id });
    return sendSuccess(res, 200, 'Category deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};
