require('dotenv').config();
const express = require('express');
const cors = require('cors')
const mongoose = require('mongoose');
const dns = require("dns");


dns.setServers(["1.1.1.1", "8.8.8.8"]);
const app = express();




// FIXED CORS
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/animals', require('./routes/animals'));
app.use('/api/reports', require('./routes/reports'));
app.use('/api/adoptions', require('./routes/adoptions'));

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Connected');
    app.listen(process.env.PORT || 5000, () =>
      console.log(`🚀 Server running on port ${process.env.PORT || 5000}`)
    );
  })
  .catch(err => console.error('❌ DB Error:', err));