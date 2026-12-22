require('dotenv').config();
const app = require('./app');
const connectDatabase = require('./config/database');
const { configureCloudinary } = require('./config/cloudinary');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDatabase();
  configureCloudinary();

  app.listen(PORT, () => {
    console.log(`Sunway Home Service Backend running on port ${PORT}`);
  });
};

startServer();
