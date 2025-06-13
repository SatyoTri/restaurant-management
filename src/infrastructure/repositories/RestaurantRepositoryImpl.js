const RestaurantRepository = require('../../domain/repositories/RestaurantRepository');
const RestaurantModel = require('../database/models/restaurant');
const Restaurant = require('../../domain/entities/Restaurant');

class RestaurantRepositoryImpl extends RestaurantRepository {
  async create(restaurant) {
    const created = await RestaurantModel.create(restaurant);
    return new Restaurant(
      created.id,
      created.name,
      created.address,
      created.cuisine
    );
  }

  async findById(id) {
    const restaurant = await RestaurantModel.findByPk(id);
    if (!restaurant) return null;
    return new Restaurant(
      restaurant.id,
      restaurant.name,
      restaurant.address,
      restaurant.cuisine
    );
  }

  async findAll() {
    const restaurants = await RestaurantModel.findAll();
    return restaurants.map(restaurant => new Restaurant(
      restaurant.id,
      restaurant.name,
      restaurant.address,
      restaurant.cuisine
    ));
  }

  async update(id, restaurantData) {
    const restaurant = await RestaurantModel.findByPk(id);
    if (!restaurant) return null;
    
    await restaurant.update(restaurantData);
    return new Restaurant(
      restaurant.id,
      restaurant.name,
      restaurant.address,
      restaurant.cuisine
    );
  }

  async delete(id) {
    const restaurant = await RestaurantModel.findByPk(id);
    if (!restaurant) return false;
    
    await restaurant.destroy();
    return true;
  }
}

module.exports = RestaurantRepositoryImpl;