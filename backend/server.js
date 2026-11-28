const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));
app.use('/api/match', require('./routes/matchRoutes'));
app.use('/api/requests', require('./routes/requestRoutes'));

if (process.env.MONGO_URI && !process.env.MONGO_URI.includes('your_mongodb')) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch((err) => console.log('DB Error:', err.message));
} else {
  console.log('MONGO_URI not set yet');
}

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Digital-Passport Backend Running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
