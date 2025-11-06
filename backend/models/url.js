const { DataTypes } = require('sequelize');
const sequelize = require('../sequelize');


const Url = sequelize.define('Url', {
    id: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
    originalUrl: { type: DataTypes.TEXT, allowNull: false },
    shortCode: { type: DataTypes.STRING(100), allowNull: false, unique: true },
    clicks: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
    createdAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    updatedAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW }
});


module.exports = Url;