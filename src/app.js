const express = require('express');
const config = require('./config');
const logger = require('./middleware/logger');

const app = express();

app.use(express.json());
app.use(logger);

app.get(`${config.apiPrefix}/health`, (req, res) => res.status(200).json({ status: 'ok' }));
app.use(`${config.apiPrefix}/tasks`, require('./routes/taskRoutes'));
app.use(`${config.apiPrefix}/reports`, require('./routes/reportRoutes'));

module.exports = app;
