const Settings = require('../models/Settings');
const { sendSuccess } = require('../utils/apiResponse');

const getSettings = async (req, res, next) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({});
    }
    return sendSuccess(res, 200, 'Settings fetched successfully', settings);
  } catch (error) {
    next(error);
  }
};

const updateSettings = async (req, res, next) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create(req.body);
    } else {
      Object.assign(settings, req.body);
      await settings.save();
    }
    return sendSuccess(res, 200, 'Settings updated successfully', settings);
  } catch (error) {
    next(error);
  }
};

module.exports = { getSettings, updateSettings };
