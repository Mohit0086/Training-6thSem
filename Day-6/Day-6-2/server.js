import express from "express";
import mongoose from "mongoose";

import {registerUser} from "./controllers/user.js"
const app = express();
app.use(express.static("public"));
app.use(express.urlencoded({extended:true}));

// Fixed connection string with properly encoded password
mongoose.connect("mongodb+srv://mohitchoudhary62006_db_user:ajcNGZ-R%255VK8R%40@cluster0.07pesog.mongodb.net/?appName=Cluster0",
    {dbName:"railway-tickets"},
).then(()=>{
    console.log("Mongo is connected........");
}).catch((err)=>{
    console.log(err);
});

app.get('/',(req,res)=>{
    res.render("index.ejs");
});

app.post("/form-submit",registerUser);

const port = 3000;

app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
});