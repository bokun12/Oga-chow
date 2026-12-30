const express=require('express');
const app=express();
const dotenv=require('dotenv');
const connectDB=require('./config/database');
const userRoutes=require('./routes/userroutes');

connectDB();

//middleware
app.use(express.json());

//routes
app.use('/api/users', userRoutes);

//ports
const port=process.env.PORT || 4050;
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});