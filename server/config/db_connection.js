const mongoose = require("mongoose");

const connectDB = async() =>{
    try {
        await mongoose.connect("mongodb+srv://ahsanshafiq238:fullstack123@fullstack.i9psren.mongodb.net/?retryWrites=true&w=majority&appName=Fullstack");
        console.log("MDB Connected");
    }
    catch(err){
        console.log(err);
    }
}


module.exports = connectDB;