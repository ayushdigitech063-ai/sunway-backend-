const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const { sendError } = require('../utils/apiResponse');

const protect = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies && req.cookies.sunway_admin_token) {
      token = req.cookies.sunway_admin_token;
    }

    if (!token) {
      return sendError(res, 401, 'Not authorized. Please log in.');
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(decoded.id).select('-password');

    if (!admin) {
      return sendError(res, 401, 'Admin account no longer exists.');
    }

    req.admin = admin;
    next();
  } catch (error) {
    return sendError(res, 401, 'Not authorized. Invalid or expired token.');
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.admin || !roles.includes(req.admin.role)) {
      return sendError(res, 403, 'You do not have permission to perform this action.');
    }
    next();
  };
};

module.exports = { protect, authorize };
