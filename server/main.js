const express = require("express");
const User = require("./models/userModel");
const connectDB = require("./config/db_connection");
const app = express();
const cors = require("cors");

connectDB();

app.use(cors());
app.use(express.json());

app.post("/adduser", async(req, res)=>{
    try{
        // console.log(req.body);
        const {name, message} = req.body;
        await User.insertOne({name, message});
        res.status(200).send({popup: "User inserted"});
    }catch(err){
        res.status(404).send({popup : err});
    }
})







app.listen(3000, () => {
    console.log("Server Started");
})