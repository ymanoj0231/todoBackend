
require('./index')
const express = require("express");
const router = express.Router();
const controllers = require('./taskController')
const loginController = require('./loginController')

router.get("/tasks", controllers.getAllTasks);
router.get("/tasks/:id", controllers.getTaskById);
router.post("/tasks", controllers.createTask);
router.patch("/tasks/:id", controllers.updateTask);
router.patch("/tasks/name/:name", controllers.updateTask);
router.delete("/tasks/:id", controllers.deleteTask);


router.post("/signup", loginController.register)
router.post("/signin", loginController.login)


module.exports = router
