const mongoose = require('mongoose');
const userModel = require('../model/userModel');
//create a user
const createuser = async (req, res) => {
    try {
      const { name, email, password, phone, gender } = req.body;
    
    const excisting = await userModel.findOne({ email });
    if (excisting) {
        return res.status(400).json({ message: 'User already exists' });
      }
      const Phoneexist = await userModel.findOne({ phone });  
      if (Phoneexist) {
        return res.status(400).json({ message: 'Phone number already exists' });
      }
      //hash password
      const hashedPassword = await bcrypt.hash(password, 3);
      //create user
        const user = new userModel({ name, email, password: hashedPassword, phone, gender });
         await user.save();
        return res.status(201).json({ message: 'User created successfully', user });
      
       }catch(error) {
        return res.status(500).json({ message: 'Error creating user' + error.message });
      }};

      //login user

      const loginuser=async (req, res) => {
        try {
          const { email, password } = req.body;

          const user = await userModel.findOne({ email });
          if (!user) {
            return res.status(404).json({ message: 'User not found' });
          }

            const isMatch = await bcrypt.compare(password, user.password);
            if(!isMatch) {
                return res.status(400).json({ message: 'Invalid credentials' });
            }

            return res.status(200).json({ message: 'Login successful', user });
        } catch (error) {
            return res.status(500).json({ message: 'Error logging in user' + error.message });
        }
      }

      module.exports = { createuser, loginuser };