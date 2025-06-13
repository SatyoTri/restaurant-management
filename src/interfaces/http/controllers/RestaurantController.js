const RestaurantDTO = require('../../../application/dto/RestaurantDTO');

class RestaurantController {
  constructor(restaurantUseCase) {
    this.restaurantUseCase = restaurantUseCase;
  }

  async create(req, res) {
    try {
      const validatedData = RestaurantDTO.validate(req.body);
      const restaurant = await this.restaurantUseCase.createRestaurant(validatedData);
      res.status(201).json(restaurant);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getById(req, res) {
    try {
      const restaurant = await this.restaurantUseCase.getRestaurant(req.params.id);
      res.json(restaurant);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const restaurants = await this.restaurantUseCase.getAllRestaurants();
      res.json(restaurants);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const validatedData = RestaurantDTO.validate(req.body);
      const restaurant = await this.restaurantUseCase.updateRestaurant(
        req.params.id,
        validatedData
      );
      res.json(restaurant);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      await this.restaurantUseCase.deleteRestaurant(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }
}

module.exports = RestaurantController;