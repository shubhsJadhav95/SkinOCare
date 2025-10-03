import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import cors from 'cors';
import routes from './routes/routes.js';
import 'dotenv/config';

const app = express();

// DB connection
mongoose.Promise = global.Promise;

// Prefer explicit PORT/MONGODB_URI but keep legacy DEV_/PROD_ vars as fallbacks
const PORT = process.env.PORT || process.env.DEV_PORT || 4000;
const MONGO_URI = process.env.MONGODB_URI ||
  (process.env.NODE_ENV === 'prod' ? process.env.PROD_MONGO_URI : process.env.DEV_MONGO_URI) ||
  process.env.MONGO_URI;

console.log(`Server will run on port ${PORT}`);

if (MONGO_URI) {
  const connectWithRetry = async (attempt = 1) => {
    const maxAttempts = 5;
    const backoffMs = Math.min(1000 * attempt, 10000);
    try {
      console.log(`Attempting MongoDB connection (attempt ${attempt})`);
      await mongoose.connect(MONGO_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        retryWrites: true,
        w: 'majority'
      });
      console.log('Connected to MongoDB');
    } catch (err) {
      console.error('MongoDB connection error:', err.message || err);
      if (attempt < maxAttempts) {
        console.log(`Retrying in ${backoffMs}ms...`);
        setTimeout(() => connectWithRetry(attempt + 1), backoffMs);
      } else {
        console.warn('Max MongoDB connection attempts reached, continuing without database connection');
      }
    }
  };

  connectWithRetry();
} else {
  console.warn('MongoDB URI not set, continuing without database connection');
}

// body parser
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(cors());

routes(app);

app.get('/', (req, res) => {
  res.send(`Application is running on port ${PORT}`);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});







