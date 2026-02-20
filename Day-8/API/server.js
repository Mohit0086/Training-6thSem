import express from "express";
import { userRoutes } from "./routes/userRoutes.js";
import bodyParser from "body-parser";
import mongoose from "mongoose";
const app = express();
app.use(bodyParser.json());
mongoose.connect("mongodb+srv://mohitchoudhary62006_db_user:ajcNGZ-R%255VK8R%40@cluster0.07pesog.mongodb.net/?appName=Cluster0",
    {dbName:"Newdb"},
).then(()=>{
    console.log("Mongo is connected........");
}).catch((err)=>{
    console.log(err);
});



const port = 3000;

app.use('/api/user',userRoutes);
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})