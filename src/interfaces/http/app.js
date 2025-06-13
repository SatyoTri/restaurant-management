const express = require('express');
const cors = require('cors');
const errorMiddleware = require('./middlewares/errorMiddleware');

const RestaurantRepositoryImpl = require('../../infrastructure/repositories/RestaurantRepositoryImpl');
const RestaurantUseCase = require('../../application/use-cases/RestaurantUseCase');
const RestaurantController = require('./controllers/RestaurantController');
const restaurantRoutes = require('./routes/restaurantRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Dependencies
const restaurantRepository = new RestaurantRepositoryImpl();
const restaurantUseCase = new RestaurantUseCase(restaurantRepository);
const restaurantController = new RestaurantController(restaurantUseCase);

// Routes
app.use('/api', restaurantRoutes(restaurantController));

// Error handling
app.use(errorMiddleware);

module.exports = app;