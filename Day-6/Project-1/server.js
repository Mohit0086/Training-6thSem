import express from "express";
import mongoose from "mongoose";
import {shortURL,originalURL} from "./controllers/shortURL.js";
const app = express();
app.use(express.static("public"));
app.use(express.urlencoded({extended:true}));
mongoose.connect("mongodb+srv://mohitchoudhary62006_db_user:ajcNGZ-R%255VK8R%40@cluster0.07pesog.mongodb.net/?appName=Cluster0",
    {dbName:"express-data"},
).then(()=>{
    console.log("Mongo is connected........");
}).catch((err)=>{
    console.log(err);
});


app.get('/',(req,res)=>{
    res.render("index.ejs",{shortURL:null});
});


app.post("/short",shortURL);

app.get("/:code",originalURL);

const port = 3000;

app.listen(port,()=>{
    console.log(`Server is connected on port ${port}`);
});