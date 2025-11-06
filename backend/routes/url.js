// routes/url.js
const express = require('express');
const router = express.Router();
const controller = require('../controllers/urlController');


router.post('/api/shorten', controller.createShortUrl);
router.get('/api/urls', controller.getAllUrls);
router.get('/api/:code', controller.getUrlDetails);
router.delete('/api/url/:id', controller.deleteUrl);
module.exports = router; 
