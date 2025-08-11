const express = require("express")
const route = express.Router();


const userRoutes = require('./users')


route.use('/users', userRoutes)


module.exports=route


