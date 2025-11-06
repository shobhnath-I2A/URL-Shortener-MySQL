'use strict';


module.exports = {
async up(queryInterface, Sequelize) {
await queryInterface.createTable('Urls', {
id: {
type: Sequelize.INTEGER.UNSIGNED,
allowNull: false,
autoIncrement: true,
primaryKey: true
},
originalUrl: { type: Sequelize.TEXT, allowNull: false },
shortCode: { type: Sequelize.STRING(100), allowNull: false, unique: true },
clicks: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
createdAt: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
updatedAt: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP') }
});
},


async down(queryInterface, Sequelize) {
await queryInterface.dropTable('Urls');
}
};