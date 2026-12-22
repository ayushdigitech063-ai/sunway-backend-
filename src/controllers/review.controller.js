const Review = require('../models/Review');
const { sendSuccess, sendError } = require('../utils/apiResponse');

const getAllReviews = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.approvedOnly === 'true') filter.isApproved = true;
    if (req.query.featuredOnly === 'true') filter.isFeatured = true;

    const reviews = await Review.find(filter).sort({ isFeatured: -1, createdAt: -1 });
    return sendSuccess(res, 200, 'Reviews fetched successfully', reviews);
  } catch (error) {
    next(error);
  }
};

const createReview = async (req, res, next) => {
  try {
    const review = await Review.create(req.body);
    return sendSuccess(res, 201, 'Review created successfully', review);
  } catch (error) {
    next(error);
  }
};

const updateReview = async (req, res, next) => {
  try {
    const review = await Review.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!review) {
      return sendError(res, 404, 'Review not found');
    }
    return sendSuccess(res, 200, 'Review updated successfully', review);
  } catch (error) {
    next(error);
  }
};

const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) {
      return sendError(res, 404, 'Review not found');
    }
    return sendSuccess(res, 200, 'Review deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllReviews, createReview, updateReview, deleteReview };
