const route = require('express').Router(); 
const projectController = require('../controllers/project.controller');

route.post('/deploy', projectController.deployProject);

module.exports = route; 