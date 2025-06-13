const Joi = require('joi');

const restaurantSchema = Joi.object({
  name: Joi.string().required(),
  address: Joi.string().required(),
  cuisine: Joi.string().required()
});

class RestaurantDTO {
  static validate(data) {
    const { error, value } = restaurantSchema.validate(data);
    if (error) {
      throw new Error(error.details[0].message);
    }
    return value;
  }
}

module.exports = RestaurantDTO;