require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRouter = require('./routes/authRoutes');
const nxbRouter= require('./routes/nxbRoutes');
const sachRouter = require('./routes/sachRoutes');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/nxb', nxbRouter);
app.use('/api/sach', sachRouter);

app.get('/', (req, res) => {
  res.send('API Hệ thống Quản lý Mượn Sách đang hoạt động!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});