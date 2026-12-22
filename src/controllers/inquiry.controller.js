const Inquiry = require('../models/Inquiry');
const { sendSuccess, sendError } = require('../utils/apiResponse');

const createInquiry = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.create(req.body);
    return sendSuccess(res, 201, 'Inquiry submitted successfully. We will contact you soon.', inquiry);
  } catch (error) {
    next(error);
  }
};

const getAllInquiries = async (req, res, next) => {
  try {
    const { status, search, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status && status !== 'All') filter.status = status;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { subject: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [inquiries, total] = await Promise.all([
      Inquiry.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Inquiry.countDocuments(filter),
    ]);

    return sendSuccess(res, 200, 'Inquiries fetched successfully', inquiries, {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / Number(limit)),
    });
  } catch (error) {
    next(error);
  }
};

const updateInquiry = async (req, res, next) => {
  try {
    const { status, adminNotes } = req.body;
    const updateData = {};
    if (status) updateData.status = status;
    if (adminNotes !== undefined) updateData.adminNotes = adminNotes;

    const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });
    if (!inquiry) {
      return sendError(res, 404, 'Inquiry not found');
    }
    return sendSuccess(res, 200, 'Inquiry updated successfully', inquiry);
  } catch (error) {
    next(error);
  }
};

const deleteInquiry = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findByIdAndDelete(req.params.id);
    if (!inquiry) {
      return sendError(res, 404, 'Inquiry not found');
    }
    return sendSuccess(res, 200, 'Inquiry deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = { createInquiry, getAllInquiries, updateInquiry, deleteInquiry };
