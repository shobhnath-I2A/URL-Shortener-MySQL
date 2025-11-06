const validUrl = require('valid-url');
const { customAlphabet } = require('nanoid');
const Url = require('../models/url');
const sequelize = require('../sequelize');


const nanoid = customAlphabet('0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', 7);


exports.createShortUrl = async (req, res) => {
    const { originalUrl, customCode } = req.body;
    const base = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;


    if (!originalUrl || !validUrl.isUri(originalUrl)) {
        return res.status(400).json({ message: 'Invalid or missing originalUrl' });
    }


    try {
        let shortCode = customCode && customCode.trim() !== '' ? customCode.trim() : nanoid();


        // Check uniqueness
        let exists = await Url.findOne({ where: { shortCode } });
        if (exists) {
            if (customCode) return res.status(409).json({ message: 'Custom code already in use' });
            // regenerate until unique
            do { shortCode = nanoid(); exists = await Url.findOne({ where: { shortCode } }); } while (exists);
        }


        const url = await Url.create({ originalUrl, shortCode });


        return res.status(201).json({
            shortUrl: `${base}/${shortCode}`,
            originalUrl: url.originalUrl,
            shortCode: url.shortCode,
            createdAt: url.createdAt,
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Server error' });
    }
};


exports.getUrlAndRedirect = async (req, res) => {
    const { code } = req.params;
    try {
        const url = await Url.findOne({ where: { shortCode: code } });
        if (!url) return res.status(404).json({ message: 'URL not found' });


        // Increment atomically using transaction
        await sequelize.transaction(async (t) => {
            await url.increment('clicks', { by: 1, transaction: t });
        });


        return res.redirect(url.originalUrl);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Server error' });
    }
};


exports.getUrlDetails = async (req, res) => {
    const { code } = req.params;
    try {
        const url = await Url.findOne({ where: { shortCode: code } });
        if (!url) return res.status(404).json({ message: 'URL not found' });
        return res.json(url);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Server error' });
    }
};


exports.getAllUrls = async (req, res) => {
    try {
        const urls = await Url.findAll({ order: [['createdAt', 'DESC']], limit: 100 });
        console.log(urls);
        return res.json(urls);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Server error' });
    }
};

// Delete URL by ID
exports.deleteUrl = async (req, res) => {
  try {
    const { id } = req.params;
    const url = await Url.findByPk(id);

    if (!url) {
      return res.status(404).json({ message: 'URL not found' });
    }

    await url.destroy();
    res.json({ message: 'URL deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
