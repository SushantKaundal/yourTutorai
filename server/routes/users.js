const express = require("express");
const { CreateUser, LoginUser } = require("../controllers/user-controller");
const {validateCreateUser,validateLoginUser} = require("../middlewares/user-middleware");
const route = express.Router();

route.post('/signup', validateCreateUser,CreateUser)
route.post('/login', validateLoginUser,LoginUser)

module.exports = route