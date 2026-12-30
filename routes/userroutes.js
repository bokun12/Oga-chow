
//for user routes

const express=require('express');
const router=express.Router();

//importing user service
const { createuser, loginuser } = require('../Controller/userservice');



//for user registration and login
router.post('/register', createuser);
router.post('/login', loginuser);

//for getting all users
module.exports=router;