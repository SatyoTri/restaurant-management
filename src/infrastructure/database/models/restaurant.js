const { Model, DataTypes } = require('sequelize');
const sequelize = require('../sequelize');

class RestaurantModel extends Model {}

RestaurantModel.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  address: {
    type: DataTypes.STRING,
    allowNull: false
  },
  cuisine: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  sequelize,
  modelName: 'Restaurant',
  tableName: 'restaurants'
});

module.exports = RestaurantModel;