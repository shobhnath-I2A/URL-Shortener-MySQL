require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const sequelize = require('./sequelize');
const urlRoutes = require('./routes/url');
const Url = require('./models/url');


const app = express();
app.use(cors());
app.use(express.json());


// Test DB connection and sync (use migrations in production)
(async () => {
try {
await sequelize.authenticate();
console.log('MySQL connected');
// In development you can use sync({ alter: true })
await sequelize.sync();
} catch (err) {
console.error('Unable to connect to DB:', err);
process.exit(1);
}
})();


// API routes
app.use(urlRoutes);


// Redirect route (must be after API routes)
app.get('/:code', async (req, res) => {
const { code } = req.params;
try {
const url = await Url.findOne({ where: { shortCode: code } });
if (!url) return res.status(404).send('Not found');


await url.increment('clicks');
return res.redirect(url.originalUrl);
} catch (err) {
console.error(err);
return res.status(500).send('Server error');
}
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));