const crypto = require('crypto');
const Booking = require('../models/Booking');
const Service = require('../models/Service');
const Customer = require('../models/Customer');
const Inquiry = require('../models/Inquiry');
const { sendSuccess, sendError } = require('../utils/apiResponse');

const generateBookingReference = () => {
  const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  return `SW-${datePart}-${randomPart}`;
};

const createBooking = async (req, res, next) => {
  try {
    const {
      customerName,
      mobileNumber,
      emailAddress,
      serviceId,
      fullAddress,
      city,
      preferredDate,
      preferredTime,
      additionalInstructions,
    } = req.body;

    const selectedDate = new Date(preferredDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (isNaN(selectedDate.getTime()) || selectedDate < today) {
      return sendError(res, 400, 'Preferred date must be today or a future date.');
    }

    const service = await Service.findById(serviceId);
    if (!service || !service.isActive) {
      return sendError(res, 404, 'Selected service is not available.');
    }

    let customer = await Customer.findOne({ email: emailAddress.toLowerCase() });
    if (!customer) {
      customer = await Customer.create({
        name: customerName,
        email: emailAddress.toLowerCase(),
        phone: mobileNumber,
        address: fullAddress,
        city,
        totalBookings: 1,
      });
    } else {
      customer.totalBookings += 1;
      customer.phone = mobileNumber;
      customer.address = fullAddress;
      customer.city = city;
      await customer.save();
    }

    const booking = await Booking.create({
      bookingReference: generateBookingReference(),
      customer: customer._id,
      customerName,
      mobileNumber,
      emailAddress,
      service: service._id,
      serviceName: service.title,
      fullAddress,
      city,
      preferredDate: selectedDate,
      preferredTime,
      additionalInstructions: additionalInstructions || '',
    });

    return sendSuccess(res, 201, 'Booking submitted successfully', booking);
  } catch (error) {
    next(error);
  }
};

const getAllBookings = async (req, res, next) => {
  try {
    const { status, search, date, page = 1, limit = 15 } = req.query;
    const filter = {};

    if (status && status !== 'All') filter.status = status;
    if (search) {
      filter.$or = [
        { customerName: { $regex: search, $options: 'i' } },
        { bookingReference: { $regex: search, $options: 'i' } },
        { emailAddress: { $regex: search, $options: 'i' } },
        { mobileNumber: { $regex: search, $options: 'i' } },
      ];
    }
    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);
      filter.preferredDate = { $gte: start, $lte: end };
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [bookings, total] = await Promise.all([
      Booking.find(filter)
        .populate('service', 'title slug')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Booking.countDocuments(filter),
    ]);

    return sendSuccess(res, 200, 'Bookings fetched successfully', bookings, {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / Number(limit)),
    });
  } catch (error) {
    next(error);
  }
};

const getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('service', 'title slug priceRange');
    if (!booking) {
      return sendError(res, 404, 'Booking not found');
    }
    return sendSuccess(res, 200, 'Booking fetched successfully', booking);
  } catch (error) {
    next(error);
  }
};

const updateBookingStatus = async (req, res, next) => {
  try {
    const { status, adminNotes } = req.body;
    const updateData = {};
    if (status) updateData.status = status;
    if (adminNotes !== undefined) updateData.adminNotes = adminNotes;

    const booking = await Booking.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });
    if (!booking) {
      return sendError(res, 404, 'Booking not found');
    }
    return sendSuccess(res, 200, 'Booking updated successfully', booking);
  } catch (error) {
    next(error);
  }
};

const deleteBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) {
      return sendError(res, 404, 'Booking not found');
    }
    return sendSuccess(res, 200, 'Booking deleted successfully');
  } catch (error) {
    next(error);
  }
};

const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalBookings,
      pendingBookings,
      completedBookings,
      totalServices,
      totalCustomers,
      newInquiries,
      recentBookings,
      recentInquiries,
      statusBreakdown,
      monthlyBookings,
    ] = await Promise.all([
      Booking.countDocuments(),
      Booking.countDocuments({ status: 'Pending' }),
      Booking.countDocuments({ status: 'Completed' }),
      Service.countDocuments({ isActive: true }),
      Customer.countDocuments(),
      Inquiry.countDocuments({ status: 'New' }),
      Booking.find().sort({ createdAt: -1 }).limit(6).select('bookingReference customerName serviceName preferredDate status createdAt'),
      Inquiry.find().sort({ createdAt: -1 }).limit(5).select('name email subject status createdAt'),
      Booking.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
      Booking.aggregate([
        {
          $group: {
            _id: {
              year: { $year: '$createdAt' },
              month: { $month: '$createdAt' },
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { '_id.year': 1, '_id.month': 1 } },
        { $limit: 6 },
      ]),
    ]);

    return sendSuccess(res, 200, 'Dashboard stats fetched', {
      stats: {
        totalBookings,
        pendingBookings,
        completedBookings,
        totalServices,
        totalCustomers,
        newInquiries,
      },
      recentBookings,
      recentInquiries,
      statusBreakdown,
      monthlyBookings,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBooking,
  getAllBookings,
  getBookingById,
  updateBookingStatus,
  deleteBooking,
  getDashboardStats,
};
