const express=require('express');
const app=express();
const cors=require('cors');
app.use(cors());
app.use(express.json());
require('dotenv').config();

const PORT=process.env.PORT;

const data=require('./Dummydata.json');
app.get('/fetchapidata', (req, res) => {
    try {
        res.status(200).json(data);
    } catch (err) {
        res.status(500).json({ error: "Something went wrong" });
    }
});

app.listen( PORT,(err)=>{
    if(err){
        console.log("error occured in running server",err);
        return;
    }
    console.log("Server is running...");
} )