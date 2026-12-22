const Customer = require('../models/Customer');
const Booking = require('../models/Booking');
const { sendSuccess, sendError } = require('../utils/apiResponse');

const getAllCustomers = async (req, res, next) => {
  try {
    const { search, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [customers, total] = await Promise.all([
      Customer.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Customer.countDocuments(filter),
    ]);

    return sendSuccess(res, 200, 'Customers fetched successfully', customers, {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / Number(limit)),
    });
  } catch (error) {
    next(error);
  }
};

const getCustomerById = async (req, res, next) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return sendError(res, 404, 'Customer not found');
    }

    const bookings = await Booking.find({ customer: customer._id })
      .sort({ createdAt: -1 })
      .select('bookingReference serviceName preferredDate status createdAt');

    return sendSuccess(res, 200, 'Customer details fetched', {
      customer,
      bookings,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllCustomers, getCustomerById };
