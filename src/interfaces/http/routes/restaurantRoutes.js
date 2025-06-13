const express = require('express');
const router = express.Router();

module.exports = (controller) => {
  router.post('/restaurants', controller.create.bind(controller));
  router.get('/restaurants', controller.getAll.bind(controller));
  router.get('/restaurants/:id', controller.getById.bind(controller));
  router.put('/restaurants/:id', controller.update.bind(controller));
  router.delete('/restaurants/:id', controller.delete.bind(controller));

  return router;
};