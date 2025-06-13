class RestaurantUseCase {
  constructor(restaurantRepository) {
    this.restaurantRepository = restaurantRepository;
  }

  async createRestaurant(restaurantData) {
    return await this.restaurantRepository.create(restaurantData);
  }

  async getRestaurant(id) {
    const restaurant = await this.restaurantRepository.findById(id);
    if (!restaurant) {
      throw new Error('Restaurant not found');
    }
    return restaurant;
  }

  async getAllRestaurants() {
    return await this.restaurantRepository.findAll();
  }

  async updateRestaurant(id, restaurantData) {
    const updated = await this.restaurantRepository.update(id, restaurantData);
    if (!updated) {
      throw new Error('Restaurant not found');
    }
    return updated;
  }

  async deleteRestaurant(id) {
    const deleted = await this.restaurantRepository.delete(id);
    if (!deleted) {
      throw new Error('Restaurant not found');
    }
    return deleted;
  }
}

module.exports = RestaurantUseCase;