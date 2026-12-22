const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const { rateLimit } = require('express-rate-limit');

const authRoutes = require('./routes/auth.routes');
const bookingRoutes = require('./routes/booking.routes');
const serviceRoutes = require('./routes/service.routes');
const categoryRoutes = require('./routes/category.routes');
const customerRoutes = require('./routes/customer.routes');
const reviewRoutes = require('./routes/review.routes');
const inquiryRoutes = require('./routes/inquiry.routes');
const mediaRoutes = require('./routes/media.routes');
const settingsRoutes = require('./routes/settings.routes');
const pageRoutes = require('./routes/page.routes');
const homeRoutes = require('./routes/home.routes');

const { notFound, errorHandler } = require('./middleware/error.middleware');

const app = express();
app.set('trust proxy', 1);

app.use(helmet());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  })
);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 2000,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests, please try again later.' },
});

app.use('/api/v1', apiLimiter);

app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Sunway Home Service API is running',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/bookings', bookingRoutes);
app.use('/api/v1/services', serviceRoutes);
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/customers', customerRoutes);
app.use('/api/v1/home', homeRoutes);
app.use('/api/v1/reviews', reviewRoutes);
app.use('/api/v1/inquiries', inquiryRoutes);
app.use('/api/v1/media', mediaRoutes);
app.use('/api/v1/settings', settingsRoutes);
app.use('/api/v1/pages', pageRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
