const express = require('express');
const studentRoutes = require('./routes/studentRoutes');
const logger = require('./middleware/logger');

const app = express();

app.use(express.json());
app.use(logger);

app.use('/api/students', studentRoutes);

module.exports = app;