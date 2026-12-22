const { cloudinary } = require('../config/cloudinary');
const Media = require('../models/Media');
const { sendSuccess, sendError } = require('../utils/apiResponse');

const uploadToCloudinaryBuffer = (buffer, folder = 'sunway-home-service') => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
        transformation: [{ quality: 'auto', fetch_format: 'auto' }],
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(buffer);
  });
};

const uploadMedia = async (req, res, next) => {
  try {
    if (!req.file) {
      return sendError(res, 400, 'Please select an image file to upload.');
    }

    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
      return sendError(res, 500, 'Cloudinary is not configured on the server.');
    }

    const result = await uploadToCloudinaryBuffer(req.file.buffer, req.body.folder || 'sunway-home-service');

    const media = await Media.create({
      title: req.body.title || req.file.originalname,
      url: result.secure_url,
      publicId: result.public_id,
      format: result.format,
      width: result.width,
      height: result.height,
      bytes: result.bytes,
      folder: req.body.folder || 'sunway-home-service',
    });

    return sendSuccess(res, 201, 'Image uploaded successfully', media);
  } catch (error) {
    next(error);
  }
};

const getAllMedia = async (req, res, next) => {
  try {
    const { search } = req.query;
    const filter = {};
    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }
    const media = await Media.find(filter).sort({ createdAt: -1 });
    return sendSuccess(res, 200, 'Media fetched successfully', media);
  } catch (error) {
    next(error);
  }
};

const deleteMedia = async (req, res, next) => {
  try {
    const media = await Media.findById(req.params.id);
    if (!media) {
      return sendError(res, 404, 'Media item not found');
    }

    if (media.publicId && process.env.CLOUDINARY_CLOUD_NAME) {
      await cloudinary.uploader.destroy(media.publicId);
    }

    await media.deleteOne();
    return sendSuccess(res, 200, 'Media deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = { uploadMedia, getAllMedia, deleteMedia };
