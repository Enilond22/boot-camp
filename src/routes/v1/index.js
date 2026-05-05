// src/routes/v1/index.js
// Роутер V1

const express = require('express');
const lawsRouter = require('./laws');

const router = express.Router();

router.use('/laws', lawsRouter);

module.exports = router;
